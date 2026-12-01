---
sidebar_label: Tổng quan
---

# Trình tổng hợp Kaia Bridge

## Giới thiệu {#introduction}

Kaia Bridge Aggregator thực hiện việc chuyển token đến và đi từ Kaia thông qua một lần tích hợp duy nhất. Nó sẽ gửi yêu cầu đồng thời đến một số nhà cung cấp dịch vụ cầu nối (Rhino.fi, Layerswap, RocketX, [Chainlink CCIP](../chainlink-ccip.md) và [Wormhole](../wormhole.md)), hiển thị các đề xuất về lộ trình từ từng nhà cung cấp và cung cấp giao dịch để bạn ký xác nhận. Đối với các giao dịch hoán đổi giữa hai loại token trên Kaia, nền tảng này sử dụng Swapscanner.

Với tính năng này, bạn có thể:

- liệt kê các chuỗi khối và token có tuyến kết nối đang hoạt động đến hoặc từ Kaia;
- so sánh các gói dịch vụ từ mọi nhà cung cấp: số tiền nhận được, phí tính bằng USD và thời gian dự kiến;
- lấy một giao dịch đã sẵn sàng để ký cho ví của người dùng;
- theo dõi quá trình chuyển tiền cho đến khi tiền đến nơi, bao gồm cả bước yêu cầu bồi thường đối với Wormhole.

Mọi tuyến đường đều bắt đầu hoặc kết thúc tại Kaia. Nền tảng tổng hợp không bao giờ giữ tiền: người dùng ký xác nhận mỗi giao dịch chuyển tiền bằng ví của chính họ, và nhà cung cấp mà họ lựa chọn sẽ thực hiện việc chuyển các token.

## Chọn cách sử dụng {#choose-how-to-use-it}

| Bạn muốn                                                                                 | Sử dụng                                         | Hướng dẫn                         |
| ---------------------------------------------------------------------------------------- | ----------------------------------------------- | --------------------------------- |
| Hiển thị một cây cầu trên trang web của bạn mà không cần viết mã                         | Widget có thể nhúng (một iframe)                | [Chèn tiện ích](./widget.md)      |
| Tích hợp chức năng kết nối vào ứng dụng hoặc hệ thống backend TypeScript hoặc JavaScript | Bộ công cụ phát triển phần mềm (SDK) TypeScript | [Sử dụng SDK](./sdk.md)           |
| Gọi từ bất kỳ ngôn ngữ hoặc dịch vụ nào khác                                             | Giao diện lập trình ứng dụng HTTP               | [Sử dụng API HTTP](./http-api.md) |

Cả SDK và widget đều sử dụng cùng một API HTTP ở cấp độ nền tảng, do đó các chuỗi, mã thông báo và ưu đãi đều giống nhau trong cả ba thành phần này.

## Nhận chìa khóa {#get-a-key}

Hãy gửi email đến [ecosystem@kaia.io](mailto:ecosystem@kaia.io) kèm theo tên dự án và các tuyến đường bạn cần. Kaia sẽ thiết lập quyền truy cập cho bạn (bao gồm các nhà cung cấp, chuỗi khối và token mà ứng dụng của bạn có thể sử dụng, cũng như giới hạn tốc độ truy cập) và gửi cho bạn một khóa.

Có hai loại chìa khóa:

| Chìa khóa       | Có vẻ như   | Nó sẽ đi đâu                                      | Được sử dụng bởi                                                                                           |
| --------------- | ----------- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **Khóa API**    | `kaia_…`    | Chỉ dành riêng cho máy chủ của bạn. Đó là bí mật. | Giao diện lập trình ứng dụng (API) HTTP và bộ công cụ phát triển phần mềm (SDK), trong tiêu đề `X-API-Key` |
| **Phím widget** | `kaia_pk_…` | Trang web của bạn. Đó là thông tin công khai.     | Chỉ hiển thị tiện ích này, và chỉ trên các trang web mà bạn đã liệt kê                                     |

Không bao giờ được đưa khóa API vào trang web hoặc ứng dụng di động. Nếu phần frontend của bạn cần sử dụng API, hãy gửi các yêu cầu qua phần backend của riêng bạn và thêm khóa tại đó.

## Môi trường {#environments}

