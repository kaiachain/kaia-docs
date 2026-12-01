---
sidebar_label: 使用 SDK
---

# 使用 Kaia Bridge Aggregator SDK

[`@kaiachain/bridge-aggregator-sdk`](https://www.npmjs.com/package/@kaiachain/bridge-aggregator-sdk) 是 [HTTP API](./http-api.md) 的类型化 TypeScript 客户端。除了 API 调用外，它还负责代币授权、签名、等待确认、追踪以及 Wormhole 申领，因此整个转账过程只需一次调用，且对所有提供商而言都是如此。

## 安装 {#install}

```bash
npm install @kaiachain/bridge-aggregator-sdk ethers
```

请使用 0.3.0 版或更高版本。它可在 Node.js 18 或更高版本上运行，并支持任何现代浏览器打包工具。 `ethers`（v6 或 v5）仅在用于内置钱包适配器时才需要。

## 创建客户 {#create-a-client}

```ts
import { KaiaBridgeSDK } from "@kaiachain/bridge-aggregator-sdk";

const sdk = new KaiaBridgeSDK({
  apiKey: process.env.KAIA_BRIDGE_API_KEY, // secret: keep it on your server
  baseUrl: "https://bridge-aggregator-api.kaia.io", // QA: https://bridge-aggregator-api.qa.kaia.io
});
```

API密钥是保密的。在浏览器应用中，将 `baseUrl` 指向您自己的后端，让后端添加 `X-API-Key` 头，并省略 `apiKey`。如需获取密钥，请参阅 [获取密钥](./kaia-bridge-aggregator.md#get-a-key)。

## 连接钱包 {#connect-a-wallet}

该 SDK 通过一个小型钱包适配器进行签名。内置了一个用于以太的函数：

```ts
import { BrowserProvider, JsonRpcProvider, Wallet } from "ethers";
import { createEthersWalletAdapter } from "@kaiachain/bridge-aggregator-sdk";

// In a browser: the user's wallet
const wallet = createEthersWalletAdapter(await new BrowserProvider(window.ethereum).getSigner());

// On a server: a private key
const wallet = createEthersWalletAdapter(new Wallet(process.env.PRIVATE_KEY!, new JsonRpcProvider(RPC_URL)));
```

对于 viem、wagmi 或其他库，请实现 `EVMWalletAdapter` 的五个方法：`getChainId`、`getAddress`、`sendTransaction`、`readContract` 和 `estimateGas`。

## 桥接代币 {#bridge}

每个提供者的提案形式都相同，而 `execute` 会以相同的方式执行其中的任何一个。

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

`execute` 执行最佳报价，即 `quote.offers[0]`。若要使用其他提供商，请传入用户选择的提供商：`sdk.execute(quote, wallet, { offer })`。在提交之前，`execute` 会检查钱包是否位于源链上（否则会抛出 `ChainMismatchError`）；在发送之前，会检查交易是否会失败（否则会抛出 `GasEstimationError`）。在这两种情况下，都没有发送任何内容。

原生代币（ETH、KAIA、BNB、 …）是 `0x0000000000000000000000000000000000000000`。无需审批；该金额作为交易的“价值”一并传输。

请保留 `result.transfer`（`{ adaptorId, swapId, txHash }`，该参数也会传递给 `onTxSent`），以便稍后（例如在重新加载后）检查状态：

```ts
const status = await sdk.getSwapStatus(result.transfer!);
```

若要在其他地方（托管服务、多签名钱包、您自己的用户界面）进行签名，请自行执行以下步骤。对于每个提供商来说，这些都是一样的：

```ts
const commit = await sdk.commitOffer(quote.offers[0]); // can be used once
if (commit.approval) {
  // approve commit.approval.amount of commit.approval.token for commit.approval.spender
}
// commit.transaction is { to, data, value, chainId }: sign and send it as is
const txHash = await sendWithYourSigner(commit.transaction);
const final = await sdk.pollUntilComplete({ adaptorId: commit.adaptorId, swapId: commit.swapId, txHash });
```

## 领取虫洞转账 {#claim}

Wormhole 转账包含两笔交易：首先是在源链上进行存款，然后在 Wormhole 完成签名后，在目标链上进行提领（从 Kaia、BNB Chain 或 Polygon 发起约需 1 分钟；从以太坊、Arbitrum 或 Base 发起约需 20 分钟）。用户需在目标链上支付该索赔的gas费。在用户提交交易之前，显示该要约的 `claim`（目标链和 gas 预估）和 `notices`。

```ts
const result = await sdk.execute(quote, wallet, { offer: wormholeOffer });

if (result.finalStatus?.status === "ready_to_claim") {
  await switchChain(result.claim!.chainId); // with your wallet library
  const { claimTxHash } = await sdk.claim(result.transfer!, wallet);
}
```

要显示仍待领取的转账（在充值后，或在另一台设备上），请列出这些转账，并将其中任意一项传递给 `claim`：

```ts
const { claims } = await sdk.getPendingClaims(me);
await sdk.claim(claims[0], wallet); // the wallet must be on claims[0].claim.chainId
```

## 在 Kaia 上兑换代币 {#swap-on-kaia}

当两个链 ID 均为 `8217` 时，这些报价是 Kaia 上的互换交易。它们无需提交，且 `execute` 的运行方式与之相同：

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

如果该代币需要先获得授权，`execute` 会先发送授权请求，再通过 `request` 获取新的报价，然后与同一提供商进行兑换。

## 不要让用户久等 {#confirmation}

有些钱包永远不会报告交易已被挖出。向 SDK 提供您信任的 RPC 端点，它还会自行检查区块链，因此您的应用不会因已完成的交易而陷入等待：

```ts
await sdk.execute(quote, wallet, {
  confirmation: { rpcUrls: { 1: ["https://your-ethereum-rpc"], 8217: ["https://public-en.node.kaia.io"] } },
});
```

如果 10 分钟内未收到任何确认，SDK 将抛出 `TxNotConfirmedError`。交易已发送，因此不要提示“重试”，而应显示一个区块链浏览器链接。

## 处理错误 {#errors}

每个错误都是一个类型化的类，你可以使用 `instanceof` 进行检查：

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

| 错误                       | 当                                              |
| ------------------------ | ---------------------------------------------- |
| `WalletRejectedError`    | 用户拒绝了钱包的提示。                                    |
| `ChainMismatchError`     | 该钱包所在的区块链不正确。没有任何内容被提交或发送。                     |
| `GasEstimationError`     | 该交易会失败，因此未被发送。                                 |
| `TxNotConfirmedError`    | 已发送，但未在规定时间内确认。这可能仍会得到证实。                      |
| `RouteNotAllowedError`   | 该路径未包含在您的密钥的访问设置中。                             |
| `RouteNotSupportedError` | 没有哪家服务商能为这条路线报价。                               |
| `QuoteExpiredError`      | 该优惠已过期。获取新的报价。                                 |
| `RateLimitedError`       | 请求过多。 `retryAfterMs` 指定了何时重试。                  |
| `ApiError`               | 任何其他 API 错误。包含 `code`、`message` 和 `requestId`。 |

API 错误中包含该请求的 `requestId`。联系 [ecosystem@kaia.io](mailto:ecosystem@kaia.io) 时，请附上该信息。

## 更多 {#more}

- **实时显示新报价：** `sdk.streamQuotes(request, { onOffer, onComplete, onError })`。 `onOffer` 会在供应商回复时获取每份报价；`onComplete` 返回的响应与 `getQuote` 相同。
- **完整参考文档：** 每个方法和选项都在该包（`docs/` 文件夹）以及 [npm](https://www.npmjs.com/package/@kaiachain/bridge-aggregator-sdk) 上有详细说明。
- \*\*可运行的示例：\*\*该包的 `examples/` 文件夹中包含用于发现路由、Kaia ↔ Polygon 以及在 Kaia 上进行交换的脚本。
