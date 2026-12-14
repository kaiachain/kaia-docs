# Các hoạt động kiểm định với kcn valops

Từ phiên bản Kaia v3.0 trở đi, tệp nhị phân `kcn` đã bao gồm các lệnh con `kcn valops`. Chúng sẽ gửi các giao dịch liên quan đến [vòng đời trình xác thực](./validator-lifecycle.md) của nút của bạn đến hợp đồng AddressBookV2, đồng thời hỗ trợ bạn chuẩn bị các khóa để đăng ký.

```
kcn valops <command> [flags]
```

:::note

Các lệnh liên quan đến vòng đời được ký bằng khóa của nút, vì AddressBookV2 chỉ chấp nhận các lệnh này khi chúng được gửi trực tiếp từ chính ID của nút đó. Địa chỉ khóa nút (KAIA) sẽ dùng để thanh toán phí gas, vì vậy hãy duy trì một số dư KAIA nhỏ tại đó.

:::

## Các lệnh liên quan đến vòng đời <a id="lifecycle-commands"></a>

| Lệnh                     | Giai đoạn chuyển tiếp                 | Khi nào nên sử dụng nó                                                           |
| :----------------------- | :------------------------------------ | :------------------------------------------------------------------------------- |
| `ứng viên tiềm năng`     | Đã đăng ký → CandReady                | Bạn đã đăng ký và đặt cược, và muốn bắt đầu thử nghiệm VRank vào epoch tiếp theo |
| `ứng viên chưa sẵn sàng` | CandReady → Đã đăng ký                | Hủy trước khi bắt đầu bài kiểm tra                                               |
| `ready-validator`        | ValInactive → ValReady                | Cạnh tranh để giành một vị trí trong top 50 vào giai đoạn tiếp theo              |
| `unready-validator`      | ValReady → ValInactive                | Hủy tín hiệu sẵn sàng                                                            |
| `pause`                  | ValActive → ValPaused                 | Trước khi bảo trì                                                                |
| `sơ yếu lý lịch`         | ValPaused → ValActive                 | Sau khi bảo trì                                                                  |
| `exit`                   | ValActive hoặc ValPaused → ValExiting | Giữ nguyên bộ trình xác thực                                                     |
| `ngoài bo mạch`          | ValInactive → Đã đăng ký              | Ngắt kết nối nút sau khi nó đã thoát khỏi hệ thống                               |

Chạy lệnh trên máy chủ CN:

```sh
# Package (rpm) installation: uses /var/kcnd/data
kcn valops ready-candidate

# Archive (tar) installation: pass DATA_DIR from conf/kcnd.conf
kcn valops ready-candidate --datadir /data/kcnd
```

### Cờ <a id="flags"></a>

| Cờ              | Mặc định             | Mô tả                                                                                                                                |
| :-------------- | :------------------- | :----------------------------------------------------------------------------------------------------------------------------------- |
| `--datadir`     | `/var/kcnd/data`     | Thư mục dữ liệu của nút. Khóa nút sẽ được đọc từ `<datadir>/nodekey` nếu khóa này tồn tại, nếu không thì từ `<datadir>/klay/nodekey` |
| `--endpoint`    | `<datadir>/klay.ipc` | Điểm cuối RPC để gửi qua (HTTP, WS hoặc IPC)                                                                                         |
| `--private-key` |                      | Khóa riêng được mã hóa theo hệ thập lục phân, được sử dụng thay cho tệp khóa của nút                                                 |
| `--timeout`     | `2m`                 | Phải đợi bao lâu để nhận được biên lai giao dịch?                                                                                    |

Nên sử dụng tệp khóa nút. Một khóa được truyền qua tùy chọn `--private-key` sẽ được lưu lại trong lịch sử lệnh của shell và hiển thị trong danh sách các tiến trình trong khi lệnh đang chạy.

### Chức năng của lệnh này là gì <a id="what-the-command-does"></a>

1. Nó hiển thị những thông tin mà nó sắp gửi: phương thức, điểm cuối, ID chuỗi, người gửi và ID nút.
2. Nó kiểm tra giao dịch bằng hàm `eth_call` và xác minh xem người gửi có đủ khả năng thanh toán phí gas hay không. Nếu một trong hai bước kiểm tra không thành công, sẽ không có dữ liệu nào được gửi đi.
3. Nó gửi giao dịch và chờ nhận biên nhận.
4. Chương trình này đọc trạng thái của nút từ AddressBookV2 và hiển thị kết quả.

```
method:   readyCandidate
datadir:  /var/kcnd/data (default)
endpoint: /var/kcnd/data/klay.ipc
chain ID: 8217
sender:   0x9a3f...
node ID:  0x9a3f...
epoch:    next epoch block 233366400, about 3h12m0s left
tx: 0xabc123...
waiting for receipt...
status: success
state:    CandReady
suspended: false
```

### Những điều cần lưu ý <a id="things-to-watch"></a>

