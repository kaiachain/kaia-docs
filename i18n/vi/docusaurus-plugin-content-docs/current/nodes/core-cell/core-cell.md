# Core Cell

## Intended Audience  <a id="intended-audience"></a>

- Core Cell Operators
- If your interest is in making and running Blockchain Applications on Kaia, you don't need to maintain a Core Cell. You need to run an [Endpoint Node](../endpoint-node/endpoint-node.md) instead to make your application interact with Kaia network.

## Core Cell Overview <a id="core-cell-overview"></a>

Core Cell (CC) is an entity that is participating in the consensus process, and is in charge of executing transactions and generating blocks.
Một tế bào Kaia Core (CC) vận hành một nút đồng thuận (CN), tham gia vào quá trình tạo khối.

Một nút CN kết nối với các nút CN khác trong mạng để thực hiện quá trình đạt đồng thuận. Kể từ phiên bản Kaia v3.0, một CN cũng chấp nhận kết nối trực tiếp từ các Nút đầu cuối (EN): nó nhận các yêu cầu giao dịch từ các nút này và truyền các khối đến chúng. Theo mặc định, một CN sẽ dành riêng 3 khe kết nối cho các EN.

![Tổng quan về Core Cell](/img/nodes/cc_overview.png)

| Name | Description                                                                                                                                                             | Network Security                                                                                                                                                                                                     | Quantity                                                                                             |
| :--- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------- |
| CN   | - Một nút tạo ra một khối mới cùng với các nút CN khác. <br/>- Nó nhận các giao dịch từ các EN và truyền các khối đã tạo đến các EN đó. | - Nó kết nối với mọi CN khác có vai trò là ứng viên hoặc người xác thực, như đã được ghi lại trên chuỗi trong AddressBookV2. <br/>- Cổng P2P của nó chấp nhận các kết nối từ các EN. | 1 đơn vị. Để đảm bảo tính sẵn sàng cao, nên sử dụng một CN dự phòng. |

:::note

Trước phiên bản Kaia v3.0, một Core Cell cũng có hai hoặc nhiều Proxy Node (PN) nằm giữa CN và các EN. Vai trò PN đã bị loại bỏ. Xem [Nút proxy (PN)](../retired/proxy-node.md).

:::
