# Vòng đời của trình xác thực

Từ đợt hardfork Permissionless (Kaia v3.0), một trình xác thực tham gia, tạm dừng, tiếp tục hoạt động và rời khỏi mạng thông qua các chuyển đổi trạng thái trên chuỗi. Đội ngũ Kaia hiện không còn thực hiện việc thêm hoặc loại bỏ các trình xác thực theo cách thủ công nữa. Các quy tắc được quy định trong [KIP-286](https://kips.kaia.io/KIPs/kip-286), và trạng thái của mỗi nút được ghi lại trong hợp đồng hệ thống AddressBookV2 ([KIP-290](https://kips.kaia.io/KIPs/kip-290)).

| Mạng       | Khối hardfork không cần sự cho phép                  | Phát hành                                                       |
| :--------- | :--------------------------------------------------- | :-------------------------------------------------------------- |
| Kairos     | `#233.366.400` (ngày 18 tháng 11 năm 2026)           | [v3.0.0](https://github.com/kaiachain/kaia/releases/tag/v3.0.0) |
| Mạng chính | `#237.081.600` (dự kiến vào ngày 7 tháng 1 năm 2027) | [v3.0.1](https://github.com/kaiachain/kaia/releases/tag/v3.0.1) |

Trang này giải thích các trạng thái và các quy tắc. Để gửi các giao dịch chuyển đổi từ nút của bạn, hãy tham khảo [Các thao tác xác thực với kcn valops](./validator-operations.md).

## Các bang <a id="states"></a>

Một nút có thể ở một trong chín trạng thái.

| Nhóm        | Tiểu bang          | Ý nghĩa                                                                                                                                                   |
| :---------- | :----------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Đăng ký     | Không rõ           | Chưa đăng ký.                                                                                                                                             |
| Đăng ký     | Đã đăng ký         | Đã được đăng ký trong AddressBookV2. Chưa phải là ứng cử viên.                                                                                            |
| Ứng viên    | CandReady          | Đã cho thấy rằng hệ thống đã sẵn sàng cho việc thử nghiệm VRank vào epoch tiếp theo.                                                                      |
| Ứng viên    | Kiểm tra nến       | Trong quá trình thử nghiệm VRank, nhằm chứng minh rằng cơ sở hạ tầng của mình là đáng tin cậy.                                                            |
| Bộ xác thực | ValActive          | Nằm trong top 50 theo tỷ lệ sở hữu. Tham gia vào quá trình đạt được sự đồng thuận và nhận phần thưởng.                                                    |
| Bộ xác thực | ValReady           | Đã cho thấy rằng họ đã sẵn sàng để trở thành ValActive. Đang chờ lọt vào top 50.                                                                          |
| Bộ xác thực | ValKhông hoạt động | Không tham gia vào quá trình đạt được sự đồng thuận. Phải gửi tín hiệu cho biết đã sẵn sàng hoặc phải rời đi trước khi hết thời gian chờ không hoạt động. |
| Bộ xác thực | ValĐã tạm dừng     | Đang trong quá trình bảo trì hoặc khôi phục. Hoặc do người xác thực yêu cầu, hoặc do vi phạm VRank ở mức độ nhẹ.                                          |
| Bộ xác thực | ValExiting         | Rời khỏi tập hoạt động. Sẽ chuyển sang trạng thái ValInactive vào epoch tiếp theo.                                                                        |

Chỉ các trình xác thực ValActive mới tham gia vào quá trình đạt đồng thuận và nhận phần thưởng.

## Cách một nút chuyển đổi giữa các trạng thái <a id="how-a-node-moves-between-states"></a>

Quá trình chuyển đổi diễn ra theo một trong hai cách sau:

- **Giao dịch của bạn.** Người vận hành nút gửi một giao dịch, ví dụ như với [`kcn valops`](./validator-operations.md). Nó sẽ có hiệu lực từ khối tiếp theo.
- **Tự động.** Mạng sẽ thực hiện quá trình chuyển đổi, hoặc tại khối đầu tiên của một epoch, hoặc tại bất kỳ khối nào khi có vi phạm quy tắc hoặc hết thời gian chờ.

Một epoch tương đương với 86.400 khối, tức là khoảng một ngày nếu tính với tốc độ một khối mỗi giây.

### Tham gia <a id="joining"></a>

1. **Đăng ký** nút trong AddressBookV2 (Chưa biết → Đã đăng ký).
2. **Tình trạng sẵn sàng nhận tín hiệu** với tư cách là ứng viên (Đã đăng ký → CandReady). Nút này cần có ít nhất số tiền đặt cọc tối thiểu. Tối đa chỉ có 3 nút có thể hoạt động trong CandReady cùng một lúc, và tổng số ứng viên và người xác thực không được vượt quá 100.
3. Vào epoch tiếp theo, nút **bắt đầu thử nghiệm VRank** (CandReady → CandTesting). Nếu số cổ phần của nó tại thời điểm đó thấp hơn mức tối thiểu, nó sẽ quay trở lại trạng thái “Đã đăng ký”.
4. Vào thời điểm tiếp theo, bài kiểm tra sẽ được chấm điểm:
   - Đã vượt qua và lọt vào top 50 theo số tiền đặt cược: nút đó sẽ trở thành **ValActive**.
   - Đạt yêu cầu nhưng không nằm trong top 50: nút đó sẽ chuyển sang trạng thái **ValInactive**.
   - Thất bại: nút quay trở lại trạng thái **Đã đăng ký**.

### Vẫn nằm trong tập hoạt động <a id="staying-in-the-active-set"></a>

Trong mỗi giai đoạn, các trình xác thực ValActive, ValReady và ValPaused cùng các ứng viên đã vượt qua vòng kiểm tra sẽ cạnh tranh để giành 50 suất dựa trên số tiền đặt cọc.

- Một trình xác thực **ValReady** nằm trong top 50 sẽ trở thành ValActive.
- Một trình xác thực **ValActive** sẽ duy trì trạng thái ValActive miễn là nó vẫn nằm trong top 50.
- Một trình xác thực **ValPaused** nằm trong top 50 sẽ vẫn ở trạng thái tạm dừng. Nó phải tự động hoạt động trở lại.
- Một người xác thực nằm ngoài top 50 hoặc có số tiền đặt cược thấp hơn mức tối thiểu sẽ chuyển sang trạng thái **ValInactive**.

Một trình xác thực ValInactive muốn tham gia cạnh tranh trở lại phải đặt cọc đủ số lượng và thông báo trạng thái sẵn sàng (ValInactive → ValReady). Nó có thể hủy thiết lập này bất cứ lúc nào (ValReady → ValInactive).

Số tiền staking được tính là số tiền staking hiệu lực: số tiền đã staking trừ đi số tiền đang được rút khỏi staking ([KIP-290](https://kips.kaia.io/KIPs/kip-290)).

### Bảo trì <a id="maintenance"></a>

Một trình xác thực ValActive có thể tự tạm dừng để bảo trì (ValActive → ValPaused) và tiếp tục hoạt động khi hoàn tất (ValPaused → ValActive). Cả hai đều có hiệu lực kể từ khối tiếp theo.

- Số lượng người xác thực có thể bị tạm dừng cùng lúc là có hạn, do đó yêu cầu tạm dừng có thể bị từ chối.
- Một trình xác thực bị tạm dừng trong thời gian dài hơn thời gian chờ tạm dừng sẽ chuyển sang trạng thái ValInactive.

### Rời đi <a id="leaving"></a>

1. Trình xác thực ValActive hoặc ValPaused **yêu cầu thoát** (→ ValExiting). Số lượng người xác thực có thể rút lui trong cùng một epoch là có giới hạn.
2. Vào thời điểm tiếp theo, nó sẽ chuyển sang trạng thái **ValInactive**.
3. Một trình xác thực ValInactive có thể **chuyển sang trạng thái khác** (ValInactive → Đã đăng ký).

Sau đó, một nút đã đăng ký có thể được xóa khỏi AddressBookV2 (Đã đăng ký → Không xác định).

## Hình phạt và thời gian tạm dừng <a id="penalties-and-timeouts"></a>

VRank ([KIP-227](https://kips.kaia.io/KIPs/kip-227)) đánh giá các trình xác thực. Vòng đời sử dụng hai chỉ số:

- **Điểm thất bại khi đề xuất (PFS)**, dành cho các trình xác thực ValActive không thể đề xuất khối.
- **Điểm trượt của thí sinh (CFS)**, dành cho các thí sinh trong quá trình thi.

| Điều gì sẽ xảy ra                                                                               | Kết quả                                                                                    |
| :---------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------- |
| CFS của thí sinh đạt ngưỡng (300) trong quá trình thi                                           | CandTesting → Được đăng ký vào epoch tiếp theo                                             |
| Vi phạm nhẹ: Chỉ số PFS của trình xác thực ValActive lớn hơn 0 nhưng nhỏ hơn ngưỡng (2)         | ValActive → ValPaused                                                                      |
| Vi phạm nghiêm trọng: Chỉ số PFS của trình xác thực ValActive đạt đến ngưỡng (2)                | ValActive → ValExiting                                                                     |
| Số tiền đặt cọc của một trình xác thực ValActive hoặc ValPaused giảm xuống dưới mức tối thiểu   | → ValExiting. Tại một khối thời đại, nó sẽ chuyển sang trạng thái ValInactive ngay lập tức |
| Số tiền đặt cọc của một người xác thực ValReady đã giảm xuống dưới mức tối thiểu                | ValReady → ValInactive                                                                     |
| Một trình xác thực ở trạng thái ValPaused lâu hơn thời gian chờ tạm dừng                        | ValPaused → ValInactive                                                                    |
| Một trình xác thực ở trạng thái ValInactive hoặc ValReady lâu hơn thời gian chờ không hoạt động | → Đã đăng ký                                                                               |

Ghi chú:

- Các lần tạm dừng và thoát bắt buộc cũng chịu sự giới hạn về số lượng khe (slot) giống như các trường hợp tự nguyện, và chúng sẽ không được áp dụng nếu việc đó dẫn đến số lượng trình xác thực ValActive còn lại quá ít để đạt được sự đồng thuận.
- Bộ đếm thời gian không hoạt động cộng dồn thời gian trong các biến ValInactive và ValReady. Việc chuyển đổi giữa hai trạng thái này sẽ không làm thiết lập lại giá trị đó. Nó chỉ được đặt lại khi trình xác thực chuyển sang trạng thái ValActive hoặc Registered.
- Một nút quay trở lại trạng thái “Đã đăng ký” phải trải qua quá trình kiểm tra ứng viên một lần nữa để trở thành nút xác thực.

## Tham số <a id="parameters"></a>

Các giá trị dưới đây là những giá trị được nêu trong KIP-286. Các giá trị được áp dụng trên mỗi mạng lưới đều được thiết lập trên chuỗi khối.

| Tham số                           | Giá trị        | Ý nghĩa                                                                                |
| :-------------------------------- | :------------- | :------------------------------------------------------------------------------------- |
| Số tiền đặt cược tối thiểu        | 5.000.000 KAIA | Số lượng cổ phần cần thiết để trở thành ứng viên và duy trì vị trí trong nhóm xác thực |
| Các trình xác thực đang hoạt động | 50             | Số lượng tối đa các trình xác thực ValActive và ValPaused                              |
| Số nút tối đa                     | 100            | Tổng số lượng tối đa của các ứng viên và người xác nhận                                |
| Các trò chơi xèng CandReady       | 3              | Số nút tối đa trong CandReady                                                          |
| Kỷ                                | 86.400 khối    | Khoảng thời gian dành cho việc đánh giá VRank và cho cuộc thi 50 người dẫn đầu         |
| Thời gian chờ tạm dừng            | 8 giờ          | Thời gian tối đa trong trạng thái ValPaused                                            |
| Thời gian chờ khi không hoạt động | 30 ngày        | Tổng thời gian tối đa ở trạng thái ValInactive và ValReady                             |
| Ngưỡng PFS                        | 2              | Mức PFS mà tại đó vi phạm được coi là nghiêm trọng                                     |
| Giá trị ngưỡng CFS                | 300            | Điểm CFS mà tại đó thí sinh bị trượt kỳ thi                                            |

## Những thay đổi đối với các nhà khai thác hiện tại là gì? <a id="what-changed-for-existing-operators"></a>

- **Ủy ban.** Ủy ban của một khối bao gồm tất cả các trình xác thực ValActive chưa bị đình chỉ. Tham số quản trị `istanbul.committeesize` bị bỏ qua.
- **Các cuộc bỏ phiếu về quản trị.** `governance_vote` từ chối các đề xuất `governance.addvalidator`, `governance.removevalidator` và `istanbul.committeesize`.
- **Thông tin về việc đặt cược.** `kaia_getStakingInfo` và `governance_getStakingInfo` chỉ liệt kê các validator nhận phần thưởng đặt cược của khối (các validator ValActive), và các số tiền được hiển thị là số tiền đặt cược có hiệu lực.
- **Mạng.** Một CN được các CN khác chấp nhận dựa trên trạng thái của nó trong AddressBookV2, và Nút Proxy sẽ bị ngừng hoạt động. Xem [Cấu hình mạng](../network-configuration.md) và [Đã ngừng sử dụng](../../retired/retired.md).

## Kiểm tra tình trạng và điểm số <a id="checking-state-and-scores"></a>

- Hàm `kaia_getNodesByState` trả về các nút trong AddressBookV2 tại một khối, được lọc theo trạng thái.
- `governance_getPFS` và `governance_getCFS` trả về điểm thất bại của đề xuất VRank và điểm thất bại của ứng viên.
- [`kcn valops`](./validator-operations.md) sẽ hiển thị trạng thái của nút của bạn sau mỗi lệnh.