| Môi trường          | API                                        | Widget                                        |
| ------------------- | ------------------------------------------ | --------------------------------------------- |
| Sản xuất            | `https://bridge-aggregator-api.kaia.io`    | `https://bridge-aggregator.kaia.io/widget`    |
| Kiểm tra chất lượng | `https://bridge-aggregator-api.qa.kaia.io` | `https://bridge-aggregator-qa.kaia.io/widget` |

QA sử dụng các khóa riêng của mình. Tài liệu tham khảo API tương tác, bao gồm tất cả các tham số và phản hồi, có tại [bridge-aggregator-api.kaia.io/api-docs](https://bridge-aggregator-api.kaia.io/api-docs/).

## Cách thức thực hiện chuyển khoản {#how-a-transfer-works}

1. **Chọn các chuỗi.** Liệt kê các chuỗi có tuyến đường đến hoặc đi từ Kaia.
2. **Chọn các token.** Liệt kê các token có thể rời khỏi chuỗi nguồn, sau đó nêu rõ token được chọn sẽ trở thành gì trên chuỗi đích. Chỉ những token có tuyến đường đang hoạt động mới được liệt kê.
3. **Nhận các ưu đãi.** Yêu cầu báo giá. Bạn sẽ nhận được các ưu đãi từ mọi nhà cung cấp theo cùng một định dạng, với ưu đãi tốt nhất được hiển thị trước tiên; hãy để người dùng tự lựa chọn.
4. **Xác nhận.** Chốt ưu đãi đã chọn. Bạn sẽ nhận được giao dịch cần ký, và trước tiên là yêu cầu phê duyệt token nếu nhà cung cấp yêu cầu.
5. **Ký và gửi.** Người dùng ký bằng ví của mình.
6. **Theo dõi.** Kiểm tra trạng thái của giao dịch cho đến khi nó ở trạng thái `hoàn tất` hoặc `thất bại`.
7. **Yêu cầu (Chỉ áp dụng cho Wormhole).** Quá trình chuyển khoản qua Wormhole sẽ dừng lại ở trạng thái `ready_to_claim`. Sau đó, người dùng sẽ gửi một giao dịch thứ hai, tức là yêu cầu, trên chuỗi đích và thanh toán phí gas tại đó.

Việc hoán đổi giữa hai token trên Kaia bỏ qua bước cam kết: đề nghị đã chứa sẵn giao dịch cần ký (và sự chấp thuận, nếu cần).

## Các chuỗi được hỗ trợ {#supported-chains}

Kaia luôn nằm ở một bên của tuyến đường. Theo mặc định, phía còn lại có thể là Ethereum, BNB Chain, Polygon, Arbitrum, Base, Optimism hoặc Avalanche; Kaia có thể cung cấp thêm các chuỗi khối khác khi các nhà cung cấp bổ sung các tuyến kết nối. Các cài đặt trên chìa khóa của bạn có thể giúp thu hẹp danh sách. Hãy yêu cầu API cung cấp danh sách hiện tại thay vì ghi cứng nó vào mã nguồn.

## Thông tin hữu ích {#good-to-know}

- **Các ký hiệu token không phải là duy nhất.** Một chuỗi khối có thể có hai token có tên là `USDT`. Xác định các token dựa trên ID chuỗi và địa chỉ, tuyệt đối không dựa trên ký hiệu. Các token do nhà phát hành niêm yết trên Kaia (ví dụ: USDT và USDC trên Kaia) được gắn nhãn `official`.
- **Ưu đãi có thời hạn, và mỗi mã cam kết chỉ có thể sử dụng một lần.** Nếu người dùng thay đổi số tiền hoặc lộ trình, hoặc chờ quá lâu, hãy yêu cầu báo giá mới.
- **Các nhà cung cấp có mức tối thiểu.** Với số tiền quá nhỏ, có thể bạn sẽ không nhận được đề nghị nào từ một số nhà cung cấp. Với mức giá khoảng 50 đô la trở lên, bạn thường sẽ nhận được lời đề nghị từ tất cả các bên.
- **Wormhole cần hai giao dịch.** Yêu cầu rút tiền có thể được gửi khoảng một phút sau khi nạp tiền từ Kaia, BNB Chain hoặc Polygon, và khoảng 20 phút sau khi nạp tiền từ Ethereum, Arbitrum hoặc Base.
- **Cần trợ giúp?** Mỗi phản hồi API đều có tiêu đề `X-Request-ID`. Hãy đính kèm thông tin này khi bạn liên hệ với [ecosystem@kaia.io](mailto:ecosystem@kaia.io).
