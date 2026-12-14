# 검증기 수명 주기

Permissionless 하드포크(Kaia v3.0)부터, 검증자는 온체인 상태 전환을 통해 네트워크에 참여하고, 일시 중지하고, 재개하며, 네트워크를 떠납니다. 카이아 팀은 더 이상 수동으로 검증자를 추가하거나 제거하지 않습니다. 규칙은 [KIP-286](https://kips.kaia.io/KIPs/kip-286)에 정의되어 있으며, 각 노드의 상태는 AddressBookV2 시스템 계약([KIP-290](https://kips.kaia.io/KIPs/kip-290))에 기록됩니다.

| 네트워크 | 허가 없이 진행되는 하드포크 블록              | 보도자료                                                            |
| :--- | :------------------------------ | :-------------------------------------------------------------- |
| 카이로스 | `#233,366,400` (2026년 11월 18일)  | [v3.0.0](https://github.com/kaiachain/kaia/releases/tag/v3.0.0) |
| 메인넷  | `#237,081,600` (2027년 1월 7일 추정) | [v3.0.1](https://github.com/kaiachain/kaia/releases/tag/v3.0.1) |

이 페이지에서는 상태와 규칙에 대해 설명합니다. 노드에서 전환 정보를 전송하려면 [kcn valops를 사용한 검증자 작업](./validator-operations.md)을 참조하십시오.

## 주 <a id="states"></a>

노드는 아홉 가지 상태 중 하나에 있습니다.

| 그룹  | 주           | 의미                                                                |
| :-- | :---------- | :---------------------------------------------------------------- |
| 등록  | 알 수 없음      | 등록되지 않았습니다.                                                       |
| 등록  | 등록됨         | AddressBookV2에 등록되었습니다. 아직 후보자가 아닙니다.                             |
| 후보자 | CandReady   | 다음 에포크에서 VRank 테스트를 진행할 준비가 되었음을 알렸습니다.                           |
| 후보자 | CandTesting | VRank 테스트를 통해 자사의 인프라가 신뢰할 수 있음을 입증하기 위해.                         |
| 검증기 | ValActive   | 지분 기준 상위 50위권. 합의 과정에 참여하고 보상을 받습니다.                              |
| 검증기 | ValReady    | ValActive로 거듭날 준비가 되어 있음을 시사했다. 상위 50위권 진입을 기다리고 있다.              |
| 검증기 | ValInactive | 합의에 참여하지 않습니다. 대기 시간 제한이 만료되기 전에 준비 완료 신호를 보내거나 연결을 종료해야 합니다.     |
| 검증기 | ValPaused   | 유지보수 중이거나 복구 중입니다. 검증자의 요청에 따른 것이거나, 경미한 VRank 위반으로 인해 강제된 경우입니다. |
| 검증기 | ValExiting  | 활성 집합을 떠납니다. 다음 에포크에 ValInactive 상태가 됩니다.                         |

ValActive 검증자만이 합의 과정에 참여하고 보상을 받습니다.

## 노드가 상태 간에 어떻게 이동하는가 <a id="how-a-node-moves-between-states"></a>

전환은 다음 두 가지 방법 중 하나로 이루어집니다:

- **거래.** 노드 운영자는 [`kcn valops`](./validator-operations.md)와 같은 거래 메시지를 전송합니다. 다음 블록부터 적용됩니다.
- **자동으로.** 네트워크는 에포크의 첫 번째 블록에서, 또는 규칙 위반이나 타임아웃이 발생한 시점의 임의의 블록에서 전환을 적용합니다.

1 에포크는 86,400개의 블록으로 구성되며, 초당 1개의 블록이 생성된다고 가정할 때 이는 약 1일에 해당합니다.

### 가입하기 <a id="joining"></a>

1. AddressBookV2에 노드를 **등록**합니다(알 수 없음 → 등록됨).
2. 후보자로서의 **신호 준비 상태** (등록됨 → CandReady). 노드에는 최소 스테이크가 필요합니다. CandReady에는 동시에 최대 3개의 노드만 포함될 수 있으며, 후보자와 검증자의 총 수는 100개를 초과할 수 없습니다.
3. 다음 에포크에서 노드는 **VRank 테스트를 시작**합니다 (CandReady → CandTesting). 그 시점에서 보유 지분이 최소 기준 미만이면, 다시 ‘등록됨’ 상태로 돌아갑니다.
4. 테스트는 다음 에포크에서 평가됩니다:
   - 검증을 통과하고 스테이크 기준 상위 50위 안에 들면, 해당 노드는 **ValActive** 상태가 됩니다.
   - 합격했으나 상위 50위권 밖인 경우: 해당 노드는 **ValInactive** 상태가 됩니다.
   - 실패: 노드가 **등록됨** 상태로 돌아갑니다.

### 활성 집합에 머무르기 <a id="staying-in-the-active-set"></a>

각 에포크마다 ValActive, ValReady, ValPaused 검증자와 테스트를 통과한 후보자들은 스테이크를 기준으로 50개의 슬롯을 놓고 경쟁합니다.

- 상위 50위권 내의 **ValReady** 검증자는 ValActive가 됩니다.
- **ValActive** 검증자는 상위 50위권에 머무르는 동안 ValActive 상태를 유지합니다.
- 상위 50위권 내의 **ValPaused** 상태인 검증자는 일시 중지된 상태로 유지됩니다. 스스로 다시 시작되어야 합니다.
- 상위 50위권 밖이거나 최소 스테이크 미달인 검증자는 **ValInactive** 상태가 됩니다.

다시 경쟁에 참여하고자 하는 ValInactive 검증자는 충분한 스테이킹을 하고 준비 상태를 표시해야 합니다(ValInactive → ValReady). 언제든지 이 설정을 해제할 수 있습니다(ValReady → ValInactive).

스테이킹된 금액은 유효 스테이킹 금액으로 계산됩니다: 스테이킹된 금액에서 언스테이킹 중인 금액을 뺀 금액입니다 ([KIP-290](https://kips.kaia.io/KIPs/kip-290)).

### 유지보수 <a id="maintenance"></a>

ValActive 검증기는 유지보수를 위해 일시 중지할 수 있으며(ValActive → ValPaused), 유지보수가 완료되면 다시 실행할 수 있습니다(ValPaused → ValActive). 두 가지 모두 다음 블록부터 적용됩니다.

- 동시에 일시 중지할 수 있는 검증자의 수에는 제한이 있으므로, 일시 중지 요청이 거부될 수 있습니다.
- 일시 중지 시간 제한보다 더 오랫동안 일시 중지 상태를 유지하는 검증자는 ValInactive 상태가 됩니다.

### 떠나다 <a id="leaving"></a>

1. ValActive 또는 ValPaused 상태의 검증기가 **종료를 요청**합니다 (→ ValExiting). 동일한 에포크 내에서 탈퇴할 수 있는 검증자의 수는 제한되어 있습니다.
2. 다음 에포크에서는 **ValInactive** 상태가 됩니다.
3. ValInactive 상태의 검증자는 **오프보드**(ValInactive → Registered)될 수 있습니다.

그러면 등록된 노드를 AddressBookV2에서 제거할 수 있습니다(등록됨 → 알 수 없음).

## 페널티와 타임아웃 <a id="penalties-and-timeouts"></a>

VRank ([KIP-227](https://kips.kaia.io/KIPs/kip-227))는 검증자를 평가합니다. 이 라이프사이클에서는 두 가지 점수를 사용합니다:

- 블록 제안을 실패한 ValActive 검증자를 위한 **제안 실패 점수(PFS)**.
- 시험 중 응시자를 대상으로 하는 **응시자 불합격 점수(CFS)**.

| 무슨 일이 일어날까요?                                                 | 결과                                              |
| :----------------------------------------------------------- | :---------------------------------------------- |
| 시험 도중 응시자의 CFS가 기준치(300)에 도달함                                | CandTesting → 다음 에포크에 등록됨                       |
| 경미한 위반: ValActive 검증자의 PFS가 0보다 크지만 임계값(2)보다 낮음              | ValActive → ValPaused                           |
| 중대한 위반: ValActive 검증자의 PFS가 임계값에 도달함 (2)                     | ValActive → ValExiting                          |
| ValActive 또는 ValPaused 상태인 검증자의 스테이크가 최소 한도 미만으로 떨어집니다.      | → ValExiting. 에포크 블록에서는 즉시 ValInactive 상태가 됩니다. |
| ValReady 검증자의 스테이크가 최소 한도 미만으로 떨어졌습니다.                       | ValReady → ValInactive                          |
| 밸리데이터가 일시 중지 시간 제한보다 더 오랫동안 ValPaused 상태에 머무릅니다.             | ValPaused → ValInactive                         |
| 검증자는 유휴 시간 초과 기간보다 더 오랫동안 ValInactive 또는 ValReady 상태에 머무릅니다. | → 등록됨                                           |

참고 사항:

- 강제 일시 중지 및 종료는 자발적인 경우와 동일한 슬롯 제한을 따르며, 이로 인해 합의에 필요한 ValActive 검증자의 수가 너무 적어지는 경우에는 적용되지 않습니다.
- 유휴 타이머는 ValInactive와 ValReady의 시간을 합산합니다. 이 두 상태 사이를 전환해도 초기화되지 않습니다. 검증자가 ValActive 또는 Registered 상태가 되었을 때만 재설정됩니다.
- '등록됨(Registered)' 상태로 복귀한 노드는 검증자가 되기 위해 다시 후보자 테스트를 거쳐야 합니다.

## 매개변수 <a id="parameters"></a>

아래의 값들은 KIP-286에 명시된 값들입니다. 각 네트워크에 적용되는 값은 온체인에서 설정됩니다.

| 매개변수         | 값              | 의미                                 |
| :----------- | :------------- | :--------------------------------- |
| 최소 베팅 금액     | 5,000,000 KAIA | 후보가 되고 검증자 집합에 남아 있기 위해 필요한 지분     |
| 활성 검증자       | 50             | ValActive 및 ValPaused 검증자의 최대 수    |
| 최대 노드 수      | 100            | 후보자 및 검증자의 총 최대 인원 수               |
| CandReady 슬롯 | 3              | CandReady의 최대 노드 수                 |
| 에포크          | 86,400 블록      | VRank 평가 및 상위 50위 경쟁을 위한 구간        |
| 일시 중지 시간 초과  | 8시간            | ValPaused 상태에서의 최대 시간              |
| 유휴 시간 초과     | 30일            | ValInactive 및 ValReady 상태의 최대 총 시간 |
| PFS 기준치      | 2              | 위반 사항이 중대한 PFS                     |
| CFS 임계값      | 300            | 응시자가 시험에 불합격한 CFS                  |

## 기존 사업자들에게는 어떤 변화가 있었는가 <a id="what-changed-for-existing-operators"></a>

- **위원회.** 특정 블록의 위원회는 정지되지 않은 모든 ValActive 검증자로 구성됩니다. `istanbul.committeesize` 거버넌스 매개변수는 무시됩니다.
- **거버넌스 투표.** `governance_vote`는 `governance.addvalidator`, `governance.removevalidator` 및 `istanbul.committeesize`를 거부합니다.
- **스테이킹 정보.** `kaia_getStakingInfo` 및 `governance_getStakingInfo`는 해당 블록의 스테이킹 보상을 받는 검증자(ValActive 검증자)만 나열하며, 표시된 금액은 유효 스테이킹 금액입니다.
- **네트워크.** CN은 AddressBookV2에 기록된 상태를 바탕으로 다른 CN들로부터 승인되며, 프록시 노드는 폐기됩니다. [네트워크 구성](../network-configuration.md) 및 [사용 중단](../../retired/retired.md)을 참조하십시오.

## 상태 및 점수 확인 <a id="checking-state-and-scores"></a>

- `kaia_getNodesByState`는 특정 블록의 AddressBookV2에 있는 노드 중 상태에 따라 필터링된 노드들을 반환합니다.
- `governance_getPFS`와 `governance_getCFS`는 VRank의 제안 실패 점수와 후보 실패 점수를 반환합니다.
- [`kcn valops`](./validator-operations.md)는 각 명령어를 실행한 후 노드의 상태를 표시합니다.