- **Gần đến khối epoch.** `ready-candidate` và `ready-validator` sẽ hiển thị cảnh báo khi còn dưới 5 phút trước khi đến khối epoch tiếp theo. Nếu giao dịch được đưa vào sau khối đó, thì sự thay đổi sẽ có hiệu lực một kỷ nguyên sau đó.
- **Thời gian chờ không hoạt động.** `ready-validator` sẽ đưa ra cảnh báo khi thời gian chờ không hoạt động của nút kết thúc trước khối epoch mà tại đó nút đó sẽ bắt đầu hoạt động. Sau đó, nút này sẽ chuyển sang trạng thái “Đã đăng ký” và phải trải qua giai đoạn `ready-candidate` một lần nữa.
- **Giao dịch đang chờ xử lý.** Kể từ phiên bản v3.0.1, lệnh này sẽ từ chối gửi nếu người gửi đã có một giao dịch đang chờ xử lý tại nút đầu cuối. Hãy kiểm tra biên lai của giao dịch trước đó trước khi thử lại.
- **Không có nút ngang hàng.** Kể từ phiên bản v3.0.1, lệnh này sẽ hiển thị cảnh báo khi nút đầu cuối không có nút ngang hàng. Sử dụng `--endpoint` để gửi dữ liệu qua một nút đã kết nối.
- **Không có biên lai.** Nếu không nhận được biên lai trong vòng `--timeout`, kết quả sẽ không rõ. Hãy kiểm tra mã băm giao dịch trước khi gửi lại.
- **Giới hạn khe.** Các lệnh `pause` và `exit` có thể bị từ chối nếu đã có quá nhiều trình xác thực đang tạm dừng hoặc thoát khỏi hệ thống. Xem [Vòng đời của trình xác thực](./validator-lifecycle.md#maintenance).

## Chuẩn bị chìa khóa <a id="preparing-keys"></a>

Hai lệnh này hoạt động ở chế độ ngoại tuyến. Họ không gửi giao dịch.

### tạo khóa <a id="generate-keys"></a>

```sh
kcn valops generate-keys --datadir /var/kcnd/data
```

`generate-keys` tạo bộ khóa để thực hiện quy trình onboarding tại `<datadir>/klay`. Nó không bao giờ ghi đè lên tệp. Các khóa hiện có của một nút đã được chạy trước đó sẽ được tái sử dụng, và chỉ các tệp còn thiếu mới được tạo ra.

| Chìa khóa         | Vai trò                                                                                      |
| :---------------- | :------------------------------------------------------------------------------------------- |
| `nodekey`         | Thông tin nhận dạng nút (P2P) và ID nút. Ký các giao dịch trong chu kỳ đời sống              |
| `bls-nodekey`     | Khóa BLS được thống nhất. Khóa công khai và bằng chứng sở hữu của nó đã được đăng ký với nút |
| `quản lý`         | Triển khai hợp đồng staking, thực hiện staking và đăng ký nút                                |
| `cnstaking-owner` | Chủ sở hữu hợp đồng staking                                                                  |
| `người đi bầu`    | Địa chỉ cử tri cho cơ chế quản trị trên chuỗi                                                |
| `phần thưởng`     | Địa chỉ nhận phần thưởng. Không được sử dụng khi tính năng Ủy quyền công khai được bật       |
| `mev-reward`      | Người trúng thầu hợp đồng đấu giá MEV                                                        |

`nodekey` và `bls-nodekey` được lưu trữ dưới dạng mã hex thô, vì nút sẽ tải chúng trực tiếp. Các khóa còn lại được lưu trữ dưới dạng kho khóa đã được mã hóa tại đường dẫn `<datadir>/klay/operator-keys/`, mỗi kho khóa đi kèm với một mật khẩu ngẫu nhiên trong tệp `.pass` nằm ngay bên cạnh nó. Hãy sao lưu thư mục này và hạn chế quyền truy cập vào thư mục này.

:::warning

Nếu hàm `generate-keys` báo cáo rằng nó đã tạo một `nodekey` mới trên một nút đã từng chạy, thì ID của nút đó đã thay đổi. Hãy kiểm tra xem `--datadir` có trỏ đến thư mục dữ liệu của nút hay không.

:::

### tạo-nút-dấu <a id="sign-create-node"></a>

```sh
kcn valops sign-create-node --datadir /var/kcnd/data --chain-id 8217 \
  --manager 0x1111... --staking-contract 0x2222...
```

Việc đăng ký trong AddressBookV2 (`createNode`) yêu cầu một chữ ký để chứng minh quyền sở hữu ID nút. `sign-create-node` tạo nó bằng khóa nút.

| Cờ                   | Mô tả                                                                   |
| :------------------- | :---------------------------------------------------------------------- |
| `--chain-id`         | Mã chuỗi (Chain ID) của mạng (8217 cho Mainnet, 1001 cho Kairos)        |
| `--manager`          | Địa chỉ sẽ gửi lệnh `createNode`. Nó trở thành trình quản lý của nút đó |
| `--hợp đồng-đặt-cọc` | Địa chỉ của hợp đồng staking được gắn vào bằng chứng                    |
| `--node-id`          | Tùy chọn. ID nút dự kiến. Lệnh sẽ thất bại nếu không khớp với khóa ký   |

Chữ ký được in ra stdout. Lệnh `createNode` phải được gửi từ địa chỉ `--manager` sử dụng cùng hợp đồng staking, nếu không lệnh sẽ bị hủy.

## Các lệnh của Suspender <a id="suspender-commands"></a>

`suspend-validator` và `unsuspend-validator` dùng để tạm ngưng và khôi phục hoạt động của bộ xác thực. Chỉ tài khoản nào được giao vai trò “suspender” trong AddressBookV2 mới có thể thực thi các lệnh này. Các nhà điều hành trình xác thực không cần các lệnh này.
