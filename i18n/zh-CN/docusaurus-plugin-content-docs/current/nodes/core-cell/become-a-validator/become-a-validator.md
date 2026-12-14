# 成为验证员

## 概述<a id="overview"></a>

:::info 无需许可的硬分叉（Kaia v3.0）

在“Permissionless”硬分叉中，验证者无需获得Kaia团队的批准，即可通过链上状态转换加入、暂停、恢复和退出网络。该硬分叉已在 Kairos 网络的区块 `#233,366,400` 起生效，并计划于主网区块 `#237,081,600` 时实施（预计时间为 2027 年 1 月 7 日）。

- [验证器生命周期](./validator-lifecycle.md) 介绍了各种状态及其规则。
- [使用 kcn valops 进行验证器操作](./validator-operations.md) 介绍了如何从您的节点发送状态转换。

本节中的门户页面描述了硬分叉前的流程（无许可阶段 1）。有关背景信息，请参阅[无许可实现概述](https://govforum.kaia.io/t/permissionless-implementation-overview/1218)。

:::

Kaia 提供[验证器管理门户](https://portal.kaia.io/validators)，用于注册和管理验证器信息。本指南将向您介绍验证者如何使用门户网站加入 Kaia 网络。

由于验证器操作所需的信息必须记录在链上合约中，因此任何验证器都可以使用门户网站发送写入或更新该信息的交易。该门户网站还可让验证者在将新验证者加入 Kaia 网络或将现有验证者从 Kaia 网络中撤出时，管理他们拥有的定标合同。

该门户网站目前支持以下功能。

门户网站首页](/img/nodes/become-a-validator/image01.png)

- **主页**：主屏幕，显示验证器管理器部署的定标合同。
- **部署定标合约**：部署新的定标合约。
- **管理定标**：修改已部署定标合约的信息。
- **成为验证者**：注册已部署的定投合约，成为验证者。
- **管理验证器**：修改已安装验证器的信息。
- **待处理请求**：Kaia 团队使用的管理屏幕。

:::note

testnet 也支持上述所有功能。我们建议首先在 testnet 上执行任何测试操作。

:::

## 您的工作<a id="what-youll-do"></a>

入职流程依次见以下几页：

1. [先决条件](./prerequisites.md) — 连接一个验证器管理器钱包（建议使用 Safe Wallet），并准备好所需的账户。
2. [Validator Onboarding](./onboarding.md) - 部署并初始化您的定投合约，然后提交加入请求。
3. [管理定标合同](./manage-staking.md) - 更新管理员、定标/取消定标 KAIA、更改奖励地址、管理多重 ID 等。
4. [管理验证信息](./manage-validator.md) - 转移经理账户、申请离职和管理辅助定投合同。
5. [验证器生命周期](./validator-lifecycle.md) —— 来自 Kaia v3.0 的验证器状态及其状态转换规则。
6. [使用 kcn valops 进行验证器操作](./validator-operations.md) — 在您的节点上准备密钥并发送生命周期交易。

## 相关资源<a id="related-resources"></a>

- [Safe Wallet 用户指南](../../../build/wallets/safe-wallet/safe-wallet.md)
- [KIP-277：自我验证器注册](https://kips.kaia.io/KIPs/kip-277)
- [KIP-286：无许可验证器的生命周期](https://kips.kaia.io/KIPs/kip-286)
- [KIP-290](https://kips.kaia.io/KIPs/kip-290) 和 [KIP-227](https://kips.kaia.io/KIPs/kip-227)
- [KIP-163：再授权](https://kips.kaia.io/KIPs/kip-163)
