---
sidebar_label: 使用 SDK
---

# 使用 Kaia Bridge Aggregator SDK

[`@kaiachain/bridge-aggregator-sdk`](https://www.npmjs.com/package/@kaiachain/bridge-aggregator-sdk) 是一個用於 [HTTP API](./http-api.md) 的類型化 TypeScript 客戶端。除了 API 呼叫之外，它還會處理代幣授權、簽署、等待確認、追蹤以及 Wormhole 領取等流程，因此整個轉帳過程只需一次呼叫，且對所有服務提供者而言皆是如此。

## 安裝 {#install}

```bash
npm install @kaiachain/bridge-aggregator-sdk ethers
```

請使用 0.3.0 版或更新版本。它可在 Node.js 18 或更新版本上運行，並相容於任何現代瀏覽器打包工具。 `ethers`（v6 或 v5）僅適用於內建錢包適配器。

## 建立客戶 {#create-a-client}

```ts
import { KaiaBridgeSDK } from "@kaiachain/bridge-aggregator-sdk";

const sdk = new KaiaBridgeSDK({
  apiKey: process.env.KAIA_BRIDGE_API_KEY, // secret: keep it on your server
  baseUrl: "https://bridge-aggregator-api.kaia.io", // QA: https://bridge-aggregator-api.qa.kaia.io
});
```

API 金鑰屬於機密資訊。在瀏覽器應用程式中，請將 `baseUrl` 指向您自己的後端，並讓後端加入 `X-API-Key` 標頭，同時省略 `apiKey`。如需取得金鑰，請參閱 [取得金鑰](./kaia-bridge-aggregator.md#get-a-key)。

## 連接錢包 {#connect-a-wallet}

該 SDK 透過一個小型錢包適配器進行簽名。內建了一個用於乙醚的函式：

```ts
import { BrowserProvider, JsonRpcProvider, Wallet } from "ethers";
import { createEthersWalletAdapter } from "@kaiachain/bridge-aggregator-sdk";

// In a browser: the user's wallet
const wallet = createEthersWalletAdapter(await new BrowserProvider(window.ethereum).getSigner());

// On a server: a private key
const wallet = createEthersWalletAdapter(new Wallet(process.env.PRIVATE_KEY!, new JsonRpcProvider(RPC_URL)));
```

無論是 viem、wagmi 或其他函式庫，請實作 `EVMWalletAdapter` 的五個方法：`getChainId`、`getAddress`、`sendTransaction`、`readContract` 以及 `estimateGas`。

## 橋接代幣 {#bridge}

每個提供者的提案形式都相同，而 `execute` 會以相同的方式執行其中任何一個。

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

`execute` 會執行最佳報價，即 `quote.offers[0]`。若要使用其他服務提供者，請傳入使用者所選擇的服務提供者：`sdk.execute(quote, wallet, { offer })`。在提交之前，`execute` 會檢查錢包是否位於來源鏈上（否則會拋出 `ChainMismatchError`）；而在發送之前，則會檢查交易是否會失敗（否則會拋出 `GasEstimationError`）。這兩種情況下都未傳送任何內容。

原生代幣（ETH、KAIA、BNB、 …）是 `0x0000000000000000000000000000000000000000`。這無需經批准；該金額將作為交易的「價值」一併傳遞。

請保留 `result.transfer`（`{ adaptorId, swapId, txHash }`，此參數亦會傳遞給 `onTxSent`），以便稍後（例如重新載入後）檢查狀態：

```ts
const status = await sdk.getSwapStatus(result.transfer!);
```

若要在其他地方簽署（例如託管服務、多簽名服務或您自己的使用者介面），請自行執行以下步驟。這些對所有服務供應商來說都是一樣的：

```ts
const commit = await sdk.commitOffer(quote.offers[0]); // can be used once
if (commit.approval) {
  // approve commit.approval.amount of commit.approval.token for commit.approval.spender
}
// commit.transaction is { to, data, value, chainId }: sign and send it as is
const txHash = await sendWithYourSigner(commit.transaction);
const final = await sdk.pollUntilComplete({ adaptorId: commit.adaptorId, swapId: commit.swapId, txHash });
```

## 領取蟲洞轉帳 {#claim}

Wormhole 轉帳包含兩筆交易：首先是在來源鏈上進行存款，接著在 Wormhole 完成簽署後，於目標鏈上進行領取（從 Kaia、BNB Chain 或 Polygon 進行約需 1 分鐘；從以太坊、Arbitrum 或 Base 進行則約需 20 分鐘）。使用者需在目標區塊鏈上支付該索賠的 gas 費用。在使用者提交交易之前，請顯示該優惠的 `claim`（目標區塊鏈與 Gas 估算值）以及 `notices`。

```ts
const result = await sdk.execute(quote, wallet, { offer: wormholeOffer });

if (result.finalStatus?.status === "ready_to_claim") {
  await switchChain(result.claim!.chainId); // with your wallet library
  const { claimTxHash } = await sdk.claim(result.transfer!, wallet);
}
```

若要顯示仍待領取的轉帳（例如在儲值後，或於另一台裝置上），請將其列出，並將其中任何一筆傳遞給 `claim`：

```ts
const { claims } = await sdk.getPendingClaims(me);
await sdk.claim(claims[0], wallet); // the wallet must be on claims[0].claim.chainId
```

## 在 Kaia 上交換代幣 {#swap-on-kaia}

當兩條鏈的 ID 皆為 `8217` 時，這些交易提案即為 Kaia 上的交換交易。它們無需提交，而 `execute` 的執行方式與此相同：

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

如果該代幣需要先獲得授權，`execute` 會先發送授權請求，接著透過 `request` 取得新的報價，然後向同一位提供者進行兌換。

## 別讓使用者久等 {#confirmation}

有些錢包永遠不會回報交易已成功挖礦。只要提供您信任的 SDK RPC 端點，系統也會自行檢查區塊鏈，因此您的應用程式無需等待已經完成的事交易：

```ts
await sdk.execute(quote, wallet, {
  confirmation: { rpcUrls: { 1: ["https://your-ethereum-rpc"], 8217: ["https://public-en.node.kaia.io"] } },
});
```

若 10 分鐘內未收到任何確認，SDK 將拋出 `TxNotConfirmedError`。交易已發送，因此請勿提示「請重試」：請改為顯示區塊鏈瀏覽器的連結。

## 處理錯誤 {#errors}

每個錯誤都是一個具型別的類別，您可以使用 `instanceof` 來檢查：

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

| 錯誤                       | 當                                              |
| ------------------------ | ---------------------------------------------- |
| `WalletRejectedError`    | 使用者拒絕了錢包的提示。                                   |
| `ChainMismatchError`     | 該錢包位於錯誤的區塊鏈上。沒有任何內容被提交或傳送。                     |
| `GasEstimationError`     | 這筆交易將會失敗，因此並未發送。                               |
| `TxNotConfirmedError`    | 已發送，但未在規定時限內確認。這可能仍會得到證實。                      |
| `RouteNotAllowedError`   | 該路徑未包含在您的金鑰存取設定中。                              |
| `RouteNotSupportedError` | 沒有任何服務供應商能為此路線報價。                              |
| `QuoteExpiredError`      | 此優惠已過期。取得新的報價。                                 |
| `RateLimitedError`       | 請求過多。 `retryAfterMs` 指定何時重新嘗試。                 |
| `ApiError`               | 任何其他 API 錯誤。包含 `code`、`message` 和 `requestId`。 |

API 錯誤會包含該請求的 `requestId`。請在聯絡 [ecosystem@kaia.io](mailto:ecosystem@kaia.io) 時一併提供此資訊。

## 更多 {#more}

- **即時顯示新報價：** `sdk.streamQuotes(request, { onOffer, onComplete, onError })`。 `onOffer` 會在供應商回覆時取得每項報價；`onComplete` 則會取得與 `getQuote` 相同的回應。
- **完整參考資料：** 每個方法和選項的說明皆收錄於套件中（`docs/` 資料夾）以及 [npm](https://www.npmjs.com/package/@kaiachain/bridge-aggregator-sdk) 上。
- **可執行的範例：** 該套件的 `examples/` 資料夾中包含用於偵測路由、Kaia ↔ Polygon 以及在 Kaia 上進行交換的腳本。
