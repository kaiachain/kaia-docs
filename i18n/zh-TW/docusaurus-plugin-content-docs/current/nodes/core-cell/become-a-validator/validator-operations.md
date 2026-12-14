# 使用 kcn valops 進行驗證器操作

自 Kaia v3.0 起，`kcn` 二進位檔已包含 `kcn valops` 子指令。它們會將您節點的 [驗證者生命週期](./validator-lifecycle.md) 交易傳送至 AddressBookV2 合約，並協助您準備註冊所需的金鑰。

```
kcn valops <command> [flags]
```

:::note

生命週期指令會使用節點金鑰進行簽署，因為 AddressBookV2 僅接受來自該節點 ID 本身的指令。節點金鑰地址負責支付 Gas 費，因此請在該地址上保留少量 KAIA 餘額。

:::

## 生命週期指令<a id="lifecycle-commands"></a>

| 指令                  | 過渡                                 | 何時使用                               |
| :------------------ | :--------------------------------- | :--------------------------------- |
| `ready-candidate`   | 已註冊 → CandReady                    | 您已完成註冊並進行質押，並希望在下一個時代開始進行 VRank 測試 |
| `未準備好的候選人`          | CandReady → 已註冊                    | 請在測驗開始前取消                          |
| `ready-validator`   | ValInactive → ValReady             | 在下一 epoch 中爭取躋身前 50 名              |
| `unready-validator` | ValReady → ValInactive             | 取消就緒訊號                             |
| `暫停`                | ValActive → ValPaused              | 維護前                                |
| `履歷`                | ValPaused → ValActive              | 維護完成後                              |
| `exit`              | ValActive 或 ValPaused → ValExiting | 保持驗證器設定不變                          |
| `offboard`          | ValInactive → 已註冊                  | 在節點退出後將其從系統中移除                     |

在 CN 主機上執行以下指令：

```sh
# Package (rpm) installation: uses /var/kcnd/data
kcn valops ready-candidate

# Archive (tar) installation: pass DATA_DIR from conf/kcnd.conf
kcn valops ready-candidate --datadir /data/kcnd
```

### 國旗<a id="flags"></a>

| 旗幟              | 預設                   | 說明                                                                           |
| :-------------- | :------------------- | :--------------------------------------------------------------------------- |
| `--datadir`     | `/var/kcnd/data`     | 節點資料目錄。若 `<datadir>/nodekey` 存在，則從該處讀取節點金鑰；否則則從 `<datadir>/klay/nodekey` 讀取。 |
| `--endpoint`    | `<datadir>/klay.ipc` | 要透過哪種 RPC 端點傳送（HTTP、WS 或 IPC）                                                |
| `--private-key` |                      | 十六進位編碼的私鑰，用以取代節點金鑰檔案                                                         |
| `--timeout`     | `2m`                 | 需要等待多久才能收到交易收據？                                                              |

請優先使用節點金鑰檔案。透過 `--private-key` 傳入的金鑰會保留在 shell 歷史紀錄中，並在指令執行期間顯示於程序清單中。

### 此指令的功能<a id="what-the-command-does"></a>

1. 它會輸出即將傳送的內容：方法、端點、鏈 ID、發送者及節點 ID。
2. 它會透過 `eth_call` 檢查該筆交易，並確認發送者能否支付 Gas 費。若任一項檢查未通過，則不會傳送任何資料。
3. 它會發送交易並等待收據。
4. 它會從 AddressBookV2 讀取節點的狀態，並將其輸出。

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

### 值得關注的事項<a id="things-to-watch"></a>

