---
sidebar_label: 嵌入小工具
---

# 嵌入 Kaia Bridge 小工具

该小部件只需一个 iframe 即可将 Kaia Bridge 嵌入到您的网站中。您的用户选择区块链和代币，比较各家服务商的方案，并使用自己的钱包进行签名。您无需后端或任何桥接代码。

## 1. 申请小部件密钥 {#request-a-widget-key}

请发送电子邮件至 [ecosystem@kaia.io](mailto:ecosystem@kaia.io)，并在邮件中注明您的项目名称以及**所有将显示该小部件的网站**（请以方案和主机名的形式提供），例如 `https://app.example.com`。请将每个子域名单独列出。凯亚发给你的信息：

- 一个 **小部件密钥**，`kaia_pk_…`，以及
- 嵌入代码。

该小部件键是公开的：它应该放在页面的 HTML 中。它仅在 Kaia 小部件内有效，仅适用于您列出的网站，且仅在您的访问设置（提供商、链、令牌和速率限制）下有效。不能用它从其他地方调用该 API。

这与 API 密钥（`kaia_…`）不同，后者是保密的。切勿在页面中放置 API 密钥。

## 2. 添加 iframe {#add-the-iframe}

```html
<iframe
  src="https://bridge-aggregator.kaia.io/widget?key=kaia_pk_YOUR_KEY"
  title="Kaia Bridge"
  style="width: 420px; max-width: 100%; height: 640px; border: 0"
  allow="clipboard-write"
></iframe>
```

浏览器仅会在您列出的网站上显示该小工具。在其他任何网站上，该框架都会保持空白。

### URL 参数 {#url-parameters}

| 参数            | 必填 | 功能介绍                                    |
| ------------- | -- | --------------------------------------- |
| `key`         | 是的 | 您的控件密钥。如果该功能缺失、有误或已被关闭，小工具会显示“此小工具不可用”。 |
| `fromChainId` | 不  | 首先是源链，例如以太坊的 `1`。                       |
| `toChainId`   | 不  | 首先是目标链。默认值为 Kaia (`8217`)。              |

小工具键通常会让凯亚始终位于每条路线的一侧；凯亚会根据您的访问设置来确定这一点。此时，如果用户在其中一侧选择了另一条链，另一侧就会切换到 Kaia，而类似 `?fromChainId=1&toChainId=56` 的 URL 将会以“以太坊 → Kaia”的形式打开。如果未进行此设置，该密钥将按原样打开 URL 中的链。

## 3. 让 iframe 适应其内容（推荐）{#resize}

随着用户在控件中浏览，控件的高度会发生变化。要让 iframe 保持合适的大小，最简单的方法是使用辅助脚本，它会自动创建 iframe 并调整其大小：

```html
<script src="https://bridge-aggregator.kaia.io/widget-helper.js"></script>
<div id="kaia-bridge-widget"></div>
<script>
  const widget = KaiaBridgeWidget.init({
    container: "#kaia-bridge-widget",
    options: { key: "kaia_pk_YOUR_KEY", fromChainId: 1 },
    minHeight: 560,
  });
  // Later: widget.updateOptions({ fromChainId: 56 }); widget.destroy();
</script>
```

