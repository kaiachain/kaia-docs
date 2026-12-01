---
sidebar_label: 위젯 삽입하기
---

# Kaia Bridge 위젯 삽입하기

이 위젯을 사용하면 하나의 iframe으로 웹사이트에 Kaia Bridge를 삽입할 수 있습니다. 사용자는 체인과 토큰을 선택하고, 각 제공업체의 제안을 비교한 뒤, 자신의 지갑으로 서명합니다. 백엔드나 브리지 코드가 필요하지 않습니다.

## 1. 위젯 키 요청하기 {#request-a-widget-key}

이메일 [ecosystem@kaia.io](mailto:ecosystem@kaia.io)으로 프로젝트 이름과 **위젯이 표시될 모든 웹사이트**를 스키마와 호스트 형식으로 기재하여 보내주십시오. 예를 들어 `https://app.example.com`과 같이 작성해 주세요. 각 서브도메인을 따로 나열하십시오. 카이아가 여러분께 보내는 메시지:

- **위젯 키**인 `kaia_pk_…` 및
- 임베드 코드.

위젯 키는 공개용입니다. 즉, 페이지의 HTML에 삽입하도록 되어 있습니다. 이 기능은 Kaia 위젯 내에서만, 귀하가 지정한 웹사이트에서만, 그리고 귀하의 액세스 설정(제공업체, 체인, 토큰 및 요청 제한)에 따라만 작동합니다. 다른 곳에서는 이 기능을 사용하여 API를 호출할 수 없습니다.

이는 비밀로 관리되는 API 키(`kaia_…`)와는 다릅니다. 절대 페이지에 API 키를 포함시키지 마십시오.

## 2. iframe 추가 {#add-the-iframe}

```html
<iframe
  src="https://bridge-aggregator.kaia.io/widget?key=kaia_pk_YOUR_KEY"
  title="Kaia Bridge"
  style="width: 420px; max-width: 100%; height: 640px; border: 0"
  allow="clipboard-write"
></iframe>
```

브라우저는 사용자가 지정한 웹사이트에서만 위젯을 표시합니다. 다른 사이트에서는 프레임이 비어 있는 상태로 유지됩니다.

### URL 매개변수 {#url-parameters}

| 매개변수          | 필수  | 기능                                                                         |
| ------------- | --- | -------------------------------------------------------------------------- |
| `key`         | 네   | 귀하의 위젯 키입니다. 해당 항목이 없거나, 잘못되었거나, 비활성화된 경우 위젯에는 “이 위젯을 사용할 수 없습니다”라고 표시됩니다. |
| `fromChainId` | 아니요 | 우선 시작할 소스 체인입니다. 예를 들어, 이더리움의 경우 `1`입니다.                                   |
| `toChainId`   | 아니요 | 우선 목적지 체인부터 살펴보겠습니다. 기본값은 Kaia(`8217`)입니다.                                 |

위젯 키를 사용하면 일반적으로 카이아가 모든 경로의 한쪽에 위치하게 되며, 카이아는 사용자의 접근 설정을 통해 이를 설정합니다. 그러면 사용자가 한쪽에서 다른 체인을 선택하면, 다른 쪽은 카이아(Kaia)로 이동하며, `?fromChainId=1&toChainId=56`과 같은 URL이 ‘이더리움 → 카이아’로 열립니다. 이 설정이 적용되지 않은 키는 URL에 포함된 체인을 있는 그대로 엽니다.

## 3. iframe을 콘텐츠 크기에 맞게 조정합니다(권장) {#resize}

사용자가 위젯을 탐색하면 위젯의 높이가 변합니다. iframe의 크기를 적절하게 유지하는 가장 쉬운 방법은 헬퍼 스크립트를 사용하는 것인데, 이 스크립트는 iframe을 생성하고 자동으로 크기를 조정해 줍니다:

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

