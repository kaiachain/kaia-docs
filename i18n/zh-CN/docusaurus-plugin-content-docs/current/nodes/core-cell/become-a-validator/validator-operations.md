# 使用 kcn valops 进行验证器操作

从 Kaia v3.0 开始，`kcn` 二进制文件中包含了 `kcn valops` 子命令。它们会将您节点的 [验证者生命周期](./validator-lifecycle.md) 交易发送至 AddressBookV2 合约，并协助您准备注册所需的密钥。

```
kcn valops <command> [flags]
```

:::note

生命周期命令使用节点密钥进行签名，因为 AddressBookV2 仅接受来自该节点 ID 本身的此类命令。节点密钥地址用于支付 gas 费，因此请在该地址上保留少量 KAIA 余额。

:::

## 生命周期命令<a id="lifecycle-commands"></a>

| 命令                  | 过渡                                 | 何时使用                           |
| :------------------ | :--------------------------------- | :----------------------------- |
| `ready-candidate`   | 已注册 → CandReady                    | 您已完成注册和质押，并希望在下一个纪元开始 VRank 测试 |
| `unready-candidate` | CandReady → 已注册                    | 在测试开始前取消                       |
| `ready-validator`   | ValInactive → ValReady             | 在下一个时段中争夺前50名的席位               |
| `unready-validator` | ValReady → ValInactive             | 取消就绪信号                         |
| `pause`             | ValActive → ValPaused              | 维护前                            |
| `简历`                | ValPaused → ValActive              | 维护后                            |
| `exit`              | ValActive 或 ValPaused → ValExiting | 退出验证器集                         |
| `offboard`          | ValInactive → 已注册                  | 节点退出后将其从节点列表中移除                |

在 CN 主机上执行一条命令：

```sh
# Package (rpm) installation: uses /var/kcnd/data
kcn valops ready-candidate

# Archive (tar) installation: pass DATA_DIR from conf/kcnd.conf
kcn valops ready-candidate --datadir /data/kcnd
```

### 国旗<a id="flags"></a>

| 国旗              | 默认                   | 描述                                                                          |
| :-------------- | :------------------- | :-------------------------------------------------------------------------- |
| `--datadir`     | `/var/kcnd/data`     | 节点数据目录。如果存在，则从 `<datadir>/nodekey` 读取节点密钥；否则，从 `<datadir>/klay/nodekey` 读取。 |
| `--endpoint`    | `<datadir>/klay.ipc` | 用于发送数据的 RPC 端点（HTTP、WS 或 IPC）                                               |
| `--private-key` |                      | 十六进制编码的私钥，用于替代节点密钥文件                                                        |
| `--timeout`     | `2m`                 | 需要等待多长时间才能收到交易收据                                                            |

建议使用节点密钥文件。通过 `--private-key` 传递的密钥会保留在 shell 历史记录中，并在命令运行期间显示在进程列表中。

### 该命令的作用<a id="what-the-command-does"></a>

1. 它会打印即将发送的内容：方法、端点、链 ID、发送方和节点 ID。
2. 它使用 `eth_call` 检查交易，并验证发送方能否支付 gas 费用。如果任一检查未通过，则不会发送任何内容。
3. 它发送交易并等待收据。
4. 它从 AddressBookV2 中读取节点的状态并将其打印出来。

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

### 关注要点<a id="things-to-watch"></a>

- **临近纪元区块。** 当距离下一个纪元区块剩余时间少于 5 分钟时，`ready-candidate` 和 `ready-validator` 会发出警告。如果该交易被包含在该区块之后的区块中，则该变更将在一个纪元之后生效。
- **空闲超时。** 当节点的空闲超时时间早于其本应激活的纪元区块时，`ready-validator` 会发出警告。随后，该节点将变为“已注册”状态，并必须再次经过 `ready-candidate` 阶段。
- **待处理事务。** 从 v3.0.1 版本开始，如果发送方在端点节点上已有待处理事务，则该命令将拒绝发送。重试之前，请先检查之前那笔交易的收据。
- **没有对等节点。** 从 v3.0.1 版本开始，当端点节点没有对等节点时，该命令会发出警告。使用 `--endpoint` 通过已连接的节点发送数据。
- **未收到确认。** 如果在 `--timeout` 内未收到确认，则结果未知。再次发送前，请先检查交易哈希值。
- **插槽限制。** 当已有过多验证者处于暂停或退出状态时，`pause` 和 `exit` 操作可能会被拒绝。请参阅 [验证器生命周期](./validator-lifecycle.md#maintenance)。

## 准备钥匙<a id="preparing-keys"></a>

这两个命令可在脱机状态下运行。它们不会发送交易。

### 生成密钥<a id="generate-keys"></a>

```sh
kcn valops generate-keys --datadir /var/kcnd/data
```

`generate-keys` 会在 `<datadir>/klay` 下创建用于入门的密钥集。它绝不会覆盖任何文件。对于已经运行过的节点，其现有密钥将被重复使用，仅创建缺失的文件。

| 关键                | 角色                               |
| :---------------- | :------------------------------- |
| `nodekey`         | 节点标识（P2P）和节点ID。签署生命周期交易          |
| `bls-nodekey`     | Consensus BLS 键。其公钥和持有证明已在该节点上注册 |
| `经理`              | 部署质押合约、进行质押并注册节点                 |
| `cnstaking-owner` | 质押合约的所有者                         |
| `选民`              | 链上治理的选民地址                        |
| `奖励`              | 奖励地址。启用“公共委托”时不使用                |
| `mev-reward`      | MEV拍卖合约的奖励获得者                    |

`nodekey` 和 `bls-nodekey` 以原始十六进制格式存储，因为节点会直接加载它们。其他密钥以加密密钥库的形式存储在 `<datadir>/klay/operator-keys/` 目录下，每个密钥库旁边都有一个名为 `.pass` 的文件，其中包含一个随机生成的密码。请备份此目录，并限制对其的访问权限。

:::warning

如果 `generate-keys` 报告称已在某个已运行过的节点上创建了新的 `nodekey`，则说明该节点的 ID 已发生变化。请确认 `--datadir` 指向该节点的数据目录。

:::

### sign-create-node<a id="sign-create-node"></a>

```sh
kcn valops sign-create-node --datadir /var/kcnd/data --chain-id 8217 \
  --manager 0x1111... --staking-contract 0x2222...
```

在 AddressBookV2 中进行注册（`createNode`）需要提供一份签名，以证明对该节点 ID 的所有权。 `sign-create-node` 使用该节点密钥创建该节点。

| 国旗                   | 描述                              |
| :------------------- | :------------------------------ |
| `--chain-id`         | 网络的链 ID（主网为 8217，Kairos 为 1001） |
| `--manager`          | 将发送 `createNode` 的地址。它成为该节点的管理器 |
| `--staking-contract` | 证明中绑定的质押合约地址                    |
| `--node-id`          | 可选。预期的节点 ID。如果该命令与签名密钥不匹配，则会失败  |

该签名已打印到标准输出（stdout）上。 `createNode` 必须由使用同一质押合约的 `--manager` 地址发送，否则交易将回滚。

## 吊带命令<a id="suspender-commands"></a>

`suspend-validator` 和 `unsuspend-validator` 分别用于暂停和恢复验证器的运行。只有在 AddressBookV2 中拥有“suspender”角色的账户才能运行它们。验证器运营商无需使用这些命令。
