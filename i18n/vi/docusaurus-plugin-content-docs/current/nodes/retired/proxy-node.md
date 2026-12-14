---
sidebar_label: Nút proxy (PN)
---

# Nút proxy (PN)

:::warning[Retired trong Kaia phiên bản 3.0]

Vai trò nút đại diện (PN) đã bị loại bỏ trong đợt hardfork Permissionless ([KIP-311](https://kips.kaia.io/KIPs/kip-311)). Kaia phiên bản 3.0.0 trở lên không có tệp nhị phân hoặc gói `kpn` hay `kspn`, và tùy chọn `--nodetype pn` sẽ gặp lỗi khi khởi động. Các nút đầu cuối hiện kết nối trực tiếp với các nút đồng thuận.

Trang này được duy trì dành cho các nhà khai thác vẫn đang vận hành một PN trên phiên bản trước v3.0. Không sử dụng nó để thiết lập một nút mới.

:::

## Nút proxy là gì <a id="what-a-proxy-node-was"></a>

Trước phiên bản Kaia v3.0, mạng này có ba loại nút: Nút đồng thuận (CN), Nút proxy (PN) và Nút đầu cuối (EN). Một tế bào lõi là một CN có hai hoặc nhiều PN.

- Một PN là giao diện kết nối giữa Core Cell với phần còn lại của mạng. Nó đã chuyển các yêu cầu giao dịch từ các EN sang CN của mình và truyền các khối mới xuống các EN.
- Một CN chỉ chấp nhận các kết nối từ các CN khác và từ các PN thuộc Core Cell của chính nó. Các PN đã ngăn CN kết nối với mạng Internet công cộng và giảm tải trực tiếp giữa các EN và CN.
- Các nút PN đã tìm thấy lẫn nhau và các nút EN thông qua nút khởi động EN, đồng thời có thể mở rộng quy mô khi số lượng nút EN tăng lên.

![Core Cell với các nút proxy](/img/nodes/cn_set.png)

| Tên | Mô tả                                                                                                                                                                                                                                                                                                           | An ninh mạng                                                                                                                                                                                                                                                                                                                                                                             | Số lượng                                                               |
| :-- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------- |
| PN  | - Một nút đã gửi các giao dịch nhận được từ Mạng các nút đầu cuối (Endpoint Node Network) đến CN. <br/>- Nó đã truyền các khối đã tạo sang Mạng các nút đầu cuối. <br/>- Hệ thống có thể mở rộng theo chiều ngang tùy thuộc vào số lượng EN. | - Thiết bị này đã được kết nối với CN trong Core Cell, và địa chỉ IP cùng các cổng của nó được mở ra công khai để chấp nhận các kết nối từ các nút Kaia khác trên Internet. <br/>- Nó có thể kết nối với các nút PN trong các Core Cell khác thông qua nút khởi động PN. <br/>- Nó có thể kết nối với các EN thông qua nút khởi động EN. | Ít nhất 1 PN. Nên có 2 hoặc nhiều hơn. |

## Điều gì đã thay thế nó <a id="what-replaced-it"></a>

| Trước phiên bản 3.0                    | Từ phiên bản 3.0                                                                                                                                                                                                        |
| :----------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| EN → PN → CN                                           | Dịch trực tiếp từ tiếng Anh sang tiếng Trung. Theo mặc định, một CN sẽ dành riêng 3 khe kết nối cho các EN và một EN sẽ dành riêng 2 khe cho các CN (`--reserved-cross-type-slots`). |
| Một tế bào lõi bao gồm một CN và hai hoặc nhiều PN     | Một tế bào lõi chính là CN của nó. Xem [Core Cell](../core-cell/core-cell.md).                                                                                                                          |
| Các nút khởi động riêng biệt cho CN, EN và PN          | Mỗi loại nút có một danh sách nút khởi động                                                                                                                                                                                             |
| Các tệp nhị phân và gói phần mềm `kpn`, `kpnd`, `kspn` | Đã xóa. Sử dụng `kcn` và `ken`.                                                                                                                                                                         |
| `homi --pn-num`, `--spn-num`, `--pn-nodekey-dir`       | Đã xóa                                                                                                                                                                                                                                  |

Một nút phiên bản v3.0 vẫn chấp nhận kết nối từ các nút PN chạy phiên bản cũ hơn và coi chúng như các nút EN. Tính tương thích này có thể bị loại bỏ mà không cần thông báo trước.

## Nếu bạn vẫn đang vận hành một PN <a id="if-you-still-run-a-pn"></a>

Các nút (PN) chạy trên phiên bản v2.2.2 không thể tham gia hardfork Permissionless. Trước khối hardfork của mạng của bạn:

1. Hãy nâng cấp các CN và EN của bạn lên phiên bản có chứa hardfork dành cho mạng của bạn. Xem [bản ghi chú phát hành Kaia](https://github.com/kaiachain/kaia/releases).
2. Kết nối các EN với các CN một cách trực tiếp. Nếu các EN của bạn liệt kê các PN trong tệp `static-nodes.json`, hãy thay thế các mục đó.
3. Hãy ngừng gửi các thông báo cá nhân (PN) của bạn.

| Mạng       | Khối hardfork không cần sự cho phép                            | Phát hành                                                                                       |
| :--------- | :------------------------------------------------------------- | :---------------------------------------------------------------------------------------------- |
| Kairos     | 233366400 (ngày 18 tháng 11 năm 2026)       | [v3.0.0](https://github.com/kaiachain/kaia/releases/tag/v3.0.0) |
| Mạng chính | 237081600 (dự kiến ngày 7 tháng 1 năm 2027) | [v3.0.1](https://github.com/kaiachain/kaia/releases/tag/v3.0.1) |

## Cấu trúc mạng với mạng con PN <a id="network-layout-with-a-pn-subnet"></a>

Trước phiên bản 3.0, bố cục Core Cell được khuyến nghị bao gồm một mạng con CN, một mạng con PN và một mạng con quản lý. Mạng con PN chứa các máy chủ PN kết nối với các mạng EN bên ngoài.

Một mạng con PN đã được kết nối với các nút sau:

- CN trong các tế bào lõi
- Một số PN của các tế bào lõi khác
- Máy chủ quản lý tế bào cốt lõi (Quản lý, Giám sát)
- Các nút EN

![Mạng con CN](/img/nodes/cn_subnet.png)

![Mạng con PN](/img/nodes/pn_subnet.png)

| Mạng con gốc     | Mạng con đích                           | Ingress                                                                        | Lối ra |
| :--------------- | :-------------------------------------- | :----------------------------------------------------------------------------- | :----- |
| Mạng con CN      | Mạng con PN                             | P2P: 32323 (32324 đối với hệ thống đa kênh) | Tất cả |
| Mạng con PN      | Mạng con CN                             | P2P: 32323 (32324 đối với hệ thống đa kênh) | Tất cả |
| Mạng con PN      | Mạng con quản lý                        | SSH: 22, Giám sát: 61001                       | Tất cả |
| Mạng con PN      | Công khai (Internet) | P2P: 32323                                                     | Tất cả |
| Mạng con quản lý | Mạng con PN                             | Tất cả                                                                         | Tất cả |

![Mạng con quản lý](/img/nodes/admin_subnet.png)

![Core Cell với một mạng con duy nhất](/img/nodes/cc_single_subnet.png)

![Kiến trúc phân tầng với các mạng CN, PN và EN](/img/learn/klaytn_network_node.png)

Để xem sơ đồ hiện tại, hãy truy cập [Cấu hình mạng](../core-cell/network-configuration.md).

## Hướng dẫn cài đặt phiên bản cũ (phiên bản 2.2.2 trở về trước) <a id="legacy-installation-guide"></a>

Phần còn lại của trang này là hướng dẫn cài đặt PN theo phiên bản trước v3.0. Các bản phát hành hiện tại không bao gồm `kpn`; các gói này có trên [trang thông tin bản phát hành](https://github.com/kaiachain/kaia/releases) của phiên bản v2.2.2 và các phiên bản trước đó.

Các kích thước txpool được khuyến nghị cho một PN là:

```text
TXPOOL_EXEC_SLOTS_ALL=8192
TXPOOL_NONEXEC_SLOTS_ALL=8192
TXPOOL_EXEC_SLOTS_ACCOUNT=8192
TXPOOL_NONEXEC_SLOTS_ACCOUNT=8192
```

Một URI nút PN đã được tạo bằng `kgen` theo cách tương tự như đối với một CN (xem [Trước khi cài đặt](../core-cell/install/before-you-install.md)):

```text
Công ty: Kakao
PN URI: kni://
4f2f47f3bf35a2c576d3345e6e9c49b147d510c05832d2458709f63c3c90c76ead205975d944ed65e77dd4c6f63ebe1ef21d60da95952bc1e200e7487f4d9e1b@123.456.789.012:32323?discport=0
```

## Installation <a id="installation"></a>

### Linux Archive Distribution <a id="linux-archive-distribution"></a>

The archive file consists of the executable binary and the configuration file structured as follows.

**Note**: Do NOT alter the file structure or file name. If you change it, the node may not function correctly.

```text
- bin
  |- kpn
  |- kpnd
- conf
  |- kpnd.conf
```

| File Name                      | File Description                 |
| :----------------------------- | :------------------------------- |
| bin/kpn                        | PN executable file               |
| bin/kpnd                       | PN start/termination script file |
| conf/kpnd.conf | PN configuration file            |

The installation is the uncompression of the downloaded package where you want to install the package.

```bash
$ tar zxf kpn-vX.X.X-linux-amd64.tar.gz
```

Or,

```bash
$ tar zxf kpn-baobab-vX.X.X-linux-amd64.tar.gz
```

**Note**: it is recommended that the uncompressed directory `kpn-linux-amd64/bin` path should be added to the environment variable `$PATH` to run the `kpn` and `kpnd` globally. As an example,

```bash
$ export PATH=$PATH:~/downloaded/path/kpn-linux-amd64/bin
```

The other sections assume that the path is added to the variable.

### RPM Distribution \(RHEL/CentOS/Fedora\) <a id="rpm-rhel-centos-fedora"></a>

You can install the downloaded RPM file with the following `yum` command.

```bash
$ yum install kpnd-vX.X.X.el7.x86_64.rpm
```

Or,

```bash
$ yum install kpnd-baobab-vX.X.X.el7.x86_64.rpm
```

### Install from Kaia Yum Repo <a id="install-from-kaia-yum-repo"></a>

Alternatively, you can install `kpnd` from the Kaia Yum repo, run:

```bash
$ sudo curl -o /etc/yum.repos.d/kaia.repo https://packages.kaia.io/config/rhel/7/kaia.repo && sudo yum install kpnd
```

hoặc

```bash
$ sudo curl -o /etc/yum.repos.d/kaia.repo https://packages.kaia.io/config/rhel/9-stream/kaia.repo && sudo yum cài đặt kpnd
```

### Installed Location <a id="installed-location"></a>

The installed files are located as follows.

| File Name                 | Location                                 |
| :------------------------ | :--------------------------------------- |
| kpn                       | /usr/bin/kpn                             |
| kpnd.conf | /etc/kpnd/conf/kpnd.conf |

## Configuration <a id="configuration"></a>

The PN configuration is to create a data directory and set up several values in the configuration file `kpnd.conf`.

1. Create a PN Data Directory
2. Install node key
3. Install `static-node.json`
4. Configure the PN with `kpnd.conf`.

### PN Data Directory Creation <a id="pn-data-directory-creation"></a>

Considering the fact that the size of Kaia blockchain data is always increased, it is recommended to use a big enough storage. You may need to create the directory on your desired path.

```bash
$ mkdir -p /var/kpnd/data
```

### Install Node Key <a id="install-node-key"></a>

In order to operate a PN, a `nodekey` is required. The KPN binary will create a new one for you if you do not have it. If you have one, you need to put your `nodekey` into the PN data directory. Cách tạo `nodekey` được hướng dẫn trong phần “[Trước khi cài đặt](../core-cell/install/before-you-install.md)”. The following command line copies the `nodekey` into the PN data directory.

```bash
$ cp nodekey /var/kpnd/data
```

### Install `static-nodes.json` <a id="install-static-nodes-json"></a>

The `static-nodes.json` should be created from the PN operator. It contains the addresses that your PN is connected to. It is recommended to add the addresses including your CN and a PN from another Core Cell. Please contact to the Kaia official email for more details \(`bootstrap@klaytn.com` for Mainnet or `baobab@klaytn.com` for Kairos\).

**static-nodes.json**

```text
[
  "kni://4f2f47f3bf35a2c576d3345e6e9c49b147d510c05832d2458709f63c3c90c76ead205975d944ed65e77dd4c6f63ebe1ef21d60da95952bc1e200e7487f4d9e1b@10.11.2.101:32323?discport=0&ntype=cn",
  "kni://8dee912aeda2ccfaa4fe421f015d4d75c2e3fd4aab75fa399b42767caad33531e57f3356b4a4af374593e33ec4320e1325aa2390a7be2489fa6b5724894680eb@10.11.2.102:32323?discport=0&ntype=pn"
]
```

URI nút của PN nằm trong phần “[Trước khi cài đặt](../core-cell/install/before-you-install.md)”. \(Note: This IP address is different from CN public IP.\) The following command line copies the `static-nodes.json` file into the PN data directory.

```bash
$ cp static-nodes.json /var/kpnd/data
```

### Update the Configuration File <a id="update-the-configuration-file"></a>

Configuration File Location:

- For the archive distribution, the config directory location defaults to `$INSTALL_PATH/kpn-linux-amd64/conf/`.
- For the package distribution, the config directory defaults to `/etc/kpnd/conf/`.

#### Add Data Directory  <a id="add-data-directory"></a>

Bạn nên cập nhật biến môi trường thư mục dữ liệu `$DATA_DIR` trong tệp cấu hình `kpnd.conf`.

```text
...
DATA_DIR=/var/kpnd/data
...
```

### (Optional) Download Chaindata Snapshot

Việc đồng bộ hóa từ khối genesis mất nhiều thời gian. Bạn có thể sử dụng [Chaindata Snapshot](../../misc/operation/chaindata-snapshot.md) để bỏ qua quá trình [Đồng bộ hóa toàn bộ](../../learn/storage/block-sync.md#full-sync).

## Startup the PN <a id="startup-the-pn"></a>

### PN Start/Stop  <a id="pn-start-stop"></a>

You can start/stop the Kaia service with the following `systemctl` command.

**Note**: This requires root privileges.

**start**

```bash
$ systemctl start kpnd.service

```

**stop**

```bash
$ systemctl stop kpnd.service

```

**status**

```bash
$ systemctl status kpnd.service

```

### Troubleshooting <a id="troubleshooting"></a>

If you meet the following error,

```bash
Failed to start kpnd.service: Unit not found.
```

reload the systemd manager configuration with the following command.

```bash
$ systemctl daemon-reload
```

## Testing the Core Cell <a id="testing-the-core-cell"></a>

It is time to check that Core Cell is successfully installed and it is working as expected after installation.

### Process Status <a id="process-status"></a>

It is possible to check the status of PN's process using the status commands `systemctl` and `kpnd`.

#### systemctl <a id="systemctl"></a>

`systemctl` is installed along with the RPM and the status of PN can be checked as follows.

```bash
$ systemctl status kpnd.service
● kpnd.service - (null)
   Loaded: loaded (/etc/rc.d/init.d/kpnd; bad; vendor preset: disabled)
   Active: active (running) since Wed 2019-01-09 11:42:39 UTC; 1 months 4 days ago
     Docs: man:systemd-sysv-generator(8)
  Process: 29636 ExecStart=/etc/rc.d/init.d/kpnd start (code=exited, status=0/SUCCESS)
 Main PID: 29641 (kpn)
   CGroup: /system.slice/kpnd.service
           └─29641 /usr/local/bin/kpn --networkid 1000 --datadir /kpnd_home --port 32323 --srvtype fasthttp --metrics --prometheus --verbosity 3 --txpool.global...

Jan 09 11:42:39 ip-10-11-2-101.ap-northeast-2.compute.internal systemd[1]: Starting (null)...
Jan 09 11:42:39 ip-10-11-2-101.ap-northeast-2.compute.internal kpnd[29636]: Starting kpnd: [  OK  ]
Jan 09 11:42:39 ip-10-11-2-101.ap-northeast-2.compute.internal systemd[1]: Started (null).
```

You can check the current status such as `Active: active (running)` in the above example.

#### kpnd <a id="kcnd-kpnd"></a>

`kpnd` is installed along with the package and the status of PN can be checked as follows.

```bash
$ kpnd status
kpnd is running
```

### Logs <a id="logs"></a>

The log is stored in `kpnd.out` file located in the path defined in the `LOG_DIR` field of the `kpnd.conf` file. When the node works properly, you can see that each block is created per second as follows.

Example:

```bash
$ tail kpnd.out
INFO[02/13,07:02:24 Z] [35] Commit new mining work                    number=11572924 txs=0 elapsed=488.336µs
INFO[02/13,07:02:25 Z] [5] Imported new chain segment                blocks=1 txs=0 mgas=0.000     elapsed=1.800ms   mgasps=0.000       number=11572924 hash=f46d09…ffb2dc cache=1.59mB
INFO[02/13,07:02:25 Z] [35] Commit new mining work                    number=11572925 txs=0 elapsed=460.485µs
INFO[02/13,07:02:25 Z] [35] 🔗 block reached canonical chain           number=11572919 hash=01e889…524f02
INFO[02/13,07:02:26 Z] [14] Committed                                 address=0x1d4E05BB72677cB8fa576149c945b57d13F855e4 hash=1fabd3…af66fe number=11572925
INFO[02/13,07:02:26 Z] [5] Imported new chain segment                blocks=1 txs=0 mgas=0.000     elapsed=1.777ms   mgasps=0.000       number=11572925 hash=1fabd3…af66fe cache=1.59mB
INFO[02/13,07:02:26 Z] [35] Commit new mining work                    number=11572926 txs=0 elapsed=458.665µs
INFO[02/13,07:02:27 Z] [14] Committed                                 address=0x1d4E05BB72677cB8fa576149c945b57d13F855e4 hash=60b9aa…94f648 number=11572926
INFO[02/13,07:02:27 Z] [5] Imported new chain segment                blocks=1 txs=0 mgas=0.000     elapsed=1.783ms   mgasps=0.000       number=11572926 hash=60b9aa…94f648 cache=1.59mB
INFO[02/13,07:02:27 Z] [35] Commit new mining work                    number=11572927 txs=0 elapsed=483.436µs
```

### kpn console <a id="kcn-console-kpn-console"></a>

Kaia provides a CLI client: `kpn console`. However, a PN may disable the RPC interface for the client due to the security reason. Another way of using the client is to connect to the process via IPC (inter-process communication).

The IPC file `klay.ipc` is located in the `DATA_DIR` path on a PN.

Please execute the following command and check out the result.

```bash
 $ kpn attach --datadir /var/kpnd/data
 Welcome to the Kaia JavaScript console!

 instance: Kaia/vX.X.X/XXXX-XXXX/goX.X.X
 coinbase: 0x67f68fdd9740fd7a1ac366294f05a3fd8df0ed40
 at block: 11573551 (Wed, 13 Feb 2019 07:12:52 UTC)
  datadir: /var/kpnd/data
  modules: admin:1.0 debug:1.0 istanbul:1.0 klay:1.0 miner:1.0 net:1.0 personal:1.0 rpc:1.0 txpool:1.0
  >
```

You can check the usable commands on [API Document](../../../references/json-rpc/klay/account-created)

The useful APIs to check the status of a PN:

- `kaia.blockNumber` (to get the latest block number)
- `net.peerCount` (to get the number of the connected Kaia nodes currently)

#### kaia.blockNumber  <a id="kaia-blocknumber"></a>

You can get the latest block number to see if blocks are created (for CNs) or propagated (for CNs and PNs) properly based on your node type.

```javascript
> kaia.blockNumber
11573819
```

#### net.peerCount  <a id="net-peercount"></a>

```javascript
> net.peerCount
14
```

The above command line returns a different value based on the node type.

- CN: the number of connected CNs + the number of connected PNs.
- PN: the number of connected CNs + the number of connected PNs + the number of connected ENs.