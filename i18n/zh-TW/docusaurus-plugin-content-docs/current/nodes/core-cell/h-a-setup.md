# 配置高可用性

配置 CN 以實現高可用性是有效運行核心單元的關鍵。推薦的高可用性方案取決於核心單元是部署在物理基礎設施還是雲基礎設施上。

## 主動-備用（建議用於裸機）<a id="active-standby-recommended-for-bare-metal"></a>

在此配置中，兩個 CN 節點採用主動-備用配置。正常運行時，活動節點參與區塊生成，而備用節點僅同步來自網絡的鏈數據。這種配置可確保在活動節點發生故障時，備用 CN 節點擁有鏈數據的新副本。

### 設置<a id="setup"></a>

1. 創建活動 CN 的`nodekey`備份。
2. 安裝備用 CN。除此以外，配置與活動 CN 相同：
   - 備用機應使用不同的 \`nodekey
   - 無需新增 `static-nodes.json` 項目。自 Kaia v3.0 起，CN 會根據其在通訊錄中的鏈上註冊資訊被接納進入 CN 網路，而非基於靜態對等節點清單。備用節點的 `nodekey` 尚未註冊，因此其他 CN 不會將其視為 CN 對等節點，而它會透過 EN 同步區塊。
   - 若需設定，請將您所營運的 EN 位址新增至 `$DATA_DIR/static-nodes.json`，以提供備用節點用於同步的固定對等節點。

### 故障切換<a id="failover"></a>

1. 停止備用 CN：\`sudo systemctl stop kcnd
2. 用發生故障的活動 CN 的 "節點密鑰 "替換備用 CN 的 "節點密鑰"。
3. 將活動 CN 的 IP 地址重新分配給備用 CN。
4. 啟動備用 CN 並驗證其是否與網絡同步：sudo systemctl start kcnd

## 機器圖像和快照（推薦用於雲計算）<a id="machine-image-snapshot-recommended-for-cloud"></a>

雲基礎設施允許運營商更快地替換故障節點，因此沒有必要運行第二個備用 CN。相反，只需確保新的 CN 可以快速配置，並提供鏈數據的最新副本即可。

不同雲環境的具體術語和程序可能有所不同。以下程序基於 AWS（特別是 EC2 和 EBS），但也可適用於其他雲平臺。

### 設置<a id="setup"></a>

1. 創建活動 CN 的`nodekey`備份。
2. 每次更新 CN 配置或軟件時，創建一個機器映像（例如 AMI/）。請勿將包含 `DATA_DIR` 的捲包含在此映像中 -- 這將單獨獲取。

### 故障切換<a id="failover"></a>

請使用您所操作的 EN 來取得鏈資料快照：

1. 連線至 EN 並停止 kend：`sudo systemctl stop kend`。為了確保資料的一致性，務必先停止 kend。
2. 使用 AWS 控制台，為包含 EN 的 `DATA_DIR` 的儲存卷建立快照。
3. 啟動 kend：`sudo systemctl start kend`

使用基本 CN 映像和 chaindata 映像創建新的 CN：

1. 使用 CN 映像（在上面的 "設置 "中創建）創建一個實例。
2. 掛載一個由 EN 的 `$DATA_DIR ` 快照所建立的磁碟區。
3. 刪除卷中除 `$DATA_DIR/klay/chaindata` 以外的所有文件。確認 `kcnd.conf` 中設置的 `DATA_DIR` 與包含鏈數據的目錄一致。如果目錄名稱不同，可能需要重新命名。
4. 將故障 CN 的 `nodekey` 複製到 `$DATA_DIR/klay/nodekey`。
5. 將故障 CN 的 IP 地址重新分配給替換 CN。
6. 啟動 kcnd啟動 kcnd
7. 驗證 CN 是否與網絡同步。
