---
sidebar_label: Sử dụng SDK
---

# Sử dụng SDK Kaia Bridge Aggregator

[`@kaiachain/bridge-aggregator-sdk`](https://www.npmjs.com/package/@kaiachain/bridge-aggregator-sdk) là một ứng dụng khách TypeScript có kiểu dữ liệu dành cho [API HTTP](./http-api.md). Ngoài các lệnh gọi API, nó còn xử lý việc phê duyệt token, ký xác nhận, chờ xác nhận, theo dõi và yêu cầu nhận Wormhole; do đó, toàn bộ quá trình chuyển khoản chỉ cần một lệnh gọi duy nhất, và quy trình này giống nhau đối với mọi nhà cung cấp.

## Cài đặt {#install}

```bash
npm install @kaiachain/bridge-aggregator-sdk ethers
```

Hãy sử dụng phiên bản 0.3.0 trở lên. Nó chạy trên Node.js 18 trở lên và trên bất kỳ trình đóng gói trình duyệt hiện đại nào. `ethers` (phiên bản v6 hoặc v5) chỉ cần thiết cho bộ điều hợp ví tích hợp sẵn.

## Tạo khách hàng {#create-a-client}

```ts
import { KaiaBridgeSDK } from "@kaiachain/bridge-aggregator-sdk";

const sdk = new KaiaBridgeSDK({
  apiKey: process.env.KAIA_BRIDGE_API_KEY, // secret: keep it on your server
  baseUrl: "https://bridge-aggregator-api.kaia.io", // QA: https://bridge-aggregator-api.qa.kaia.io
});
```

Khóa API là thông tin bí mật. Trong ứng dụng trình duyệt, hãy chỉ định `baseUrl` trỏ đến máy chủ phía sau của bạn, yêu cầu máy chủ phía sau thêm tiêu đề `X-API-Key` và bỏ qua `apiKey`. Để lấy khóa, hãy xem [Lấy khóa](./kaia-bridge-aggregator.md#get-a-key).

## Kết nối ví {#connect-a-wallet}

SDK thực hiện việc ký thông qua một bộ điều hợp ví nhỏ. Một hàm dành cho các hợp chất ete đã được tích hợp sẵn:

```ts
import { BrowserProvider, JsonRpcProvider, Wallet } from "ethers";
import { createEthersWalletAdapter } from "@kaiachain/bridge-aggregator-sdk";

// In a browser: the user's wallet
const wallet = createEthersWalletAdapter(await new BrowserProvider(window.ethereum).getSigner());

// On a server: a private key
const wallet = createEthersWalletAdapter(new Wallet(process.env.PRIVATE_KEY!, new JsonRpcProvider(RPC_URL)));
```

Đối với viem, wagmi hoặc một thư viện khác, hãy triển khai năm phương thức của `EVMWalletAdapter`: `getChainId`, `getAddress`, `sendTransaction`, `readContract` và `estimateGas`.

## Token cầu nối {#bridge}

Mỗi đề xuất của nhà cung cấp đều có cấu trúc giống nhau, và hàm `execute` sẽ thực thi bất kỳ đề xuất nào trong số đó theo cùng một cách.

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

`execute` thực thi đề nghị tốt nhất, `quote.offers[0]`. Để sử dụng nhà cung cấp khác, hãy truyền thông tin về nhà cung cấp mà người dùng đã chọn: `sdk.execute(quote, wallet, { offer })`. Trước khi thực thi, hàm `execute` sẽ kiểm tra xem ví có nằm trên chuỗi nguồn hay không (nếu không thì sẽ xảy ra lỗi `ChainMismatchError`), và trước khi gửi, hàm này sẽ kiểm tra xem giao dịch có bị thất bại hay không (lỗi `GasEstimationError`). Trong cả hai trường hợp, đều không có dữ liệu nào được gửi đi.

Một loại tiền điện tử gốc (ETH, KAIA, BNB, …) là `0x0000000000000000000000000000000000000000`. Việc này không cần sự chấp thuận; số tiền được chuyển dưới dạng `giá trị` của giao dịch.

Hãy lưu lại `result.transfer` (`{ adaptorId, swapId, txHash }`, cũng được truyền vào hàm `onTxSent`) để kiểm tra trạng thái sau này, ví dụ như sau khi tải lại trang:

```ts
const status = await sdk.getSwapStatus(result.transfer!);
```

Để ký ở một nơi khác (dịch vụ lưu ký, ví đa chữ ký, giao diện người dùng của riêng bạn), hãy tự thực hiện các bước này. Chúng đều giống nhau đối với mọi nhà cung cấp:

```ts
const commit = await sdk.commitOffer(quote.offers[0]); // can be used once
if (commit.approval) {
  // approve commit.approval.amount of commit.approval.token for commit.approval.spender
}
// commit.transaction is { to, data, value, chainId }: sign and send it as is
const txHash = await sendWithYourSigner(commit.transaction);
const final = await sdk.pollUntilComplete({ adaptorId: commit.adaptorId, swapId: commit.swapId, txHash });
```

## Yêu cầu chuyển khoản qua Wormhole {#claim}

Một giao dịch chuyển tiền qua Wormhole bao gồm hai bước: nạp tiền trên chuỗi nguồn, sau đó là yêu cầu nhận tiền trên chuỗi đích sau khi Wormhole đã xác nhận (khoảng một phút từ Kaia, BNB Chain hoặc Polygon; khoảng 20 phút từ Ethereum, Arbitrum hoặc Base). Người dùng sẽ thanh toán phí gas cho giao dịch trên chuỗi đích. Trước khi người dùng xác nhận giao dịch, hãy hiển thị thông tin `claim` (chuỗi đích và ước tính phí gas) và `notices` của ưu đãi.

```ts
const result = await sdk.execute(quote, wallet, { offer: wormholeOffer });

if (result.finalStatus?.status === "ready_to_claim") {
  await switchChain(result.claim!.chainId); // with your wallet library
  const { claimTxHash } = await sdk.claim(result.transfer!, wallet);
}
```

Để hiển thị các giao dịch chuyển khoản vẫn đang chờ được xác nhận (sau khi nạp lại hoặc trên một thiết bị khác), hãy liệt kê chúng và chuyển bất kỳ giao dịch nào trong số đó sang hàm `claim`:

```ts
const { claims } = await sdk.getPendingClaims(me);
await sdk.claim(claims[0], wallet); // the wallet must be on claims[0].claim.chainId
```

## Trao đổi token trên Kaia {#swap-on-kaia}

Khi cả hai ID chuỗi đều là `8217`, các giao dịch này là các giao dịch hoán đổi trên Kaia. Chúng không cần lệnh commit, và lệnh `execute` cũng thực thi chúng theo cách tương tự:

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

Nếu token cần được phê duyệt trước, hàm `execute` sẽ gửi yêu cầu phê duyệt, lấy báo giá mới bằng hàm `request`, sau đó thực hiện giao dịch hoán đổi với cùng một nhà cung cấp.

## Đừng để người dùng phải chờ đợi {#confirmation}

Một số ví không bao giờ thông báo rằng một giao dịch đã được khai thác. Hãy cung cấp các điểm cuối RPC của SDK mà bạn tin tưởng; hệ thống cũng sẽ tự động kiểm tra chuỗi khối, nhờ đó ứng dụng của bạn sẽ không phải chờ đợi một giao dịch đã được xử lý xong:

```ts
await sdk.execute(quote, wallet, {
  confirmation: { rpcUrls: { 1: ["https://your-ethereum-rpc"], 8217: ["https://public-en.node.kaia.io"] } },
});
```

Nếu không có xác nhận nào trong vòng 10 phút, SDK sẽ ném ra lỗi `TxNotConfirmedError`. Giao dịch đã được gửi đi, vì vậy đừng hiển thị thông báo “thử lại”: thay vào đó, hãy hiển thị liên kết đến trình khám phá blockchain.

## Xử lý lỗi {#errors}

Mỗi lỗi đều là một lớp có kiểu dữ liệu mà bạn có thể kiểm tra bằng `instanceof`:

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

| Lỗi                                       | Khi nào                                                                                          |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `Lỗi ví bị từ chối`                       | Người dùng đã từ chối lời nhắc từ ví.                                                            |
| `ChainMismatchError`                      | Ví đang nằm trên chuỗi khối sai. Chưa có nội dung nào được xác nhận hoặc gửi đi.                 |
| `Lỗi ước tính lượng khí`                  | Giao dịch sẽ không thành công, nên nó đã không được gửi đi.                                      |
| `TxNotConfirmedError`                     | Đã gửi, nhưng chưa được xác nhận trong thời hạn quy định. Có thể vẫn còn khả năng được xác nhận. |
| `Lỗi không được phép đi theo tuyến đường` | Đường dẫn này không có trong cài đặt quyền truy cập của khóa của bạn.                            |
| `Lỗi đường dẫn không được hỗ trợ`         | Không có nhà cung cấp nào có thể báo giá cho tuyến đường này.                                    |
| `Lỗi trích dẫn đã hết hạn`                | Ưu đãi đã hết hạn. Yêu cầu báo giá mới.                                                          |
| `RateLimitedError`                        | Quá nhiều yêu cầu. `retryAfterMs` chỉ định thời điểm cần thử lại.                                |
| `ApiError`                                | Bất kỳ lỗi API nào khác. Có các trường `code`, `message` và `requestId`.                         |

Các lỗi API đều chứa `requestId` của yêu cầu. Hãy đính kèm thông tin này khi bạn liên hệ với [ecosystem@kaia.io](mailto:ecosystem@kaia.io).

## Xem thêm {#more}

- **Hiển thị các ưu đãi ngay khi chúng xuất hiện:** `sdk.streamQuotes(request, { onOffer, onComplete, onError })`. `onOffer` nhận từng đề xuất khi nhà cung cấp trả lời; `onComplete` nhận được phản hồi tương tự như `getQuote`.
- **Thông tin tham khảo đầy đủ:** mọi phương thức và tùy chọn đều được ghi chép chi tiết trong gói (thư mục `docs/`) và trên [npm](https://www.npmjs.com/package/@kaiachain/bridge-aggregator-sdk).
- **Các ví dụ có thể chạy được:** thư mục `examples/` của gói này chứa các tập lệnh để phát hiện các tuyến đường, kết nối Kaia ↔ Polygon và các giao dịch hoán đổi trên Kaia.