| 选项          | 默认                 | 功能介绍                                        |
| ----------- | ------------------ | ------------------------------------------- |
| `容器`        | (必填)               | 用于放置 iframe 的元素或 CSS 选择器。                   |
| `选项`        | (必填)               | 上述 URL 参数。 `key` 是必填项。                      |
| `url`       | 脚本来源主机上的 `/widget` | 小工具页面。从 QA 主机加载脚本以嵌入 QA 小部件。                |
| `minHeight` | `560`              | iframe 的高度绝不会小于这个像素值。                       |
| `onMessage` | 无                  | 每当小部件发送一条消息时，都会调用此方法。请参阅 [监听转接事件](#events)。 |

如果你更愿意自己编写 iframe，请监听小部件的高度通知。该小部件仅向您的页面发送 `{ type: "widget-resize", height }`。在使用该小部件之前，请先确认每条消息均来自该小部件：

```html
<iframe id="kaia-bridge" src="https://bridge-aggregator.kaia.io/widget?key=kaia_pk_YOUR_KEY"
        title="Kaia Bridge" style="width: 100%; max-width: 480px; height: 640px; border: 0"></iframe>
<script>
  const WIDGET_ORIGIN = "https://bridge-aggregator.kaia.io";
  const frame = document.getElementById("kaia-bridge");
  window.addEventListener("message", (event) => {
    if (event.origin !== WIDGET_ORIGIN || event.source !== frame.contentWindow) return;
    if (event.data?.type === "widget-resize") frame.style.height = Math.max(event.data.height, 560) + "px";
  });
</script>
```

## 4. 监听传输事件（可选）{#events}

该小部件还会通知您的页面，当转账进入下一阶段时。您可以将这些消息用于自己的用户界面或分析，例如显示感谢信息或统计已完成的转账次数。与调整大小提示一样，这些信息只会发送到您页面的源服务器。

| 消息                                                                                                              | 发送时                                                             |
| --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `{ type: "widget-resize", height }`                                                                             | 该小部件的高度发生了变化。                                                   |
| `{ type: "transfer-sent", kind, adaptorId, fromChainId, toChainId, fromToken, toToken, fromAmount, txHash }`    | 用户已签名，交易已发送。 `kind` 的值为 `"bridge"` 或 `"swap"`。                  |
| `{ type: "claim-ready", adaptorId, fromChainId, toChainId, txHash }`                                            | 仅限虫洞：现在可以在目标链上提出该索赔了。                                           |
| `{ type: "transfer-complete", kind, adaptorId, fromChainId, toChainId, txHash, toAmount?, destinationTxHash? }` | 代币已经到了。如果已知，则会包含 `toAmount` 和 `destinationTxHash`。              |
| `{ type: "transfer-failed", kind, adaptorId, txHash?, reason }`                                                 | 传输失败。如果未发送任何内容，则`txHash`将不存在。当服务商退还代币时，`reason` 的值为 `"由服务商退款"`。 |

`adaptorId` 表示提供商，`txHash` 表示源链交易，而金额是以代币最小单位表示的字符串（例如，`"1000000"` 表示 1 USDT，小数位数为 6）。

使用辅助脚本时，传递 `onMessage`：

```html
<script>
  KaiaBridgeWidget.init({
    container: "#kaia-bridge-widget",
    options: { key: "kaia_pk_YOUR_KEY" },
    onMessage: (msg) => {
      if (msg.type === "transfer-complete") console.log("Arrived", msg.adaptorId, msg.txHash, msg.toAmount);
      if (msg.type === "transfer-failed") console.log("Failed", msg.reason);
    },
  });
</script>
```

如果使用的是自己的 iframe，请在上述监听器中，紧跟在相同的 `event.origin` 和 `event.source` 检查之后添加以下代码：

```js
window.addEventListener("message", (event) => {
  if (event.origin !== WIDGET_ORIGIN || event.source !== frame.contentWindow) return;
  const msg = event.data;
  if (msg?.type === "transfer-sent") console.log("Sent", msg.kind, msg.fromAmount, msg.txHash);
  if (msg?.type === "transfer-complete") console.log("Arrived", msg.txHash);
});
```

这些消息仅供参考，并不构成付款凭证。如果您需要对一笔转账进行处理（例如向用户充值），请在区块链上核对该交易的哈希值。区块链是可信数据源。

## 用户所见内容 {#what-users-see}

- **Bridge：**选择转账起始地和目的地，输入金额，然后比较各家服务商的报价。每笔报价都显示了收到的金额、手续费和时间。回报最高的优惠标注为**“最佳回报”**，速度最快的标注为\*\*“最快”\*\*。系统默认选择优惠力度最大的选项，用户也可以选择其他选项。然后用户签名。该小工具会先请求任何代币的授权，然后跟踪转账过程，直到代币到账为止。
- \*\*虫洞路线：**虫洞转账需要在目标链上进行第二笔交易，即申领交易。该小工具会在最开始就明确说明这一点，并在索赔准备就绪时显示一个**“索赔”\*\*按钮。要提出索赔，用户需要：
  - 少量目标链的原生代币用于支付 gas 费用，例如 BNB Chain 上的 BNB（在我们的测试中约为 0.01 美元），以及
  - 钱包中添加的该链。该小部件会请求钱包将其添加并切换至该小部件，用户需在钱包中批准此操作。

  待领取的转账仍可领取。用户稍后可以回来，小部件会再次显示这些内容。
- \*\*Kaia 上的互换：\*\*当双方均为 Kaia 时，该组件会在 Kaia 代币之间进行互换。
- \*\*赚取：\*\*用户可在Kaia上将USDT存入SuperEarn。提现操作在 [superearn.io](https://superearn.io/earn/earnusdt) 上进行。“赚取”选项卡默认处于开启状态。若要关闭您的小部件密钥，请发送电子邮件至 [ecosystem@kaia.io](mailto:ecosystem@kaia.io)。
- \*\*钱包：\*\*浏览器扩展程序类钱包（MetaMask、Rabby、Kaia Wallet 等），以及用于手机端钱包应用的 WalletConnect。在未在浏览器中打开钱包的手机上，该小部件会提供 **在 MetaMask 中打开** 或 **在 Kaia 钱包中打开** 的选项。某些钱包（包括 Kaia Wallet）在申领前需要先添加目标网络。该小部件会向钱包请求将其添加，用户需在钱包中批准该请求。
- \*\*不会出现意外弹窗：\*\*打开页面时绝不会自动打开钱包。对于已解锁钱包且已批准您网站的回头客，系统会自动将其重新连接，且不会显示任何提示。
- \*\*退款：\*\*如果服务提供商无法完成转账，可能会将代币退还至用户在源链上的钱包中。随后，该小工具会显示“**已退款**”，并附有退款金额以及退款交易的链接。
- \*\*明确的结果：\*\*用户签名后，该组件将通过钱包和公链 RPC 确认交易。如果10分钟内未收到确认，系统将显示“已发送，但尚未确认”并附带一个资源管理器链接，而不是提示再次发送。

## 安全 {#security}

- 只有小部件键需要放入页面中。请将所有 API 密钥保存在您的服务器上。
- 在您自己的 `message` 监听器中，请务必检查 `event.origin` 和 `event.source`，如上所示。
- 不同钱包对 iframe 内的支持情况各不相同。在正式上线前，请在您的真实域名上测试用户拥有的钱包。
- 如需添加或删除网站，或更换泄露的小工具密钥，请发送电子邮件至 [ecosystem@kaia.io](mailto:ecosystem@kaia.io)。替换后的密钥会立即失效，因此请同时更新您的嵌入代码。

## 故障排除 {#troubleshooting}

| 你所看到的                              | 可能原因                                                                                                                                                                             |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 一个空框架，且浏览器控制台提到了 `frame-ancestors` | 您页面确切的地址不在您的列表中。将 `https://` 与 `http://`、`www.`、子域名及端口进行比对。更改将在一分钟内生效。                                                                                                           |
| `http://` 页面上的一个空框架                | 只有 QA 接受 `http://localhost` 格式的地址。 “Production”以及任何其他 `http://` 页面都会显示空框架。参见 [QA 上的测试](#test-on-qa)。                                                                             |
| “此小部件不可用”                          | 缺少 `key`，或 `key` 输入有误，或者该控件在您的项目中已被禁用。                                                                                                                                           |
| 缺少一条链或一个代币                         | 这不在您的访问设置中，或者目前没有往返凯亚的实时路线。                                                                                                                                                      |
| 没有该金额的报价                           | 该金额低于服务提供商的最低标准。每家服务提供商都有自己的最低标准，而且这些标准会发生变化。例如，根据 Kaia 的测试结果，Rhino.fi 的报价约为 0.06 USDT，而 Layerswap 的报价则根据目的地不同，在 0.2 至 1 USDT 之间浮动。 Wormhole 没有实际的最低限额，但用户需要支付 gas 费才能领取。试着多放一点。 |
| \*\*“申领”\*\*按钮尚未显示                 | 该索赔尚未准备就绪。从 Kaia、BNB Chain 或 Polygon 发起交易大约需要 1 分钟，而从以太坊、Arbitrum 或 Base 发起交易则大约需要 20 分钟。该转账记录仍可申领，因此用户稍后可以回来处理。                                                                 |
| “申领失败：无法检测到网络”，或者钱包无法连接到区块链        | 钱包中目标链的网络条目未响应。将该网络从钱包中移除，然后使用有效的 RPC 地址（例如 BNB Chain 的 `https://bsc-dataseed.binance.org`）重新添加该网络，切换至该网络，并再次点击 **领取**。与此同时，转会费仍可申领。                                             |
| 该转账状态显示为**已退款**                    | 该服务提供商无法完成该操作，于是将代币退还至用户在源链上的钱包，并扣除相关网络手续费。什么都没丢失。用户可以再试一次，例如选择另一家服务商的套餐。                                                                                                        |
| 该主张因缺乏气体而无法成立                      | 该钱包在目标链上没有原生代币。添加一点资产（例如在 BNB Chain 上添加一些 BNB），然后再次点击 **领取**。                                                                                                                    |

## 在 QA 环境上进行测试 {#test-on-qa}

使用 `https://bridge-aggregator-qa.kaia.io/widget?key=…` 并提供一个 QA 小部件密钥，或者从 `https://bridge-aggregator-qa.kaia.io` 加载 `widget-helper.js`。 QA 密钥和网站与生产环境是分开配置的。

您列出的网站必须使用 `https://`，例如 `https://app.example.com`。若要在您自己的计算机上进行测试，QA 也支持 `http://localhost` 格式的网址：请让 Kaia 将例如 `http://localhost:3000` 添加到您的 QA 小部件的网站列表中。生产环境绝不接受 `http://`。
