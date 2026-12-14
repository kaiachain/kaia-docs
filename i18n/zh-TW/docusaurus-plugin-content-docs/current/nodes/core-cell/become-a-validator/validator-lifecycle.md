# 驗證器的生命週期

自「Permissionless」硬分叉（Kaia v3.0）起，驗證者將透過鏈上狀態轉換來加入、暫停、恢復及退出網路。 Kaia 團隊不再手動新增或移除驗證者。相關規則定義於 [KIP-286](https://kips.kaia.io/KIPs/kip-286) 中，而各節點的狀態則記錄於 AddressBookV2 系統合約中 ([KIP-290](https://kips.kaia.io/KIPs/kip-290))。

| 網路     | 無許可硬分叉區塊                           | 發布                                                              |
| :----- | :--------------------------------- | :-------------------------------------------------------------- |
| Kairos | `#233,366,400`（2026年11月18日）        | [v3.0.0](https://github.com/kaiachain/kaia/releases/tag/v3.0.0) |
| 主網     | `#237,081,600`（預估於 2027 年 1 月 7 日） | [v3.0.1](https://github.com/kaiachain/kaia/releases/tag/v3.0.1) |

本頁說明各項狀態及相關規則。若要從您的節點發送交易，請參閱 [使用 kcn valops 進行驗證器操作](./validator-operations.md)。

## 各州<a id="states"></a>

一個節點會處於九種狀態之一。

| 群組  | 州           | 意思                                          |
| :-- | :---------- | :------------------------------------------ |
| 註冊  | 未知          | 尚未註冊。                                       |
| 註冊  | 已註冊         | 已註冊於 AddressBookV2。目前還不是候選人。                |
| 候選人 | CandReady   | 已發出訊號，表示已準備好在下一 epoch 進行 VRank 測試。          |
| 候選人 | CandTesting | 在 VRank 測試中，以證明其基礎設施的可靠性。                   |
| 驗證器 | ValActive   | 按持股比例排名進入前 50 名。參與共識機制並獲得獎勵。                |
| 驗證器 | ValReady    | 已表示準備好轉型為 ValActive。期待躋身前50名。               |
| 驗證器 | ValInactive | 不參與共識形成。必須在閒置超時前發出就緒訊號，否則必須退出。              |
| 驗證器 | ValPaused   | 處於維護或恢復狀態。無論是經由驗證者要求，還是因輕微違反 VRank 規定而被迫執行。 |
| 驗證器 | ValExiting  | 離開活躍集。將於下一個週期轉為 ValInactive 狀態。             |

只有 ValActive 驗證者才會參與共識並獲得獎勵。

## 節點如何在不同狀態之間轉換<a id="how-a-node-moves-between-states"></a>

過渡通常會以以下兩種方式之一發生：

- **您的交易。** 節點營運商會發送一筆交易，例如透過 [`kcn valops`](./validator-operations.md)。此設定將從下一個區塊起生效。
- **自動進行。** 網路會在一個時代的首個區塊，或在發生規則違規或達到超時時，於任何區塊執行此轉換。

一個時代包含 86,400 個區塊，若以每秒一個區塊計算，約等於一天。

### 加入<a id="joining"></a>

1. 在 AddressBookV2 中將該節點**註冊**（從「未知」變更為「已註冊」）。
2. 身為候選人的**信號準備狀態**（已註冊 → CandReady）。該節點至少需要持有最低質押金額。 CandReady 中同時最多只能有 3 個節點，且候選節點與驗證節點的總數不得超過 100 個。
3. 在下一個 epoch，該節點將**開始進行 VRank 測試**（CandReady → CandTesting）。若其持股比例在該時點低於最低門檻，則會恢復為「登記持有人」狀態。
4. 測試將在以下時間點進行評估：
   - 通過審核且按持倉量排名進入前 50 名：該節點將成為 **ValActive**。
   - 通過但未進入前 50 名：該節點將變為 **ValInactive**。
   - 失敗：該節點恢復為 **已註冊** 狀態。

### 保持在有效集內<a id="staying-in-the-active-set"></a>

在每個時段，ValActive、ValReady 和 ValPaused 驗證者，以及通過測試的候選者，將透過質押競爭 50 個名額。

- 排名前 50 的 **ValReady** 驗證者將成為 ValActive。
- 只要 **ValActive** 驗證者名列前 50 名，其 ValActive 狀態便會維持不變。
- 排名前 50 的 **ValPaused** 驗證者將保持暫停狀態。它必須自行恢復運作。
- 排名未進入前 50 名，或質押金額低於最低門檻的驗證者，將轉為 **ValInactive** 狀態。

若一名 ValInactive 驗證者希望再次參與競選，必須進行足夠的質押並發出就緒訊號（ValInactive → ValReady）。它可隨時取消此設定（ValReady → ValInactive）。

質押金額將被視為有效質押：即質押總額減去正在解鎖的金額（[KIP-290](https://kips.kaia.io/KIPs/kip-290)）。

### 維護<a id="maintenance"></a>

ValActive 驗證器可以暫停運作以進行維護（ValActive → ValPaused），並在維護完成後恢復運作（ValPaused → ValActive）。兩者均自下一個區塊起生效。

- 由於可同時暫停的驗證者數量有限，因此暫停請求可能會被拒絕。
- 若驗證者的暫停狀態持續時間超過暫停超時，該驗證者將轉為「ValInactive」狀態。

### 離開<a id="leaving"></a>

1. ValActive 或 ValPaused 驗證器 **請求退出**（→ ValExiting）。在同一紀元中，可退出系統的驗證者數量是有限的。
2. 在下一個時代，它將變成 **ValInactive**。
3. 一個 ValInactive 驗證者可以進行 **離線處理**（ValInactive → Registered）。

接著，即可將已註冊的節點從 AddressBookV2 中移除（已註冊 → 未知）。

## 罰則與暫停<a id="penalties-and-timeouts"></a>

VRank ([KIP-227](https://kips.kaia.io/KIPs/kip-227)) 會對驗證者進行評分。此生命週期採用兩種評分：

- **提案失敗分數 (PFS)**，適用於未能成功提議區塊的 ValActive 驗證者。
- **考生不及格分數（CFS）**，適用於考生在測驗期間。

| 會發生什麼事                                     | 結果                                          |
| :----------------------------------------- | :------------------------------------------ |
| 考生在測驗期間的 CFS 達到閾值（300）                     | CandTesting → 將於下一個時段進行註冊                   |
| 輕微違規：某 ValActive 驗證者的 PFS 值大於 0 但低於閾值 (2)  | ValActive → ValPaused                       |
| 嚴重違規：某 ValActive 驗證者的 PFS 達到閾值 (2)         | ValActive → ValExiting                      |
| ValActive 或 ValPaused 驗證者的質押金額低於最低門檻       | → ValExiting。在一個時代區塊中，它會直接轉為「ValInactive」狀態 |
| 某位 ValReady 驗證者的質押金額低於最低限額                 | ValReady → ValInactive                      |
| 驗證者處於 ValPaused 狀態的時間超過了暫停超時時間             | ValPaused → ValInactive                     |
| 驗證者處於 ValInactive 或 ValReady 狀態的時間超過閒置超時限制 | → 已註冊                                       |

註：

- 強制暫停與退出受與自願暫停及退出相同的時槽限制所限，且若其導致可用於達成共識的 ValActive 驗證者數量過少，則不會被執行。
- 閒置計時器會將 ValInactive 和 ValReady 中的時間相加。在這些兩種狀態之間切換並不會重置它。它僅在驗證者狀態變為「ValActive」或「Registered」時才會重設。
- 任何返回「已註冊」狀態的節點，若要成為驗證者，必須再次通過候選節點測試。

## 參數<a id="parameters"></a>

以下數值即為 KIP-286 中所列者。各網路所執行的數值皆於鏈上設定。

| 參數            | 價值             | 意思                                 |
| :------------ | :------------- | :--------------------------------- |
| 最低投注額         | 5,000,000 KAIA | 成為候選人並維持在驗證者集中的所需質押金額              |
| 活躍的驗證者        | 50             | ValActive 和 ValPaused 驗證器的最大數量     |
| 最大節點數         | 100            | 候選人與驗票員的總人數上限                      |
| CandReady 老虎機 | 3              | CandReady 中的最大節點數                  |
| 時代            | 86,400 個區塊     | VRank 評估及前 50 名競賽的評分週期             |
| 暫停超時          | 8 小時           | 在 ValPaused 中的最大時間                 |
| 閒置超時          | 30 天           | 在「ValInactive」和「ValReady」狀態下的最大總時間 |
| PFS 閾值        | 2              | 構成嚴重違規的 PFS                        |
| CFS 閾值        | 300            | 考生未通過測驗的CFS分數                      |

## 現有營運商面臨哪些變化<a id="what-changed-for-existing-operators"></a>

- **委員會。** 某個區塊的委員會由所有未被暫停的 ValActive 驗證者組成。治理參數 `istanbul.committeesize` 將被忽略。
- **治理投票。** `governance_vote` 否決了 `governance.addvalidator`、`governance.removevalidator` 以及 `istanbul.committeesize`。
- **質押資訊。** `kaia_getStakingInfo` 和 `governance_getStakingInfo` 僅列出可獲得該區塊質押獎勵的驗證者（即 ValActive 驗證者），且所列金額為有效質押額。
- **網路。** 其他 CN 會根據該 CN 在 AddressBookV2 中的狀態來接受它，而代理節點則會被退役。請參閱 [網路設定](../network-configuration.md) 以及 [已停用](../../retired/retired.md)。

## 檢查狀態與分數<a id="checking-state-and-scores"></a>

- `kaia_getNodesByState` 會根據狀態篩選，並回傳某個區塊中 AddressBookV2 內的節點。
- `governance_getPFS` 和 `governance_getCFS` 會傳回 VRank 的提案失敗分數與候選人失敗分數。
- [`kcn valops`](./validator-operations.md) 會在執行每條指令後，列印您節點的狀態。
