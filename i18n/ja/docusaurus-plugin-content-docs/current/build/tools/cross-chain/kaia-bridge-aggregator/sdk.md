---
sidebar_label: SDKをご利用ください
---

# Kaia Bridge Aggregator SDK をご利用ください

[`@kaiachain/bridge-aggregator-sdk`](https://www.npmjs.com/package/@kaiachain/bridge-aggregator-sdk) は、[HTTP API](./http-api.md) 用の型付き TypeScript クライアントです。 API呼び出しに加え、トークンの承認、署名、確認待ち、追跡、およびWormholeでの受け取り処理も行うため、送金全体が1回の呼び出しで完了し、どのプロバイダーでも同じ手順となります。

## {#install} をインストールしてください

```bash
npm install @kaiachain/bridge-aggregator-sdk ethers
```

バージョン 0.3.0 以降をご利用ください。 Node.js 18以降および最新のブラウザ用バンドラーであれば、どの環境でも動作します。 `ethers`（v6 または v5）は、組み込みのウォレットアダプターでのみ必要となります。

## クライアントを作成する {#create-a-client}

```ts
import { KaiaBridgeSDK } from "@kaiachain/bridge-aggregator-sdk";

const sdk = new KaiaBridgeSDK({
  apiKey: process.env.KAIA_BRIDGE_API_KEY, // secret: keep it on your server
  baseUrl: "https://bridge-aggregator-api.kaia.io", // QA: https://bridge-aggregator-api.qa.kaia.io
});
```

APIキーは機密情報です。ブラウザアプリでは、`baseUrl` を自前のバックエンドに設定し、バックエンド側で `X-API-Key` ヘッダーを追加し、`apiKey` は指定しないようにしてください。キーを取得するには、[キーの取得](./kaia-bridge-aggregator.md#get-a-key)をご覧ください。

## ウォレットを接続する {#connect-a-wallet}

このSDKは、小型のウォレットアダプターを介して署名を行います。エーテル用のものが1つ組み込まれています：

```ts
import { BrowserProvider, JsonRpcProvider, Wallet } from "ethers";
import { createEthersWalletAdapter } from "@kaiachain/bridge-aggregator-sdk";

// In a browser: the user's wallet
const wallet = createEthersWalletAdapter(await new BrowserProvider(window.ethereum).getSigner());

// On a server: a private key
const wallet = createEthersWalletAdapter(new Wallet(process.env.PRIVATE_KEY!, new JsonRpcProvider(RPC_URL)));
```

viem、wagmi、またはその他のライブラリについては、`EVMWalletAdapter` の 5 つのメソッド、すなわち `getChainId`、`getAddress`、`sendTransaction`、`readContract`、および `estimateGas` を実装してください。

## ブリッジ・トークン {#bridge}

各プロバイダーのオファーはすべて同じ形式になっており、`execute` コマンドはそれらをすべて同じ方法で実行します。

```ts
const ETHEREUM = 1;
const KAIA = 8217;
const ETH_USDT = "0xdAC17F958D2ee523a2206206994597C13D831ec7";
const KAIA_USDT = "0xd077a400968890eacc75cdc901f0356c943e4fdb";
const me = await wallet.getAddress();

// What can Ethereum USDT become on Kaia? Match by address: symbols aren't unique.
const { tokens } = await sdk.getTokens(KAIA, { fromChainId: ETHEREUM, fromToken: ETH_USDT });
const kaiaUsdt = tokens.find((t) => t.address?.toLowerCase() === KAIA_USDT)!;

// Every provider's offer for 100 USDT (6 decimals, so "100000000"), best first
const quote = await sdk.getQuote({
  fromChainId: ETHEREUM,
  toChainId: KAIA,
  fromToken: ETH_USDT,
  toToken: kaiaUsdt.address!,
  amount: "100000000",
  sourceAddress: me,   // both addresses are needed to go ahead
  receiverAddress: me,
});

for (const offer of quote.offers) {
  console.log(offer.adaptorId, offer.toAmount, `$${offer.feeUsd}`, `${offer.durationSeconds}s`);
}

// Commit → approve if needed → send → track until completed or failed
const result = await sdk.execute(quote, wallet, {
  onApprovalRequired: () => console.log("Approve the token in your wallet"),
  onTxSent: ({ hash }) => console.log("Sent", hash),
});
console.log(result.finalStatus?.status); // "completed"
```

`execute` は、最良のオファーである `quote.offers[0]` を実行します。別のプロバイダーを使用するには、ユーザーが選択したプロバイダーを指定してください：`sdk.execute(quote, wallet, { offer })`。コミットを行う前に、`execute` はウォレットがソースチェーン上にあるかどうかを確認します（そうでない場合は `ChainMismatchError` が発生します）。また、送信を行う前に、トランザクションが失敗しないかどうかを確認します（失敗する場合は `GasEstimationError` が発生します）。どちらの場合も、何も送信されません。

ネイティブコイン（ETH、KAIA、BNB、 …） `0x0000000000000000000000000000000000000000` です。承認は必要ありません。その金額は、取引の「value」として送金されます。

後で（たとえばリロード後など）ステータスを確認できるよう、`result.transfer`（`{ adaptorId, swapId, txHash }`、`onTxSent` にも渡されます）を保存しておいてください：

```ts
const status = await sdk.getSwapStatus(result.transfer!);
```

別の場所（カストディサービス、マルチシグ、ご自身のUIなど）で署名を行う場合は、ご自身で以下の手順を実行してください。これらはどのプロバイダーでも同じです：

```ts
const commit = await sdk.commitOffer(quote.offers[0]); // can be used once
if (commit.approval) {
  // approve commit.approval.amount of commit.approval.token for commit.approval.spender
}
// commit.transaction is { to, data, value, chainId }: sign and send it as is
const txHash = await sendWithYourSigner(commit.transaction);
const final = await sdk.pollUntilComplete({ adaptorId: commit.adaptorId, swapId: commit.swapId, txHash });
```

## ワームホール転送を申請する {#claim}

Wormholeによる送金は、2つのトランザクションで構成されています。まず、送信元チェーンでの入金を行い、その後、Wormholeによる署名が行われた時点で、受信先チェーンで受け取りを請求します（Kaia、BNB Chain、またはPolygonからの場合は約1分、Ethereum、Arbitrum、またはBaseからの場合は約20分かかります）。ユーザーは、宛先チェーン上でそのクレームのガス代を支払います。ユーザーがコミットを行う前に、オファーの `claim`（宛先チェーンとガス料金の見積もり）および `notices` を表示してください。

```ts
const result = await sdk.execute(quote, wallet, { offer: wormholeOffer });

if (result.finalStatus?.status === "ready_to_claim") {
  await switchChain(result.claim!.chainId); // with your wallet library
  const { claimTxHash } = await sdk.claim(result.transfer!, wallet);
}
```

（リロード後や別のデバイス上で）まだ受け取り待ちの送金を表示するには、それらを一覧表示し、その中から任意のものを `claim` に渡してください：

```ts
const { claims } = await sdk.getPendingClaims(me);
await sdk.claim(claims[0], wallet); // the wallet must be on claims[0].claim.chainId
```

## Kaiaでトークンを交換する {#swap-on-kaia}

両方のチェーンIDが `8217` の場合、そのオファーはKaiaでのスワップとなります。これらはコミットを必要とせず、`execute` でも同じように実行されます：

```ts
const request = {
  fromChainId: 8217,
  toChainId: 8217,
  fromToken: "0x0000000000000000000000000000000000000000", // native KAIA
  toToken: "0xd077a400968890eacc75cdc901f0356c943e4fdb", // USDT on Kaia
  amount: "1000000000000000000", // 1 KAIA
  sourceAddress: me,
};
const quote = await sdk.getQuote(request);
const { txHash } = await sdk.execute(quote, wallet, { request });
```

トークンに事前に承認が必要な場合、`execute` はその承認を送信し、`request` を使用して新しい相場を取得した後、同じプロバイダーとスワップを行います。

## ユーザーを待たせないでください {#confirmation}

一部のウォレットでは、取引がマイニングされたことを報告しないことがあります。信頼できるSDKのRPCエンドポイントを指定すれば、チェーン自体もチェックされるため、アプリはすでに処理済みのトランザクションを待ち続けることはありません：

```ts
await sdk.execute(quote, wallet, {
  confirmation: { rpcUrls: { 1: ["https://your-ethereum-rpc"], 8217: ["https://public-en.node.kaia.io"] } },
});
```

10分以内に確認が取れない場合、SDKは`TxNotConfirmedError`をスローします。取引は送信済みですので、「再試行」という選択肢は表示せず、代わりにエクスプローラーへのリンクを表示してください。

## エラーの処理 {#errors}

すべてのエラーは型付きクラスであり、`instanceof` を使って確認することができます：

```ts
import { TxNotConfirmedError, WalletRejectedError, RateLimitedError } from "@kaiachain/bridge-aggregator-sdk";

try {
  await sdk.execute(quote, wallet);
} catch (err) {
  if (err instanceof WalletRejectedError) return; // the user said no; nothing was sent
  if (err instanceof TxNotConfirmedError) return showExplorerLink(err.chainId, err.hash);
  if (err instanceof RateLimitedError) return retryAfter(err.retryAfterMs);
  throw err;
}
```

| エラー                      | いつ                                                |
| ------------------------ | ------------------------------------------------- |
| `WalletRejectedError`    | ユーザーはウォレットの確認メッセージを拒否しました。                        |
| `ChainMismatchError`     | そのウォレットは、間違ったチェーン上にあります。何もコミットも送信もされませんでした。       |
| `GasEstimationError`     | その取引は失敗する恐れがあったため、送信されませんでした。                     |
| `TxNotConfirmedError`    | 送信されましたが、期限内に確認されませんでした。まだ確定する可能性があります。           |
| `RouteNotAllowedError`   | そのルートは、お使いのキーのアクセス設定に含まれていません。                    |
| `RouteNotSupportedError` | このルートについては、どの事業者も見積もりを提示できません。                    |
| `QuoteExpiredError`      | このオファーは期限切れとなりました。新しい見積もりをご依頼ください。                |
| `RateLimitedError`       | リクエストが多すぎます。 `retryAfterMs` は、いつ再試行するかを指定します。     |
| `ApiError`               | その他のAPIエラー。 `code`、`message`、`requestId`が含まれています。 |

APIエラーには、リクエストの `requestId` が含まれています。 [ecosystem@kaia.io](mailto:ecosystem@kaia.io) へご連絡の際は、その旨を明記してください。

## 続き {#more}

- **オファーが届き次第表示する：** `sdk.streamQuotes(request, { onOffer, onComplete, onError })`。 `onOffer` は、プロバイダーからの回答があるたびに各オファーを取得します。`onComplete` は、`getQuote` と同じ応答を取得します。
- **完全なリファレンス：** すべてのメソッドとオプションについては、パッケージ内（`docs/` フォルダ）および [npm](https://www.npmjs.com/package/@kaiachain/bridge-aggregator-sdk) にドキュメントが掲載されています。
- **実行可能なサンプル：** パッケージの `examples/` フォルダには、ルートの検出、Kaia ↔ Polygon、および Kaia でのスワップに関するスクリプトが含まれています。
