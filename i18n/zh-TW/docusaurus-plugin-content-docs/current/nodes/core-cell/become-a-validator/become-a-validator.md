# 成為驗證員

## 概述<a id="overview"></a>

:::info 無許可硬分叉（Kaia v3.0）

在「無需許可」硬分叉中，驗證者可透過鏈上狀態轉換加入、暫停、恢復及退出網路，無需獲得 Kaia 團隊的批准。此硬分叉已在 Kairos 主網自區塊 `#233,366,400` 起生效，並預定於主網區塊 `#237,081,600` 實施（預計 2027 年 1 月 7 日）。

- [驗證器生命週期](./validator-lifecycle.md) 說明了各狀態及其相關規則。
- [使用 kcn valops 進行驗證器操作](./validator-operations.md) 說明了如何從您的節點發送狀態轉換。

本節中的入口頁面說明了硬分叉前的流程（無許可階段 1）。有關背景資訊，請參閱 [無許可實作概述](https://govforum.kaia.io/t/permissionless-implementation-overview/1218)。

:::

Kaia 提供 [Validator Management Portal](https://portal.kaia.io/validators) 用來註冊和管理驗證器資訊。本指南將介紹驗證者如何使用入口網站加入 Kaia 網路。

由於驗證器操作所需的資訊必須記錄在鏈上合約中，因此任何驗證器都可以使用入口網站來傳送寫入或更新該資訊的交易。當新的驗證員加入 Kaia 網路或現有的驗證員離開 Kaia 網路時，入口網站也可讓驗證員管理他們所擁有的鑄造合約。

入口網站目前支援下列功能。

![入口網站首頁](/img/nodes/become-a-validator/image01.png)

- \*\* 首頁\*\*：顯示驗證器管理員部署的定價合約的主畫面。
- **部署盯梢合約**：部署新的盯梢合約。
- **Manage Staking**：修改已部署的定價合約資訊。
- **成為驗證者**：透過註冊已部署的鑄造合約，加入成為驗證者。
- **Manage Validator**：修改內建驗證器的資訊。
- **Pending Requests**：Kaia 團隊使用的管理畫面。

:::note

testnet 也支援上述所有功能。我們建議先在 testnet 上執行任何測試作業。

:::

## 您的工作<a id="what-youll-do"></a>

入職流程依序涵蓋於下列頁面：

1. [先決條件](./prerequisites.md) — 連接驗證者管理員錢包（建議使用 Safe Wallet），並準備所需的帳戶。
2. [Validator Onboarding](./onboarding.md) - 部署並初始化您的入股合約，然後遞交入股申請。
3. [Managing Staking Contracts](./manage-staking.md) - 更新管理員、認購/取消認購 KAIA、變更獎金地址、管理多重認證等。
4. [Managing Validator Information](./manage-validator.md) - 轉移管理員帳號、請求離職及管理輔助定價合約。
5. [驗證者生命週期](./validator-lifecycle.md) —— 來自 Kaia v3.0 的驗證者狀態及其狀態轉換規則。
6. [使用 kcn valops 進行驗證者操作](./validator-operations.md) — 在您的節點上準備金鑰並發送生命週期交易。

## 相關資源<a id="related-resources"></a>

- [Safe Wallet 使用指南](../../../build/wallets/safe-wallet/safe-wallet.md)
- [KIP-277：自我驗證器註冊](https://kips.kaia.io/KIPs/kip-277)
- [KIP-286：無需許可驗證者的生命週期](https://kips.kaia.io/KIPs/kip-286)
- [KIP-290](https://kips.kaia.io/KIPs/kip-290) 及 [KIP-227](https://kips.kaia.io/KIPs/kip-227)
- [KIP-163: Redelegation](https://kips.kaia.io/KIPs/kip-163)
