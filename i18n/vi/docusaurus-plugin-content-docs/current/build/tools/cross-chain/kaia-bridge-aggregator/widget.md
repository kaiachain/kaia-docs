---
sidebar_label: Nhúng tiện ích
---

# Nhúng tiện ích Kaia Bridge

Widget này sẽ hiển thị Kaia Bridge trên trang web của bạn chỉ với một iframe. Người dùng của bạn sẽ chọn các chuỗi khối và token, so sánh các gói dịch vụ của từng nhà cung cấp, rồi ký giao dịch bằng ví riêng của họ. Bạn không cần phần backend hay bất kỳ đoạn mã cầu nối nào.

## 1. Yêu cầu khóa widget {#request-a-widget-key}

Hãy gửi email đến [ecosystem@kaia.io](mailto:ecosystem@kaia.io) kèm theo tên dự án của bạn và **tất cả các trang web sẽ hiển thị tiện ích này**, dưới dạng tên miền và máy chủ, ví dụ: `https://app.example.com`. Hãy liệt kê từng tên miền con một cách riêng biệt. Kaia gửi cho bạn:

- một **khóa widget**, `kaia_pk_…`, và
- mã nhúng.

Khóa widget là khóa công khai: nó được thiết kế để được chèn vào mã HTML của trang web của bạn. Tính năng này chỉ hoạt động bên trong widget Kaia, chỉ trên các trang web mà bạn đã liệt kê và chỉ với các cài đặt quyền truy cập của bạn (nhà cung cấp, chuỗi, mã thông báo và giới hạn tần suất). Nó không thể được sử dụng để gọi API từ bất kỳ nơi nào khác.

Điều này không giống như khóa API (`kaia_…`), vốn là thông tin bí mật. Không bao giờ được đưa khóa API vào trang web.

## 2. Thêm iframe {#add-the-iframe}

```html
<iframe
  src="https://bridge-aggregator.kaia.io/widget?key=kaia_pk_YOUR_KEY"
  title="Kaia Bridge"
  style="width: 420px; max-width: 100%; height: 640px; border: 0"
  allow="clipboard-write"
></iframe>
```

Các trình duyệt chỉ hiển thị tiện ích này trên các trang web mà bạn đã liệt kê. Trên bất kỳ trang web nào khác, khung đó sẽ vẫn trống.

### Tham số URL {#url-parameters}

| Tham số       | Bắt buộc | Chức năng của nó là gì?                                                                                        |
| ------------- | -------- | -------------------------------------------------------------------------------------------------------------- |
| `key`         | Đúng vậy | Khóa widget của bạn. Nếu thiếu, sai hoặc bị tắt, tiện ích sẽ hiển thị thông báo “Tiện ích này không khả dụng”. |
| `fromChainId` | Không    | Chuỗi nguồn để bắt đầu, ví dụ như `1` đối với Ethereum.                                                        |
| `toChainId`   | Không    | Hãy bắt đầu với chuỗi điểm đến. Giá trị mặc định là Kaia (`8217`).                                             |

Các phím widget thường giữ Kaia ở một bên của mỗi tuyến đường; Kaia thiết lập điều này thông qua cài đặt quyền truy cập của bạn. Sau đó, nếu người dùng chọn một chuỗi khác ở một bên, bên còn lại sẽ chuyển sang Kaia, và một URL như `?fromChainId=1&toChainId=56` sẽ mở ra với đường dẫn Ethereum → Kaia. Một khóa không có cài đặt này sẽ mở các chuỗi trong URL theo nguyên trạng.

## 3. Cho phép iframe tự điều chỉnh kích thước để vừa với nội dung (được khuyến nghị) {#resize}

Chiều cao của widget thay đổi khi người dùng di chuyển qua nó. Cách đơn giản nhất để duy trì kích thước phù hợp cho iframe là sử dụng tập lệnh hỗ trợ, tập lệnh này sẽ tạo iframe và tự động điều chỉnh kích thước cho bạn:

