# Network Configuration

A Core Cell can be made up of:

- multiple subnets (recommended)
- a single subnet

## A Core Cell with Multiple Subnets <a id="a-core-cell-with-multiple-subnets"></a>

Nên đặt các máy chủ CN và các máy chủ dùng để quản lý chúng vào các mạng con riêng biệt. This design of the subnet has more advantages on the security.

Mạng con hai lớp bao gồm các thành phần sau:

- CN Subnet
- Management (Mgmt) Subnet

:::note

Trước phiên bản Kaia v3.0, một Core Cell cũng có một mạng con PN nằm giữa mạng con CN và Internet. Vai trò Nút đại diện (Proxy Node) đã bị loại bỏ, và các EN hiện kết nối trực tiếp với các CN. Để xem bố cục cũ, hãy truy cập [Proxy Node (PN)](../retired/proxy-node.md#network-layout-with-a-pn-subnet).

:::

### CN Subnet <a id="cn-subnet"></a>

A CN Subnet consists of CN servers in Core Cells. The working CN in a Core Cell is only one, but spare one should be prepared for high availability.

Một CN kết nối với các nút sau đây:

- Mỗi CN khác đóng vai trò là ứng viên hoặc người xác thực. Các CN tìm thấy nhau thông qua các nút khởi động (bootnodes) và chấp nhận lẫn nhau dựa trên trạng thái trình xác thực trên chuỗi trong AddressBookV2, chứ không dựa trên danh sách IP cố định.
- Các EN, kết nối trực tiếp với CN để gửi giao dịch và nhận các khối. Theo mặc định, một CN sẽ dành riêng 3 khe kết nối cho các EN.
- Core Cell Management Servers (Mgmt, Monitoring)

Vì lý do này, các cổng P2P của CN, 32323 và 32324, phải có thể truy cập được từ Internet qua cả hai giao thức TCP và UDP. 32323 là cổng P2P mặc định của Kaia. 32324 là kênh thứ hai: chế độ đa kênh được bật theo mặc định (`MULTICHANNEL=1` trong `kcnd.conf`) và sử dụng `PORT + 1`. Hơn nữa, cần phải mở các cổng khác cho mạng con quản lý (Mgmt Subnet), chẳng hạn như cổng SSH (22) và cổng giám sát (61001).

![Mạng con CN](/img/nodes/cc_cn_subnet.png)

| Origin Subnet | Target Subnet                        | Ingress                                                         | Egress |
| :------------ | :----------------------------------- | :-------------------------------------------------------------- | :----- |
| CN Subnet     | Mgmt Subnet                          | SSH: 22, Monitoring: 61001      | All    |
| CN Subnet     | Public (Internet) | P2P (TCP, UDP): 32323, 32324 | All    |

### Mgmt Subnet <a id="mgmt-subnet"></a>

A Mgmt Subnet is a gateway subnet for the operator to enter into the Core Cell nodes through ssh. A VPN server may be necessary to make the connection together with a monitoring server and a management server installed with a tool to manage the Core Cell nodes.

![Mạng con quản lý](/img/nodes/cc_mgmt_subnet.png)

| Origin Subnet | Target Subnet                        | Ingress                                                                                               | Egress |
| :------------ | :----------------------------------- | :---------------------------------------------------------------------------------------------------- | :----- |
| Mgmt Subnet   | CN Subnet                            | All                                                                                                   | All    |
| Mgmt Subnet   | Public (Internet) | VPN (tcp): 443, VPN (udp): 1194 | All    |

## A Core Cell with a Single Subnet <a id="a-core-cell-with-a-single-subnet"></a>

A single subnet of a Core Cell is built for the development/test purpose or under the difficult circumstances to create multiple subnets.

All nodes are setup under a single CC subnet. Việc cấu hình tường lửa cũng là điều cần thiết để CN có thể kết nối với các CN khác và chấp nhận các EN thông qua các cổng P2P (32323 và 32324) trên các giao thức TCP và UDP. Additionally, an optional VPN and monitoring servers are required to be managed remotely.

![CC với một mạng con duy nhất](/img/nodes/cc_one_subnet.png)