| 옵션          | 기본값                      | 기능                                                     |
| ----------- | ------------------------ | ------------------------------------------------------ |
| `컨테이너`      | (필수)                     | iframe을 삽입할 요소 또는 CSS 선택자.                             |
| `옵션`        | (필수)                     | 위의 URL 매개변수들. `key`는 필수 항목입니다.                         |
| `url`       | 스크립트가 전송된 호스트의 `/widget` | 위젯 페이지. QA 호스트에서 스크립트를 불러와 QA 위젯을 삽입하세요.               |
| `minHeight` | `560`                    | iframe의 높이는 픽셀 단위로 이보다 짧아지지 않습니다.                      |
| `onMessage` | 없음                       | 위젯에서 메시지가 전송될 때마다 호출됩니다. [전송 이벤트 감지](#events)를 참조하십시오. |

직접 iframe을 작성하고 싶다면, 위젯의 높이 변경 메시지를 수신하도록 설정하세요. 이 위젯은 `{ type: "widget-resize", height }`를 해당 페이지에만 전송합니다. 위젯을 사용하기 전에 각 메시지가 해당 위젯에서 전송된 것인지 확인하십시오:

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

## 4. 전송 이벤트를 감지합니다 (선택 사항) {#events}

또한 이 위젯은 송금이 진행될 때마다 해당 페이지에 알림을 보냅니다. 이 메시지들을 자체 UI나 분석에 활용하세요. 예를 들어, 감사 메시지를 표시하거나 완료된 전송 건수를 집계하는 데 사용할 수 있습니다. 크기 조정 알림과 마찬가지로, 이 알림들은 해당 페이지의 원본 주소로만 전송됩니다.

| 메시지                                                                                                             | 전송될 때                                                                                              |
| --------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `{ type: "widget-resize", height }`                                                                             | 위젯의 높이가 바뀌었습니다.                                                                                    |
| `{ type: "transfer-sent", kind, adaptorId, fromChainId, toChainId, fromToken, toToken, fromAmount, txHash }`    | 사용자가 서명했고 거래가 전송되었습니다. `kind`는 `"bridge"` 또는 `"swap"`입니다.                                          |
| `{ type: "claim-ready", adaptorId, fromChainId, toChainId, txHash }`                                            | 웜홀 전용: 이제 목적지 체인에서 청구를 할 수 있습니다.                                                                   |
| `{ type: "transfer-complete", kind, adaptorId, fromChainId, toChainId, txHash, toAmount?, destinationTxHash? }` | 토큰이 도착했습니다. 알려진 경우 `toAmount`와 `destinationTxHash`가 포함됩니다.                                         |
| `{ type: "transfer-failed", kind, adaptorId, txHash?, reason }`                                                 | 전송에 실패했습니다. 아무것도 전송되지 않은 경우 `txHash`가 없습니다. 서비스 제공자가 토큰을 반환했을 때, `reason`은 `"서비스 제공자에 의해 환불됨"`입니다. |

`adaptorId`는 프로바이더를, `txHash`는 소스 체인의 트랜잭션을 나타내며, 금액은 토큰의 최소 단위로 표시된 문자열입니다(예를 들어, `"1000000"`은 소수점 6자리까지 표시된 1 USDT를 의미합니다).

헬퍼 스크립트를 사용할 때는 `onMessage`를 전달하세요:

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

자신만의 iframe을 사용하는 경우, 위의 리스너에 `event.origin` 및 `event.source` 확인 코드 바로 뒤에 다음 코드를 추가하세요:

```js
window.addEventListener("message", (event) => {
  if (event.origin !== WIDGET_ORIGIN || event.source !== frame.contentWindow) return;
  const msg = event.data;
  if (msg?.type === "transfer-sent") console.log("Sent", msg.kind, msg.fromAmount, msg.txHash);
  if (msg?.type === "transfer-complete") console.log("Arrived", msg.txHash);
});
```

이 메시지들은 편의상 제공되는 것이며, 결제 증빙 자료가 아닙니다. 예를 들어 사용자에게 자금을 입금하는 등 이체에 대한 조치를 취해야 하는 경우, 체인상의 거래 해시를 확인하십시오. 블록체인이 바로 ‘진실의 원천’입니다.

## 사용자에게 표시되는 내용 {#what-users-see}

- **Bridge:** 출처와 목적지를 선택하고, 금액을 입력한 뒤 각 제공업체의 제안을 비교해 보세요. 각 제안에는 수령 금액, 수수료 및 시간이 표시되어 있습니다. 가장 높은 수익을 제공하는 상품에는 **최고 수익률**이라는 라벨이, 가장 빠른 상품에는 **최단 기간**이라는 라벨이 붙어 있습니다. 기본적으로 가장 유리한 제안이 선택되어 있으며, 사용자는 다른 제안을 선택할 수 있습니다. 그런 다음 사용자가 서명합니다. 이 위젯은 먼저 토큰 승인 요청을 한 뒤, 토큰이 도착할 때까지 전송 과정을 추적합니다.
- **웜홀 경로:** 웜홀 전송을 위해서는 목적지 체인에서 두 번째 거래인 ‘청구’가 필요합니다. 이 위젯은 이를 처음부터 명확히 알려주며, 청구 준비가 완료되면 **청구** 버튼을 표시합니다. 이 청구를 하려면 사용자는 다음이 필요합니다:
  - 가스비로 목적지 체인의 네이티브 토큰을 소량 준비해야 합니다(예: BNB 체인의 경우 BNB, 테스트 기준 약 0.01달러), 그리고
  - 지갑에 추가된 그 체인. 위젯은 지갑에 자신을 추가하고 해당 위젯으로 전환해 달라고 요청하며, 사용자는 지갑에서 이를 승인합니다.

  수령 대기 중인 이체는 계속 수령할 수 있습니다. 사용자는 나중에 다시 방문할 수 있으며, 위젯은 해당 항목을 다시 표시합니다.
- **카이아 간의 스왑:** 양측이 모두 카이아일 경우, 위젯은 카이아 토큰 간에 스왑을 수행합니다.
- **적립:** 사용자는 Kaia에 USDT를 입금하여 SuperEarn에 참여할 수 있습니다. 출금은 [superearn.io](https://superearn.io/earn/earnusdt)에서 이루어집니다. '수익' 탭은 기본적으로 활성화되어 있습니다. 위젯 키에 대한 이 기능을 비활성화하려면 [ecosystem@kaia.io](mailto:ecosystem@kaia.io)으로 이메일을 보내주십시오.
- **지갑:** 브라우저 확장 프로그램 기반 지갑(MetaMask, Rabby, Kaia Wallet 등) 및 모바일 지갑 앱을 위한 WalletConnect. 브라우저에 지갑이 등록되어 있지 않은 휴대폰에서는, 위젯을 통해 **MetaMask에서 열기** 또는 **Kaia Wallet에서 열기** 옵션을 제공합니다. 카이아 월렛(Kaia Wallet)을 비롯한 일부 월렛의 경우, 보상을 청구하기 전에 수신 네트워크를 추가해야 합니다. 위젯은 지갑에 자신을 추가해 달라고 요청하고, 사용자는 지갑에서 이를 승인합니다.
- **예기치 않은 팝업 없음:** 페이지를 열어도 지갑이 절대 열리지 않습니다. 지갑이 잠금 해제된 상태이며 이미 귀하의 사이트를 승인한 재방문 사용자는 별도의 알림 없이 자동으로 다시 연결됩니다.
- **환불:** 제공자가 전송을 완료할 수 없는 경우, 해당 토큰을 원본 체인의 사용자 지갑으로 반환할 수 있습니다. 그러면 위젯에 **환불됨**이라는 메시지와 함께 환불 금액 및 환불 내역으로 연결되는 링크가 표시됩니다.
- **명확한 결과:** 사용자가 서명하면, 위젯은 지갑과 퍼블릭 체인 RPC를 통해 거래를 확인합니다. 10분 이내에 확인이 이루어지지 않으면, 재전송을 요청하는 대신 “보냈으나 아직 확인되지 않음”이라는 메시지와 함께 익스플로러 링크가 표시됩니다.

## 보안 {#security}

- 페이지에는 위젯 키만 포함됩니다. API 키는 서버에 보관하십시오.
- 위에서 보여준 것처럼, 사용자 정의 `message` 리스너에서는 항상 `event.origin`과 `event.source`를 확인해야 합니다.
- iframe 내에서의 지갑 지원 여부는 지갑마다 다릅니다. 서비스 출시 전에, 실제 도메인에서 사용자들이 보유하고 있는 지갑을 테스트해 보세요.
- 웹사이트를 추가하거나 삭제하거나, 유출된 위젯 키를 교체하려면 [ecosystem@kaia.io](mailto:ecosystem@kaia.io)으로 이메일을 보내주십시오. 교체된 키는 즉시 작동이 중지되므로, 임베드 코드도 동시에 업데이트해 주세요.

## 문제 해결 {#troubleshooting}

| 보이는 것                                       | 추정되는 원인                                                                                                                                                                                                                                          |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 빈 프레임이고, 브라우저 콘솔에 `frame-ancestors`가 표시됩니다. | 귀하의 페이지의 정확한 주소가 목록에 없습니다. `https://`을 `http://`, `www.`, 하위 도메인 및 포트와 대조해 확인하십시오. 변경 사항은 1분 이내에 적용됩니다.                                                                                                                                          |
| `http://` 페이지에 빈 프레임이 표시됨                   | QA에서만 `http://localhost` 형식의 주소를 허용합니다. 'Production' 및 기타 모든 `http://` 페이지에는 빈 프레임이 표시됩니다. [QA 테스트](#test-on-qa)를 참조하세요.                                                                                                                         |
| "이 위젯을 사용할 수 없습니다"                          | `key`가 누락되었거나 잘못 입력되었거나, 해당 프로젝트에서 위젯이 비활성화되었습니다.                                                                                                                                                                                                |
| 체인이나 토큰이 누락되었습니다.                           | 접근 설정에 해당 항목이 없거나, 현재 카이아를 오가는 실시간 경로가 없는 것입니다.                                                                                                                                                                                                  |
| 해당 금액에 대한 제안 없음                             | 해당 금액은 공급업체가 정한 최저 금액보다 낮습니다. 각 공급업체마다 자체적인 최저 기준이 있으며, 이 기준은 변동될 수 있습니다. 예를 들어, Kaia에서 진행한 테스트 결과, Rhino.fi는 약 0.06 USDT를, Layerswap은 목적지에 따라 약 0.2~1 USDT를 제시하는 것으로 나타났습니다. 웜홀에는 실질적인 최소 한도가 없지만, 사용자는 보상을 수령하기 위해 가스가 필요합니다. 더 많은 양을 사용해 보세요. |
| **청구** 버튼이 아직 표시되지 않습니다.                    | 청구 내용이 아직 준비되지 않았습니다. 카이아(Kaia), BNB 체인 또는 폴리곤(Polygon)에서는 약 1분이 소요되며, 이더리움, 아비트럼(Arbitrum) 또는 베이스(Base)에서는 약 20분이 소요됩니다. 이전 내역은 계속 조회 가능하므로, 사용자는 나중에 다시 확인할 수 있습니다.                                                                            |
| "청구 실패: 네트워크를 감지할 수 없음" 또는 지갑이 체인에 연결되지 않음  | 지갑의 대상 체인에 대한 네트워크 연결이 응답하지 않습니다. 지갑에서 해당 네트워크를 제거한 후 정상적으로 작동하는 RPC(예: BNB 체인의 경우 `https://bsc-dataseed.binance.org`)를 사용하여 다시 추가하고, 해당 네트워크로 전환한 뒤 **청구**를 다시 클릭하세요. 한편, 이적료는 여전히 청구할 수 있다.                                                    |
| 이체 내역에 **환불됨**으로 표시됩니다.                     | 서비스 제공자는 거래를 완료하지 못했고, 네트워크 수수료를 공제한 후 토큰을 소스 체인의 사용자 지갑으로 반환했습니다. 아무것도 잃은 것이 없었다. 사용자는 예를 들어 다른 제공업체의 상품을 통해 다시 시도해 볼 수 있습니다.                                                                                                                   |
| 가스 부족으로 인해 청구가 기각되었습니다.                     | 이 지갑은 대상 체인에 네이티브 토큰이 없습니다. BNB 체인에서 BNB를 조금(예: 일부) 추가한 다음, **수령**을 다시 클릭하세요.                                                                                                                                                                    |

## QA 테스트 {#test-on-qa}

QA 위젯 키와 함께 `https://bridge-aggregator-qa.kaia.io/widget?key=…`을 사용하거나, `https://bridge-aggregator-qa.kaia.io`에서 `widget-helper.js`를 불러오세요. QA 키와 웹사이트는 운영 환경과 별도로 설정됩니다.

나열하신 웹사이트는 `https://` 형식을 사용해야 합니다. 예를 들어, `https://app.example.com`과 같은 형태여야 합니다. 사용자 본인의 컴퓨터에서 테스트를 진행하려면 QA에서 `http://localhost` 주소도 허용합니다. 예를 들어, 카이아에게 요청하여 QA 위젯의 웹사이트 목록에 `http://localhost:3000`을 추가해 달라고 하세요. 프로덕션 환경에서는 `http://`을 절대 허용하지 않습니다.