- **接近時代區塊。** 當距離下一個時代區塊剩餘時間少於 5 分鐘時，`ready-candidate` 和 `ready-validator` 會發出警告。如果該筆交易被包含在該區塊之後的區塊中，則該變更將在一個紀元後生效。
- **閒置超時。** 當節點的閒置超時時間早於其將轉為活躍狀態的紀元區塊時，`ready-validator` 會發出警告。該節點隨後將轉為「已註冊」狀態，並必須再次經過 `ready-candidate` 階段。
- **待處理交易。** 自 v3.0.1 起，若發送者在端點節點上已有待處理交易，該指令將拒絕發送。在重新嘗試之前，請先確認先前交易的收據。
- **沒有對等節點。** 從 v3.0.1 版本開始，當端點節點沒有對等節點時，該指令會發出警告。使用 `--endpoint` 透過已連線的節點傳送資料。
- **未收到回執。** 若在 `--timeout` 內未收到回執，則結果不明。在再次發送之前，請先檢查交易哈希值。
- **槽位限制。** 當已有過多驗證者處於暫停或退出狀態時，系統可能會拒絕 `pause` 和 `exit` 指令。請參閱 [驗證器生命週期](./validator-lifecycle.md#maintenance)。

## 準備金鑰<a id="preparing-keys"></a>

這兩個指令可在離線狀態下執行。他們並未發送交易。

### 產生金鑰<a id="generate-keys"></a>

```sh
kcn valops generate-keys --datadir /var/kcnd/data
```

`generate-keys` 會在 `<datadir>/klay` 下建立用於入門流程的金鑰集。它絕不會覆寫任何檔案。對於已經執行過的節點，其現有的金鑰將被重複使用，僅會建立缺失的檔案。

| 關鍵                | 職務                         |
| :---------------- | :------------------------- |
| `nodekey`         | 節點標識（P2P）與節點 ID。簽署生命週期交易   |
| `bls-nodekey`     | 共識 BLS 關鍵。其公鑰及持有證明已登記於該節點  |
| `經理`              | 部署質押合約、進行質押，並註冊節點          |
| `cnstaking-owner` | 質押合約的所有者                   |
| `選民`              | 鏈上治理的選民地址                  |
| `獎勵`              | 獎勵地址。當「公開委派」功能啟用時，此選項不會被使用 |
| `mev-reward`      | MEV 拍賣合約的獎勵獲獎者             |

`nodekey` 和 `bls-nodekey` 以原始十六進位數格式儲存，因為節點會直接載入這些資料。其餘的金鑰均以加密金鑰庫的形式儲存於 `<datadir>/klay/operator-keys/` 目錄下，每個金鑰旁皆有一個名為 `.pass` 的檔案，其中包含一個隨機生成的密碼。請備份此目錄，並限制對其的存取權限。

:::warning

如果 `generate-keys` 回報已在曾執行過的節點上建立了一個新的 `nodekey`，則表示該節點的 ID 已變更。請確認 `--datadir` 是否指向節點的資料目錄。

:::

### sign-create-node<a id="sign-create-node"></a>

```sh
kcn valops sign-create-node --datadir /var/kcnd/data --chain-id 8217 \
  --manager 0x1111... --staking-contract 0x2222...
```

在 AddressBookV2 中進行註冊（`createNode`）時，必須提供一份簽名，以證明對該節點 ID 的所有權。 `sign-create-node` 會使用該節點金鑰來建立它。

| 旗幟                   | 說明                               |
| :------------------- | :------------------------------- |
| `--chain-id`         | 該網路的鏈 ID（主網為 8217，Kairos 為 1001） |
| `--manager`          | 將傳送 `createNode` 的地址。它便成為該節點的管理者 |
| `--staking-contract` | 證明中綁定的質押合約地址                     |
| `--node-id`          | 可選。預期的節點 ID。若該指令與簽名金鑰不符，則會失敗     |

簽名已輸出至標準輸出（stdout）。 `createNode` 必須由使用相同質押合約的 `--manager` 地址發送，否則該操作將回滾。

## 吊帶指令<a id="suspender-commands"></a>

`suspend-validator` 和 `unsuspend-validator` 分別用於暫停和恢復驗證器的運作。只有在 AddressBookV2 中擁有「suspender」角色的帳戶才能執行這些操作。驗證者營運商無需使用這些指令。
