---
sidebar_label: 嵌入小工具
---

# 嵌入 Kaia Bridge 小工具

此小工具只需一個 iframe，即可將 Kaia Bridge 嵌入您的網站中。您的使用者會選擇區塊鏈和代幣，比較各家供應商的方案，並透過自己的錢包進行簽署。您不需要後端，也不需要任何橋接程式碼。

## 1. 申請小工具金鑰 {#request-a-widget-key}

請寄送電子郵件至 [ecosystem@kaia.io](mailto:ecosystem@kaia.io)，並提供您的專案名稱以及 **所有將顯示該小工具的網站**（請以方案名稱和主機名格式列出），例如 `https://app.example.com`。請將每個子網域分別列出。 Kaia 傳送給您：

- 一個 **小工具金鑰**，`kaia_pk_…`，以及
- 嵌入代碼。

小工具金鑰是公開的：它旨在置於您頁面的 HTML 中。此功能僅限於 Kaia 小工具內運作，僅適用於您列出的網站，且僅能配合您的存取設定（服務供應商、鏈、代幣及速率限制）使用。它無法用於從其他任何地方呼叫該 API。

這與 API 金鑰（`kaia_…`）不同，後者屬於機密資訊。切勿將 API 金鑰放在網頁中。

## 2. 加入 iframe {#add-the-iframe}

```html
<iframe
  src="https://bridge-aggregator.kaia.io/widget?key=kaia_pk_YOUR_KEY"
  title="Kaia Bridge"
  style="width: 420px; max-width: 100%; height: 640px; border: 0"
  allow="clipboard-write"
></iframe>
```

瀏覽器只會在您列出的網站上顯示該小工具。在其他任何網站上，該框架都會保持空白。

### URL 參數 {#url-parameters}

| 參數            | 必填 | 功能說明                                    |
| ------------- | -- | --------------------------------------- |
| `key`         | 是的 | 您的小工具金鑰。如果該功能缺失、錯誤或已關閉，小工具會顯示「此小工具不可用」。 |
| `fromChainId` | 不  | 首先是來源鏈，例如以太坊的 `1`。                      |
| `toChainId`   | 不  | 首先是目的地鏈。預設值為 Kaia (`8217`)。             |

小工具按鍵通常會讓 Kaia 保持在每條路線的一側；Kaia 會根據您的存取設定來設定此功能。接著，如果使用者在其中一側選擇另一條鏈，另一側便會切換至 Kaia，此時開啟類似 `?fromChainId=1&toChainId=56` 的網址，頁面便會顯示為「以太坊 → Kaia」。若未設定此選項，該金鑰將直接開啟 URL 中的鏈結。

## 3. 讓 iframe 自動調整大小以適應其內容（建議）{#resize}

當使用者在該小工具中瀏覽時，其高度會隨之變化。要讓 iframe 保持正確尺寸的最簡單方法，就是使用輔助腳本，它會自動建立 iframe 並為您調整其大小：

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

