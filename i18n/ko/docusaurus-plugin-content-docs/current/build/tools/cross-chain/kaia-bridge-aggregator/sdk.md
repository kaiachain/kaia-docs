---
sidebar_label: SDK 사용
---

# Kaia Bridge 애그리게이터 SDK 사용

[`@kaiachain/bridge-aggregator-sdk`](https://www.npmjs.com/package/@kaiachain/bridge-aggregator-sdk)는 [HTTP API](./http-api.md)를 위한 타입 지정된 TypeScript 클라이언트입니다. API 호출 외에도 토큰 승인, 서명, 확인 대기, 추적 및 Wormhole 청구까지 처리하므로, 전체 전송 과정이 하나의 호출로 이루어지며, 이는 모든 제공업체에서 동일하게 적용됩니다.

## {#install} 설치

```bash
npm install @kaiachain/bridge-aggregator-sdk ethers
```

버전 0.3.0 이상을 사용하십시오. 이 프로그램은 Node.js 18 이상에서 실행되며, 모든 최신 브라우저 번들러에서 작동합니다. `ethers`(v6 또는 v5)는 내장 지갑 어댑터에서만 필요합니다.

## 클라이언트 생성 {#create-a-client}

```ts
import { KaiaBridgeSDK } from "@kaiachain/bridge-aggregator-sdk";

const sdk = new KaiaBridgeSDK({
  apiKey: process.env.KAIA_BRIDGE_API_KEY, // secret: keep it on your server
  baseUrl: "https://bridge-aggregator-api.kaia.io", // QA: https://bridge-aggregator-api.qa.kaia.io
});
```

API 키는 비밀 정보입니다. 브라우저 앱에서 `baseUrl`을 자체 백엔드로 지정하고, 백엔드에서 `X-API-Key` 헤더를 추가하도록 한 다음, `apiKey`는 생략하십시오. 키를 받으려면 [키 받기](./kaia-bridge-aggregator.md#get-a-key)를 참조하세요.

## 지갑 연결 {#connect-a-wallet}

SDK는 소형 지갑 어댑터를 통해 서명합니다. 'One for ethers' 기능이 내장되어 있습니다:

```ts
import { BrowserProvider, JsonRpcProvider, Wallet } from "ethers";
import { createEthersWalletAdapter } from "@kaiachain/bridge-aggregator-sdk";

// In a browser: the user's wallet
const wallet = createEthersWalletAdapter(await new BrowserProvider(window.ethereum).getSigner());

// On a server: a private key
const wallet = createEthersWalletAdapter(new Wallet(process.env.PRIVATE_KEY!, new JsonRpcProvider(RPC_URL)));
```

Viem, Wagmi 또는 다른 라이브러리의 경우, `EVMWalletAdapter`의 다섯 가지 메서드인 `getChainId`, `getAddress`, `sendTransaction`, `readContract` 및 `estimateGas`를 구현하십시오.

## 브리지 토큰 {#bridge}

모든 제공자의 제안은 동일한 형식을 따르며, `execute`는 이들 중 어느 것이든 동일한 방식으로 실행합니다.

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

`execute`는 최상의 호가인 `quote.offers[0]`을 실행합니다. 다른 제공자를 사용하려면 사용자가 선택한 제공자를 전달하세요: `sdk.execute(quote, wallet, { offer })`. `execute`는 커밋하기 전에 지갑이 소스 체인에 있는지 확인하고(그렇지 않은 경우 `ChainMismatchError`가 발생함), 전송하기 전에 트랜잭션이 실패하지 않을지 확인합니다(`GasEstimationError`). 두 경우 모두 아무것도 전송되지 않습니다.

네이티브 코인 (ETH, KAIA, BNB, …) `0x0000000000000000000000000000000000000000`입니다. 승인이 필요하지 않으며, 해당 금액은 거래의 `value`로 전송됩니다.

나중에(예: 페이지를 다시 로드한 후) 상태를 확인하기 위해 `result.transfer`(`{ adaptorId, swapId, txHash }`, `onTxSent`에도 전달됨)를 보관해 두세요:

```ts
const status = await sdk.getSwapStatus(result.transfer!);
```

다른 곳(수탁 서비스, 멀티시그, 사용자 정의 UI 등)에서 서명하려면 다음 단계를 직접 수행하십시오. 모든 제공업체에서 동일합니다:

```ts
const commit = await sdk.commitOffer(quote.offers[0]); // can be used once
if (commit.approval) {
  // approve commit.approval.amount of commit.approval.token for commit.approval.spender
}
// commit.transaction is { to, data, value, chainId }: sign and send it as is
const txHash = await sendWithYourSigner(commit.transaction);
const final = await sdk.pollUntilComplete({ adaptorId: commit.adaptorId, swapId: commit.swapId, txHash });
```

## 웜홀 이전을 신청하세요 {#claim}

웜홀(Wormhole) 전송은 두 단계의 거래로 이루어집니다. 먼저 소스 체인에서 입금을 진행한 다음, 웜홀이 서명하면(카이아(Kaia), BNB 체인 또는 폴리곤(Polygon)의 경우 약 1분, 이더리움(Ethereum), 아비트럼(Arbitrum) 또는 베이스(Base)의 경우 약 20분 소요) 대상 체인에서 자산을 청구합니다. 사용자는 대상 체인에서 해당 클레임에 대한 가스 비용을 지불합니다. 사용자가 커밋하기 전에, 오퍼의 `claim`(대상 체인 및 가스 예상 비용)과 `notices`를 표시합니다.

```ts
const result = await sdk.execute(quote, wallet, { offer: wormholeOffer });

if (result.finalStatus?.status === "ready_to_claim") {
  await switchChain(result.claim!.chainId); // with your wallet library
  const { claimTxHash } = await sdk.claim(result.transfer!, wallet);
}
```

아직 수령되지 않은 이체 내역(재충전 후 또는 다른 기기에서 발생한 경우)을 표시하려면, 해당 내역을 나열한 후 그중 하나를 `claim`에 전달하십시오:

```ts
const { claims } = await sdk.getPendingClaims(me);
await sdk.claim(claims[0], wallet); // the wallet must be on claims[0].claim.chainId
```

## Kaia에서 토큰 스왑하기 {#swap-on-kaia}

두 체인 ID가 모두 `8217`인 경우, 해당 오퍼는 Kaia에서의 스왑입니다. 커밋할 필요가 없으며, `execute`를 사용해도 동일한 방식으로 실행됩니다:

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

토큰에 먼저 승인이 필요한 경우, `execute`는 승인을 전송한 뒤 `request`를 통해 새로운 호가를 받아온 다음, 동일한 공급자와 스왑을 진행합니다.

## 사용자를 기다리게 하지 마세요 {#confirmation}

일부 지갑은 거래가 채굴되었다는 사실을 전혀 알려주지 않습니다. 신뢰할 수 있는 SDK RPC 엔드포인트를 지정하면 체인 자체도 확인하므로, 앱이 이미 처리된 트랜잭션을 기다리는 일이 없습니다:

```ts
await sdk.execute(quote, wallet, {
  confirmation: { rpcUrls: { 1: ["https://your-ethereum-rpc"], 8217: ["https://public-en.node.kaia.io"] } },
});
```

10분 이내에 확인된 항목이 없으면 SDK는 `TxNotConfirmedError`를 발생시킵니다. 거래가 전송되었으므로 “다시 시도”를 제안하지 말고, 대신 블록체인의 거래 내역 조회 링크를 표시하세요.

## 오류 처리 {#errors}

모든 오류는 `instanceof`를 사용하여 확인할 수 있는 타입화된 클래스입니다:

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

| 오류                       | ~할 때                                                |
| ------------------------ | --------------------------------------------------- |
| `WalletRejectedError`    | 사용자가 지갑 알림을 거부했습니다.                                 |
| `ChainMismatchError`     | 지갑이 잘못된 체인에 있습니다. 아무것도 확정되거나 전송되지 않았습니다.            |
| `GasEstimationError`     | 거래가 실패할 것이므로 전송되지 않았습니다.                            |
| `TxNotConfirmedError`    | 보냈으나, 지정된 기한 내에 확인되지 않았습니다. 아직 확정될 수도 있습니다.         |
| `RouteNotAllowedError`   | 해당 경로는 키의 액세스 설정에 포함되어 있지 않습니다.                     |
| `RouteNotSupportedError` | 이 노선에 대해 견적을 제시할 수 있는 업체가 없습니다.                     |
| `QuoteExpiredError`      | 이 제안은 만료되었습니다. 새로운 견적을 받아보세요.                       |
| `RateLimitedError`       | 요청이 너무 많습니다. `retryAfterMs`는 재시도 시점을 지정합니다.         |
| `ApiError`               | 그 외의 API 오류. `code`, `message`, `requestId`를 포함합니다. |

API 오류에는 해당 요청의 `requestId`가 포함됩니다. [ecosystem@kaia.io](mailto:ecosystem@kaia.io)에 문의하실 때 이 내용을 함께 기재해 주세요.

## 더 보기 {#more}

- **제안이 들어오는 대로 표시하기:** `sdk.streamQuotes(request, { onOffer, onComplete, onError })`. `onOffer`는 제공업체가 응답할 때마다 각 견적을 가져옵니다. `onComplete`는 `getQuote`와 동일한 응답을 반환합니다.
- **전체 참조:** 모든 메서드와 옵션은 패키지 내(`docs/` 폴더)와 [npm](https://www.npmjs.com/package/@kaiachain/bridge-aggregator-sdk)에 문서화되어 있습니다.
- **실행 가능한 예제:** 패키지의 `examples/` 폴더에는 경로 탐색, Kaia ↔ Polygon, Kaia에서의 스왑에 대한 스크립트가 포함되어 있습니다.
