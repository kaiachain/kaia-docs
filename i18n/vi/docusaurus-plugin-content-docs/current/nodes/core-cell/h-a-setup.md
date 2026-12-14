# Configure High Availability

Configuring the CN for high availability is critical for effectively operating a Core Cell. The recommended high availability scheme depends on whether the Core Cell is deployed on physical or cloud infrastructure.

## Active-Standby \(recommended for bare-metal\) <a id="active-standby-recommended-for-bare-metal"></a>

In this configuration, two CN nodes are installed in active-standby configuration. During normal operation the active node participates in block generation, while the standby only synchronizes chaindata from the network. This configuration ensures that the standby CN node has a fresh copy of the chaindata in the event of a failure in the active node.

### Setup <a id="setup"></a>

1. Create a backup of the active CN's `nodekey`.
2. Install a standby CN. The configuration is the same as the active CN except:
   - The standby should use a different `nodekey`
   - Không cần có mục `static-nodes.json`. Từ phiên bản Kaia v3.0, một CN được chấp nhận vào mạng CN dựa trên việc đăng ký trên chuỗi của nó trong sổ địa chỉ, chứ không phải dựa trên danh sách các nút tĩnh. `nodekey` của nút dự phòng chưa được đăng ký, do đó các nút CN khác không chấp nhận nó như một nút CN ngang hàng và nó đồng bộ hóa các khối thông qua các nút EN.
   - Nếu muốn, bạn có thể thêm địa chỉ của các nút EN mà bạn đang vận hành vào `$DATA_DIR/static-nodes.json` để cung cấp các đối tác cố định dự phòng dùng để đồng bộ hóa.

### Failover <a id="failover"></a>

1. Stop the standby CN: `sudo systemctl stop kcnd`
2. Replace the `nodekey` of the standby with the `nodekey` of the failed active CN.
3. Reassign the IP address of the active CN to the standby CN.
4. Start the standby CN and verify that it is in sync with the network: `sudo systemctl start kcnd`

## Machine Image & Snapshot \(recommended for cloud\) <a id="machine-image-snapshot-recommended-for-cloud"></a>

Cloud infrastructure allows operators to replace failed nodes much more quickly, so it is not necessary to operate a second standby CN. Instead, it is sufficient to ensure that a new CN can be quickly provisioned and provided with a updated copy of the chaindata.

The exact terminology and procedure may vary across different cloud environments. The procedure below is based on AWS \(specifically EC2 and EBS\), but can be adapted for other cloud platforms.

### Setup <a id="setup"></a>

1. Create a backup of the active CN's `nodekey`.
2. Each time the CN configuration or software is updated, create a machine image \(e.g. AMI\). Do not include the volume containing `DATA_DIR` in this image -- this will be obtained separately.

### Failover <a id="failover"></a>

Sử dụng một EN mà bạn đang vận hành để lấy bản chụp nhanh dữ liệu chuỗi:

1. Kết nối với EN và dừng kend: `sudo systemctl stop kend`. Điều quan trọng là phải dừng Kend trước tiên, để đảm bảo tính nhất quán của dữ liệu.
2. Sử dụng AWS Console, hãy tạo một bản sao lưu (snapshot) của khối lưu trữ (volume) chứa thư mục `DATA_DIR` của EN.
3. Khởi động kend: `sudo systemctl start kend`

Create a new CN using the base CN image and the chaindata image:

1. Create an instance using the CN image \(created in "Setup" above\).
2. Gắn một khối lượng được tạo từ bản chụp nhanh của `$DATA_DIR ` trên EN.
3. Remove all files from the volume except `$DATA_DIR/klay/chaindata`. Confirm that the `DATA_DIR` set in `kcnd.conf` matches the directory containing the chaindata. It may be necessary to rename the directory if the name is different.
4. Copy the `nodekey` of the failed CN to `$DATA_DIR/klay/nodekey`.
5. Reassign the IP address of the failed CN to the replacement.
6. Start kcnd: `sudo systemctl start kcnd`
7. Verify the CN is in sync with the network.