| 選項          | 預設                 | 功能說明                                        |
| ----------- | ------------------ | ------------------------------------------- |
| `容器`        | (必填)               | 用來放置 iframe 的元素，或 CSS 選擇器。                  |
| `選項`        | (必填)               | 上述的 URL 參數。 `key` 為必填欄位。                    |
| `url`       | 腳本來源主機上的 `/widget` | 小工具頁面。從 QA 主機載入腳本，以嵌入 QA 小工具。               |
| `minHeight` | `560`              | iframe 的高度絕不會比這個數值（以像素為單位）更短。               |
| `onMessage` | 無                  | 每當小工具傳送一則訊息時，都會呼叫此函式。請參閱 [監聽轉接事件](#events)。 |

如果您希望自行建立 iframe，請監聽小工具的高度通知。此小工具僅會將 `{ type: "widget-resize", height }` 傳送至您的頁面。在使用小工具之前，請先確認每則訊息確實來自該小工具：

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

## 4. 監聽轉移事件（可選）{#events}

此外，此小工具還會通知您的頁面，當轉帳進展時。請將這些訊息用於您自己的使用者介面或分析功能，例如顯示感謝訊息或統計已完成的轉帳次數。與調整大小訊息一樣，這些訊息僅會傳送至您頁面的原始來源。

| 訊息                                                                                                              | 發送時                                                             |
| --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `{ type: "widget-resize", height }`                                                                             | 小工具的高度發生了變化。                                                    |
| `{ type: "transfer-sent", kind, adaptorId, fromChainId, toChainId, fromToken, toToken, fromAmount, txHash }`    | 使用者已簽名，且交易已發送。 `kind` 的值為 `"bridge"` 或 `"swap"`。                |
| `{ type: "claim-ready", adaptorId, fromChainId, toChainId, txHash }`                                            | 僅限蟲洞：現在可以在目標區塊鏈上提出該索賠。                                          |
| `{ type: "transfer-complete", kind, adaptorId, fromChainId, toChainId, txHash, toAmount?, destinationTxHash? }` | 代幣已經送達。若已知 `toAmount` 和 `destinationTxHash` 的值，則會將其包含在內。        |
| `{ type: "transfer-failed", kind, adaptorId, txHash?, reason }`                                                 | 轉帳失敗。若未傳送任何內容，則 `txHash` 會缺失。當供應商退還代幣時，`reason` 的值為 `"由供應商退款"`。 |

`adaptorId` 代表提供者，`txHash` 代表來源鏈的交易，而金額則是以該代幣最小單位表示的字串（例如 `"1000000"` 代表 1 USDT，小數點後有 6 位）。

使用輔助腳本時，請傳入 `onMessage`：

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

若使用您自己的 iframe，請在上述監聽器中，於相同的 `event.origin` 和 `event.source` 檢查之後加入以下代碼：

```js
window.addEventListener("message", (event) => {
  if (event.origin !== WIDGET_ORIGIN || event.source !== frame.contentWindow) return;
  const msg = event.data;
  if (msg?.type === "transfer-sent") console.log("Sent", msg.kind, msg.fromAmount, msg.txHash);
  if (msg?.type === "transfer-complete") console.log("Arrived", msg.txHash);
});
```

這些訊息僅供參考，並非付款證明。若您需要針對某筆轉帳採取行動（例如將款項存入某位用戶的帳戶），請在區塊鏈上核對該筆交易的哈希值。區塊鏈即是真相之源。

## 使用者所見的內容 {#what-users-see}

- **Bridge：** 選擇匯出地與匯入地，輸入金額，並比較各家服務商的報價。每筆報價都會顯示收到的金額、手續費及時間。回報率最高的方案標示為 **最佳回報**，速度最快的方案則標示為 **最快**。系統預設會選取最優惠的方案，使用者亦可選擇其他方案。接著，使用者便會簽名。該小工具會先請求任何代幣的授權，並持續追蹤轉帳過程，直到代幣送達為止。
- **蟲洞路徑：** 進行蟲洞轉帳時，需在目的地區塊鏈上進行第二筆交易，即「領取」交易。此小工具會事先明確說明這一點，並在理賠準備就緒時顯示一個 **理賠** 按鈕。若要提出索賠，使用者需：
  - 少量目的地區塊鏈的原生代幣用作 gas 費用，例如 BNB Chain 上的 BNB（在我們的測試中約為 0.01 美元），以及
  - 該鏈已新增至錢包中。該小工具會要求錢包將其新增並切換至該小工具，而使用者則需在錢包中批准此操作。

  待領取的轉帳仍可領取。使用者稍後可以回來，小工具會再次列出這些項目。
- \*\*Kaia 上的交換：\*\*當雙方皆為 Kaia 時，小工具會在 Kaia 代幣之間進行交換。
- **賺取：** 使用者可將 USDT 存入 Kaia 中的 SuperEarn。提款操作請至 [superearn.io](https://superearn.io/earn/earnusdt) 進行。「賺取」分頁預設為開啟狀態。若要為您的小工具金鑰停用此功能，請寄送電子郵件至 [ecosystem@kaia.io](mailto:ecosystem@kaia.io)。
- **錢包：** 瀏覽器擴充功能型錢包（MetaMask、Rabby、Kaia Wallet 等），以及適用於手機錢包應用程式的 WalletConnect。在未於瀏覽器中開啟錢包的手機上，此小工具會提供 **在 MetaMask 中開啟** 或 **在 Kaia 錢包中開啟** 的選項。某些錢包（包括 Kaia Wallet 在內）在領取獎勵前，需要先新增目標網路。該小工具會向錢包發出新增請求，而使用者則需在錢包中批准此請求。
- \*\*不會出現意外的彈出視窗：\*\*開啟頁面時，絕不會自動開啟錢包。若回訪用戶的錢包已解鎖且先前已核准您的網站，系統將自動重新連線，且不會顯示任何提示。
- \*\*退款：\*\*若服務提供者無法完成轉帳，可能會將代幣退還至使用者在來源鏈上的錢包中。此時，小工具會顯示 **已退款**，並附上金額及退款交易的連結。
- **明確結果：** 使用者簽名後，小工具會透過錢包及公鏈 RPC 確認交易。如果 10 分鐘內未收到任何確認，系統會顯示「已傳送，但尚未確認」並附上 Explorer 連結，而非提示再次傳送。

## 安全性 {#security}

- 只有小工具金鑰會出現在您的頁面中。請將所有 API 金鑰存放在您的伺服器上。
- 在您自己的 `message` 監聽器中，請務必檢查 `event.origin` 和 `event.source`，如上所述。
- 各錢包對 iframe 內支援的情況各不相同。在正式上線前，請在您的實際網域上測試使用者所使用的錢包。
- 若要新增或移除網站，或更換外洩的小工具金鑰，請寄送電子郵件至 [ecosystem@kaia.io](mailto:ecosystem@kaia.io)。更換後的金鑰會立即停止運作，因此請同時更新您的嵌入程式碼。

## 疑難排解 {#troubleshooting}

| 你所看到的                               | 可能原因                                                                                                                                                                          |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 一個空的框架，而瀏覽器控制台提到了 `frame-ancestors` | 您的頁面確切網址並未出現在您的清單中。請將 `https://` 與 `http://`、`www.`、子網域及各埠進行比對。變更將於一分鐘內生效。                                                                                                    |
| `http://` 頁面上的空白框架                  | 僅 QA 接受 `http://localhost` 格式的電子郵件地址。 「Production」以及任何其他 `http://` 頁面都會顯示空白框架。請參閱 [QA 測試](#test-on-qa)。                                                                       |
| 「此小工具無法使用」                          | 缺少 `key`、輸入錯誤，或是該小工具在您的專案中已被停用。                                                                                                                                               |
| 缺少一條鏈或一個代幣                          | 這並非出於您的存取設定，或是目前沒有往返凱亞的即時路線。                                                                                                                                                  |
| 沒有該金額的出價                            | 該金額低於供應商的最低門檻。每家供應商都有自己的最低門檻，且最低門檻會有所變動。舉例來說，根據 Kaia 的測試結果，Rhino.fi 的報價約為 0.06 USDT，而 Layerswap 的報價則視目的地而定，約介於 0.2 至 1 USDT 之間。 Wormhole 並無實際的最低門檻，但使用者需要支付 Gas 費才能領取。試著多放一點。 |
| \*\*「申領」\*\*按鈕目前尚未顯示                | 該索賠尚未準備就緒。從 Kaia、BNB Chain 或 Polygon 轉帳約需一分鐘，而從以太坊、Arbitrum 或 Base 轉帳則約需 20 分鐘。轉移狀態仍可保留，因此使用者日後仍可返回。                                                                          |
| 「領取失敗：無法偵測到網路」，或錢包無法連上區塊鏈           | 錢包中目的地區塊鏈的網路連線未回應。請將該網路從錢包中移除，並使用可正常運作的 RPC 再次新增（以 BNB Chain 為例，例如 `https://bsc-dataseed.binance.org`），切換至該網路，然後再次點擊 **領取**。與此同時，轉會費仍可申領。                                     |
| 該轉帳狀態顯示為 **已退款**                    | 該服務提供者無法完成該交易，因此將代幣退還至用戶在源鏈上的錢包，並扣除相關網路手續費。沒有任何東西遺失。使用者可以再次嘗試，例如選擇另一家供應商的方案。                                                                                                  |
| 該主張因缺乏氣體而無法成立                       | 該錢包在目標區塊鏈上沒有原生代幣。添加少量資產（例如在 BNB Chain 上添加一些 BNB），然後再次點擊 **領取**。                                                                                                               |

## 在 QA 環境中進行測試 {#test-on-qa}

請使用 `https://bridge-aggregator-qa.kaia.io/widget?key=…` 並搭配 QA 小工具金鑰，或從 `https://bridge-aggregator-qa.kaia.io` 載入 `widget-helper.js`。 QA 金鑰和網站的設定與正式環境是分開進行的。

您列出的網站必須使用 `https://`，例如 `https://app.example.com`。若要在您自己的電腦上進行測試，QA 也接受 `http://localhost` 格式的網址：請請 Kaia 將例如 `http://localhost:3000` 這類網址新增至您的 QA 小工具中的網站清單中。生產環境絕不接受 `http://`。