```html
<script src="https://bridge-aggregator.kaia.io/widget-helper.js"></script>
<div id="kaia-bridge-widget"></div>
<script>
  const widget = KaiaBridgeWidget.init({
    container: "#kaia-bridge-widget",
    options: { key: "kaia_pk_YOUR_KEY", fromChainId: 1 },
    minHeight: 560,
  });
  // Later: widget.updateOptions({ fromChainId: 56 }); widget.destroy();
</script>
```

| Tùy chọn    | Mặc định                                               | Chức năng của nó là gì?                                                                    |
| ----------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `container` | (bắt buộc)                                             | Thành phần, hay bộ chọn CSS, để chèn iframe vào.                                           |
| `tùy chọn`  | (bắt buộc)                                             | Các tham số URL ở trên. `key` là trường bắt buộc.                                          |
| `url`       | `/widget` trên máy chủ mà tập lệnh này xuất phát từ đó | Trang tiện ích. Tải tập lệnh từ máy chủ QA để nhúng tiện ích QA.                           |
| `minHeight` | `560`                                                  | Kích thước của iframe không bao giờ ngắn hơn mức này, tính bằng pixel.                     |
| `onMessage` | không có                                               | Được gọi mỗi khi có tin nhắn từ tiện ích. Xem [Theo dõi các sự kiện chuyển giao](#events). |

Nếu bạn muốn tự viết mã iframe, hãy theo dõi các thông báo về chiều cao của widget. Widget này chỉ gửi `{ type: "widget-resize", height }` đến trang của bạn. Trước khi sử dụng, hãy kiểm tra xem mỗi thông báo có xuất phát từ widget hay không:

```html
<iframe id="kaia-bridge" src="https://bridge-aggregator.kaia.io/widget?key=kaia_pk_YOUR_KEY"
        title="Kaia Bridge" style="width: 100%; max-width: 480px; height: 640px; border: 0"></iframe>
<script>
  const WIDGET_ORIGIN = "https://bridge-aggregator.kaia.io";
  const frame = document.getElementById("kaia-bridge");
  window.addEventListener("message", (event) => {
    if (event.origin !== WIDGET_ORIGIN || event.source !== frame.contentWindow) return;
    if (event.data?.type === "widget-resize") frame.style.height = Math.max(event.data.height, 560) + "px";
  });
</script>
```

## 4. Theo dõi các sự kiện chuyển tiếp (tùy chọn) {#events}

Widget này cũng thông báo cho trang của bạn khi một giao dịch được tiến hành. Hãy sử dụng các thông báo này cho giao diện người dùng (UI) hoặc hệ thống phân tích của bạn, ví dụ như để hiển thị lời cảm ơn hoặc thống kê số lần chuyển khoản đã hoàn tất. Giống như thông báo về việc thay đổi kích thước, các thông báo này chỉ được gửi đến nguồn gốc của trang của bạn.

| Thông điệp                                                                                                      | Khi đã được gửi đi                                                                                                                                                                     |
| --------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `{ type: "widget-resize", height }`                                                                             | Chiều cao của widget đã thay đổi.                                                                                                                                                      |
| `{ type: "transfer-sent", kind, adaptorId, fromChainId, toChainId, fromToken, toToken, fromAmount, txHash }`    | Người dùng đã ký và giao dịch đã được gửi đi. `kind` là `"bridge"` hoặc `"swap"`.                                                                                                      |
| `{ type: "claim-ready", adaptorId, fromChainId, toChainId, txHash }`                                            | Chỉ áp dụng cho Wormhole: hiện tại, yêu cầu đã có thể được thực hiện trên chuỗi đích.                                                                                                  |
| `{ type: "transfer-complete", kind, adaptorId, fromChainId, toChainId, txHash, toAmount?, destinationTxHash? }` | Các token đã đến. `toAmount` và `destinationTxHash` sẽ được bao gồm nếu có thông tin.                                                                                                  |
| `{ type: "transfer-failed", kind, adaptorId, txHash?, reason }`                                                 | Việc chuyển khoản đã thất bại. Nếu không có dữ liệu nào được gửi đi, thì `txHash` sẽ không có. Khi nhà cung cấp trả lại các mã thông báo, `reason` là `"Được nhà cung cấp hoàn tiền"`. |

`adaptorId` là nhà cung cấp, `txHash` là giao dịch trên chuỗi nguồn, và các số tiền là các chuỗi ký tự được biểu thị bằng đơn vị nhỏ nhất của token (ví dụ: `"1000000"` tương ứng với 1 USDT có 6 chữ số thập phân).

Khi sử dụng tập lệnh trợ giúp, hãy truyền tham số `onMessage`:

```html
<script>
  KaiaBridgeWidget.init({
    container: "#kaia-bridge-widget",
    options: { key: "kaia_pk_YOUR_KEY" },
    onMessage: (msg) => {
      if (msg.type === "transfer-complete") console.log("Arrived", msg.adaptorId, msg.txHash, msg.toAmount);
      if (msg.type === "transfer-failed") console.log("Failed", msg.reason);
    },
  });
</script>
```

Với iframe của riêng bạn, hãy thêm vào trình xử lý sự kiện ở trên, ngay sau phần kiểm tra `event.origin` và `event.source`:

```js
window.addEventListener("message", (event) => {
  if (event.origin !== WIDGET_ORIGIN || event.source !== frame.contentWindow) return;
  const msg = event.data;
  if (msg?.type === "transfer-sent") console.log("Sent", msg.kind, msg.fromAmount, msg.txHash);
  if (msg?.type === "transfer-complete") console.log("Arrived", msg.txHash);
});
```

Những thông báo này chỉ nhằm mục đích tạo sự thuận tiện, không phải là bằng chứng thanh toán. Nếu bạn cần thực hiện thao tác liên quan đến một giao dịch chuyển khoản, ví dụ như để ghi có vào tài khoản của người dùng, hãy kiểm tra mã băm giao dịch trên chuỗi khối. Chuỗi khối chính là nguồn thông tin đáng tin cậy.

## Những gì người dùng của bạn nhìn thấy {#what-users-see}

- **Bridge:** Chọn nguồn và đích, nhập số tiền, rồi so sánh các đề xuất của từng nhà cung cấp. Mỗi đề nghị đều hiển thị số tiền nhận được, phí và thời gian. Gói ưu đãi mang lại lợi ích cao nhất được gắn nhãn **Lợi nhuận cao nhất**, còn gói nhanh nhất được gắn nhãn **Nhanh nhất**. Lựa chọn mang lại lợi ích nhiều nhất sẽ được chọn theo mặc định, và người dùng có thể chọn một lựa chọn khác. Sau đó, người dùng ký tên. Widget này sẽ yêu cầu phê duyệt token trước tiên và theo dõi quá trình chuyển khoản cho đến khi khoản tiền đến nơi.
- **Các tuyến đường Wormhole:** Một giao dịch chuyển tiền qua Wormhole cần có một giao dịch thứ hai, đó là giao dịch xác nhận quyền sở hữu, trên chuỗi đích. Widget này thông báo điều này ngay từ đầu và hiển thị nút **Yêu cầu** khi yêu cầu đã sẵn sàng. Để thực hiện yêu cầu này, người dùng cần:
  - một lượng nhỏ token gốc của chuỗi đích để thanh toán phí giao dịch, ví dụ như BNB trên BNB Chain (khoảng 0,01 USD trong thử nghiệm của chúng tôi), và
  - chuỗi đó đã được thêm vào ví. Widget này yêu cầu ví thêm nó vào và chuyển sang sử dụng nó, và người dùng sẽ chấp thuận yêu cầu này trong ví.

  Các khoản chuyển khoản đang chờ được nhận vẫn có thể được nhận. Người dùng có thể quay lại sau, và tiện ích sẽ hiển thị lại danh sách đó.
- **Hoán đổi trên Kaia:** khi cả hai bên đều là Kaia, widget sẽ thực hiện hoán đổi giữa các token Kaia.
- **Kiếm tiền:** Người dùng có thể nạp USDT từ Kaia vào SuperEarn. Việc rút tiền được thực hiện trên [superearn.io](https://superearn.io/earn/earnusdt). Tab "Kiếm tiền" được bật theo mặc định. Để tắt tính năng này cho phím widget của bạn, hãy gửi email đến [ecosystem@kaia.io](mailto:ecosystem@kaia.io).
- **Ví:** các ví dưới dạng tiện ích mở rộng trình duyệt (MetaMask, Rabby, Kaia Wallet và các loại khác), cùng với WalletConnect dành cho các ứng dụng ví trên điện thoại. Trên điện thoại không có ví trong trình duyệt, tiện ích này sẽ hiển thị các tùy chọn **Mở trong MetaMask** hoặc **Mở trong Kaia Wallet**. Một số ví, trong đó có Kaia Wallet, yêu cầu phải thêm mạng đích trước khi thực hiện yêu cầu nhận tiền. Widget sẽ yêu cầu ví thêm nó vào, và người dùng sẽ chấp thuận yêu cầu đó trong ví.
- **Không có cửa sổ bật lên bất ngờ:** khi mở trang web, ví sẽ không bao giờ được mở. Người dùng quay lại, có ví đã được mở khóa và đã xác nhận trang web của bạn, sẽ được kết nối lại một cách tự động.
- **Hoàn tiền:** nếu nhà cung cấp không thể hoàn tất giao dịch chuyển tiền, họ có thể gửi các token trở lại ví của người dùng trên chuỗi nguồn. Sau đó, widget sẽ hiển thị thông báo **Đã hoàn tiền**, kèm theo số tiền và liên kết đến giao dịch hoàn tiền.
- **Kết quả rõ ràng:** sau khi người dùng ký xác nhận, tiện ích sẽ xác nhận giao dịch thông qua ví và các giao diện lập trình ứng dụng (RPC) trên chuỗi khối công khai. Nếu không có xác nhận nào trong vòng 10 phút, hệ thống sẽ hiển thị thông báo “Đã gửi, nhưng chưa được xác nhận” kèm theo một liên kết trình duyệt, thay vì yêu cầu gửi lại lần thứ hai.

## Bảo mật {#security}

- Chỉ có khóa widget mới được chèn vào các trang của bạn. Hãy lưu giữ mọi khóa API trên máy chủ của bạn.
- Trong trình xử lý sự kiện `message` của riêng bạn, hãy luôn kiểm tra `event.origin` và `event.source`, như đã trình bày ở trên.
- Khả năng hỗ trợ ví trong các khung iframe khác nhau tùy theo từng loại ví. Trước khi ra mắt, hãy kiểm tra các ví mà người dùng của bạn đang sử dụng trên tên miền chính thức của bạn.
- Để thêm hoặc xóa một trang web, hoặc để thay thế khóa widget bị rò rỉ, vui lòng gửi email đến [ecosystem@kaia.io](mailto:ecosystem@kaia.io). Khi khóa được thay thế, nó sẽ ngừng hoạt động ngay lập tức, vì vậy hãy cập nhật mã nhúng của bạn ngay lúc đó.

## Khắc phục sự cố {#troubleshooting}

| Những gì bạn thấy                                                                              | Nguyên nhân có thể                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Một khung trống, và bảng điều khiển trình duyệt đề cập đến `frame-ancestors`                   | Địa chỉ chính xác của trang của bạn không có trong danh sách của bạn. Kiểm tra `https://` so với `http://`, `www.`, các tên miền con và các cổng. Các thay đổi sẽ có hiệu lực trong vòng một phút.                                                                                                                                                                                                                                                         |
| Một khung trống trên trang `http://`                                                           | Chỉ bộ phận Kiểm tra Chất lượng (QA) mới chấp nhận các địa chỉ `http://localhost`. Trang “Production” và bất kỳ trang nào khác thuộc `http://` đều hiển thị khung trống. Xem [Bài kiểm thử trên QA](#test-on-qa).                                                                                                                                                                                                                                          |
| "Widget này hiện không khả dụng"                                                               | Tham số `key` bị thiếu hoặc nhập sai, hoặc tiện ích này đã bị tắt trong dự án của bạn.                                                                                                                                                                                                                                                                                                                                                                     |
| Thiếu một chuỗi hoặc một token                                                                 | Tính năng này không có trong cài đặt quyền truy cập của bạn, hoặc hiện tại không có tuyến đường trực tiếp đến hoặc đi từ Kaia.                                                                                                                                                                                                                                                                                                                             |
| Không có đề nghị nào với số tiền                                                               | Số tiền này thấp hơn mức tối thiểu mà các nhà cung cấp quy định. Mỗi nhà cung cấp đều có mức tối thiểu riêng, và các mức tối thiểu này có thể thay đổi. Ví dụ, theo kết quả kiểm tra của chúng tôi trên Kaia, Rhino.fi đưa ra mức giá khoảng 0,06 USDT, còn Layerswap dao động từ khoảng 0,2 đến 1 USDT tùy thuộc vào điểm đến. Wormhole không có mức tối thiểu cụ thể, nhưng người dùng cần có gas để nhận phần thưởng. Hãy thử dùng một lượng nhiều hơn. |
| Nút **Yêu cầu** vẫn chưa hiển thị                                                              | Yêu cầu bồi thường vẫn chưa được xử lý xong. Quá trình này mất khoảng một phút khi thực hiện từ Kaia, BNB Chain hoặc Polygon, và khoảng 20 phút khi thực hiện từ Ethereum, Arbitrum hoặc Base. Giao dịch chuyển khoản vẫn có thể được yêu cầu hoàn lại, do đó người dùng có thể quay lại sau.                                                                                                                                                              |
| "Yêu cầu không thành công: không thể phát hiện mạng", hoặc ví không thể kết nối với chuỗi khối | Mục kết nối mạng của ví dành cho chuỗi đích hiện không phản hồi. Hãy xóa mạng đó khỏi ví và thêm lại với địa chỉ RPC hoạt động (ví dụ: đối với BNB Chain là `https://bsc-dataseed.binance.org`), chuyển sang mạng đó, rồi nhấp vào **Claim** một lần nữa. Trong khi đó, khoản chuyển nhượng này vẫn có thể được yêu cầu hoàn lại.                                                                                                                          |
| Giao dịch này hiển thị **Đã hoàn tiền**                                                        | Nhà cung cấp không thể hoàn tất giao dịch và đã chuyển các token trở lại ví của người dùng trên chuỗi nguồn, sau khi trừ đi phí mạng. Không có gì bị mất cả. Người dùng có thể thử lại, ví dụ như với gói cước của một nhà cung cấp khác.                                                                                                                                                                                                                  |
| Yêu cầu này bị bác bỏ do thiếu khí                                                             | Ví này không có token gốc trên chuỗi đích. Nạp thêm một ít, ví dụ như một ít BNB trên BNB Chain, rồi nhấp vào **Nhận** một lần nữa.                                                                                                                                                                                                                                                                                                                        |

## Kiểm thử trên QA {#test-on-qa}

Sử dụng `https://bridge-aggregator-qa.kaia.io/widget?key=…` cùng với khóa widget QA, hoặc tải tệp `widget-helper.js` từ `https://bridge-aggregator-qa.kaia.io`. Các khóa QA và trang web được thiết lập riêng biệt so với môi trường sản xuất.

Các trang web mà bạn liệt kê phải sử dụng `https://`, ví dụ như `https://app.example.com`. Để thử nghiệm trên máy tính của bạn, QA cũng chấp nhận các địa chỉ `http://localhost`: hãy yêu cầu Kaia thêm, ví dụ như `http://localhost:3000`, vào danh sách các trang web trong tiện ích QA của bạn. Hệ thống sản xuất không bao giờ chấp nhận `http://`.
