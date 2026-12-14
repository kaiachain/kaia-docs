# 验证器的生命周期

在“Permissionless”硬分叉（Kaia v3.0）中，验证者通过链上状态转换加入、暂停、恢复和退出网络。 Kaia 团队不再手动添加或移除验证者。相关规则在 [KIP-286](https://kips.kaia.io/KIPs/kip-286) 中进行了定义，每个节点的状态则记录在 AddressBookV2 系统合约中 ([KIP-290](https://kips.kaia.io/KIPs/kip-290))。

| 网络  | 无需许可的硬分叉区块                   | 发布                                                              |
| :-- | :--------------------------- | :-------------------------------------------------------------- |
| 凯罗斯 | `#233,366,400`（2026年11月18日）  | [v3.0.0](https://github.com/kaiachain/kaia/releases/tag/v3.0.0) |
| 主网  | `#237,081,600`（预计于2027年1月7日） | [v3.0.1](https://github.com/kaiachain/kaia/releases/tag/v3.0.1) |

本页介绍了各状态及其规则。若要从您的节点发送事务，请参阅 [使用 kcn valops 进行验证器操作](./validator-operations.md)。

## 各州<a id="states"></a>

一个节点处于九种状态之一。

| 组   | 州           | 含义                                      |
| :-- | :---------- | :-------------------------------------- |
| 注册  | 未知          | 未注册。                                    |
| 注册  | 已注册         | 已注册到 AddressBookV2 中。目前还不是候选人。          |
| 候选人 | CandReady   | 已发出信号，表明其已准备好在下一 epoch 进行 VRank 测试。     |
| 候选人 | CandTesting | 在 VRank 测试中，旨在证明其基础设施的可靠性。              |
| 验证器 | ValActive   | 按持股比例排名前50位。参与共识并获得奖励。                  |
| 验证器 | ValReady    | 已表示准备好转型为ValActive。期待跻身前50名。            |
| 验证器 | ValInactive | 不参与共识。必须在空闲超时之前发出就绪信号或退出。               |
| 验证器 | ValPaused   | 处于维护或恢复状态。无论是验证员要求，还是因轻微违反VRank规则而强制执行。 |
| 验证器 | ValExiting  | 离开活动集。将在下一个纪元时变为 ValInactive。           |

只有 ValActive 验证者才会参与共识并获得奖励。

## 节点如何在不同状态之间转换<a id="how-a-node-moves-between-states"></a>

过渡有以下两种方式之一：

- **您的交易。** 节点运营商发送一笔交易，例如使用 [`kcn valops`](./validator-operations.md)。该设置从下一个区块开始生效。
- **自动进行。** 网络会在一个纪元的第一个区块时，或在违反规则或达到超时限的任何区块时，应用该过渡。

一个纪元包含 86,400 个区块，按每秒一个区块计算，大约相当于一天。

### 加入<a id="joining"></a>

1. 在 AddressBookV2 中将该节点**注册**（未注册 → 已注册）。
2. 作为候选人的**信号就绪状态**（已注册 → 候选人就绪）。该节点至少需要持有最低质押金额。 CandReady 中同时存在的节点最多为 3 个，且候选节点和验证节点的总数不得超过 100 个。
3. 在下一个 epoch，该节点将**开始 VRank 测试**（CandReady → CandTesting）。如果此时其持股比例低于最低限额，则会恢复为“已登记”状态。
4. 在以下 epoch 时对测试进行评估：
   - 通过审核且按持仓量排名进入前50名：该节点将变为**ValActive**。
   - 通过但未进入前50名：该节点将变为**ValInactive**。
   - 失败：该节点恢复为 **已注册** 状态。

### 保持在活动集内<a id="staying-in-the-active-set"></a>

在每个纪元中，ValActive、ValReady 和 ValPaused 验证者以及通过测试的候选者将通过质押竞争 50 个名额。

- 排名前50的**ValReady**验证者将升级为ValActive。
- 只要**ValActive**验证者排名在前50名之内，其ValActive状态就保持不变。
- 排名前50的**ValPaused**验证者将保持暂停状态。它必须自动恢复。
- 排名未进入前50名或质押金额低于最低要求的验证者将变为**ValInactive**。

若处于“ValInactive”状态的验证者希望再次参与竞选，必须质押足够的代币并发出就绪信号（ValInactive → ValReady）。它可以随时取消此操作（ValReady → ValInactive）。

质押金额按有效质押额计算：即质押总额减去正在解质押的金额（[KIP-290](https://kips.kaia.io/KIPs/kip-290)）。

### 维护<a id="maintenance"></a>

ValActive 验证器可以暂停自身以进行维护（ValActive → ValPaused），并在维护完成后恢复运行（ValPaused → ValActive）。这两项更改均从下一个区块开始生效。

- 同时可以暂停的验证者数量是有限的，因此暂停请求可能会被拒绝。
- 如果验证器的暂停时间超过暂停超时时间，则该验证器将变为“ValInactive”状态。

### 离开<a id="leaving"></a>

1. 一个处于 ValActive 或 ValPaused 状态的验证器 **请求退出**（→ ValExiting）。同一纪元内可以退出的验证者数量是有限的。
2. 在下一个 epoch，它将变为 **ValInactive**。
3. 一个“ValInactive”状态的验证者可以**退出**（ValInactive → Registered）。

随后，可以将已注册节点从 AddressBookV2 中移除（已注册 → 未知）。

## 罚则和暂停<a id="penalties-and-timeouts"></a>

VRank ([KIP-227](https://kips.kaia.io/KIPs/kip-227)) 对验证者进行评分。该生命周期使用两个评分：

- **提议失败分数（PFS）**，适用于未能成功提议区块的ValActive验证者。
- **考生不及格分数（CFS）**，适用于考试期间的考生。

| 会发生什么                                       | 结果                                          |
| :------------------------------------------ | :------------------------------------------ |
| 测试过程中，某考生的CFS达到阈值（300）                      | CandTesting → 将在下一个纪元注册                     |
| 轻微违规：某 ValActive 验证者的 PFS 值大于 0 但低于阈值 (2)   | ValActive → ValPaused                       |
| 严重违规：某 ValActive 验证者的 PFS 达到阈值 (2)          | ValActive → ValExiting                      |
| ValActive 或 ValPaused 验证者的质押金额低于最低限额        | → ValExiting。在某个纪元区块时，它会直接变为“ValInactive”状态 |
| 某 ValReady 验证者的质押金额低于最低限额                   | ValReady → ValInactive                      |
| 验证器的“ValPaused”状态持续时间超过了暂停超时时间              | ValPaused → ValInactive                     |
| 验证者处于 ValInactive 或 ValReady 状态的时间超过了空闲超时时间 | → 已注册                                       |

注：

- 强制暂停和退出受与自愿暂停和退出相同的时段限制约束，且当其会导致用于达成共识的有效ValActive验证器数量过少时，将不会被执行。
- 空闲计时器会累加 ValInactive 和 ValReady 中的时间。在这两种状态之间切换不会重置它。只有当验证器变为 ValActive 或 Registered 状态时，它才会重置。
- 返回“已注册”状态的节点必须再次通过候选节点测试，才能成为验证者。

## 参数<a id="parameters"></a>

以下数值是 KIP-286 中给出的数值。每个网络上执行的值都是在链上设置的。

| 参数            | 值              | 含义                               |
| :------------ | :------------- | :------------------------------- |
| 最低投注额         | 5,000,000 KAIA | 成为候选人并留在验证者集所需的质押金额              |
| 活跃的验证者        | 50             | ValActive 和 ValPaused 验证器的最大数量   |
| 最大节点数         | 100            | 候选人和验证员的总人数上限                    |
| CandReady 老虎机 | 3              | CandReady 中的最大节点数                |
| Epoch         | 86,400 个区块     | VRank评估及前50名竞赛的时间间隔              |
| 暂停超时          | 8小时            | ValPaused 中的最大时间                 |
| 空闲超时          | 30天            | ValInactive 和 ValReady 状态下的最大总时间 |
| PFS阈值         | 2              | PFS中被视为严重违规的情况                   |
| CFS阈值         | 300            | 考生未通过考试的CFS分数                    |

## 现有运营商面临哪些变化<a id="what-changed-for-existing-operators"></a>

- **委员会。** 一个区块的委员会由所有未被暂停的 ValActive 验证器组成。将忽略 `istanbul.committeesize` 治理参数。
- **治理投票。** `governance_vote` 否决了 `governance.addvalidator`、`governance.removevalidator` 和 `istanbul.committeesize`。
- **质押信息。** `kaia_getStakingInfo` 和 `governance_getStakingInfo` 仅列出获得该区块质押奖励的验证者（即 ValActive 验证者），且所列金额均为有效质押额。
- **网络。** 其他 CN 会根据该 CN 在 AddressBookV2 中的状态接受它，而代理节点则被退役。请参阅 [网络配置](../network-configuration.md) 和 [已停用](../../retired/retired.md)。

## 查看状态和分数<a id="checking-state-and-scores"></a>

- `kaia_getNodesByState` 返回 AddressBookV2 中某个区块内的节点，并按状态进行过滤。
- `governance_getPFS` 和 `governance_getCFS` 分别返回 VRank 的提案失败分数和候选人失败分数。
- [`kcn valops`](./validator-operations.md) 会在每次执行命令后打印节点的状态。
