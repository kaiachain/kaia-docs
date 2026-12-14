# kcn valops를 활용한 검증기 운영

Kaia v3.0부터 `kcn` 바이너리에는 `kcn valops` 하위 명령어가 포함되어 있습니다. 이들은 사용자의 노드에 대한 [검증자 라이프사이클](./validator-lifecycle.md) 트랜잭션을 AddressBookV2 계약으로 전송하며, 등록을 위한 키를 준비하는 데 도움을 줍니다.

```
kcn valops <command> [flags]
```

:::note

AddressBookV2는 노드 ID 자체에서 전송된 라이프사이클 명령만 허용하기 때문에, 이러한 명령들은 노드 키로 서명됩니다. 노드 키 주소에서 가스 비용이 지불되므로, 해당 주소에 소량의 KAIA 잔액을 유지해 두세요.

:::

## 라이프사이클 명령어 <a id="lifecycle-commands"></a>

| 명령                  | 전환                                  | 사용 시기                                                |
| :------------------ | :---------------------------------- | :--------------------------------------------------- |
| `ready-candidate`   | 등록됨 → CandReady                     | 이미 등록 및 스테이킹을 완료하셨으며, 다음 에포크부터 VRank 테스트를 시작하고자 합니다. |
| `준비되지 않은 후보`        | CandReady → 등록됨                     | 시험 시작 전에 취소하세요                                       |
| `ready-validator`   | ValInactive → ValReady              | 다음 에포크에서 상위 50위권 진입을 목표로 경쟁하세요                       |
| `unready-validator` | ValReady → ValInactive              | 준비 신호를 취소하십시오                                        |
| `일시정지`              | ValActive → ValPaused               | 정비 전                                                 |
| `이력서`               | ValPaused → ValActive               | 정비 후                                                 |
| `exit`              | ValActive 또는 ValPaused → ValExiting | 유효성 검사기 세트를 그대로 둡니다                                  |
| `오프보드`              | 비활성 → 등록됨                           | 노드가 종료된 후 노드를 시스템에서 제거하십시오.                          |

CN 호스트에서 다음 명령을 실행합니다:

```sh
# Package (rpm) installation: uses /var/kcnd/data
kcn valops ready-candidate

# Archive (tar) installation: pass DATA_DIR from conf/kcnd.conf
kcn valops ready-candidate --datadir /data/kcnd
```

### 국기 <a id="flags"></a>

| 깃발              | 기본값                  | 설명                                                                                                     |
| :-------------- | :------------------- | :----------------------------------------------------------------------------------------------------- |
| `--datadir`     | `/var/kcnd/data`     | 노드 데이터 디렉터리. 노드 키는 `<datadir>/nodekey`에 존재할 경우 해당 주소에서 읽으며, 그렇지 않은 경우 `<datadir>/klay/nodekey`에서 읽습니다. |
| `--endpoint`    | `<datadir>/klay.ipc` | 전송할 RPC 엔드포인트 (HTTP, WS 또는 IPC)                                                                        |
| `--private-key` |                      | 노드 키 파일 대신 사용되는 16진수 인코딩된 개인 키                                                                         |
| `--timeout`     | `2m`                 | 거래 영수증을 받기까지 얼마나 기다려야 하나요?                                                                             |

노드 키 파일을 사용하는 것이 좋습니다. `--private-key` 옵션과 함께 전달된 키는 셸 기록에 남아 있으며, 명령어가 실행되는 동안 프로세스 목록에서 확인할 수 있습니다.

### 이 명령어의 기능 <a id="what-the-command-does"></a>

1. 전송할 내용, 즉 메서드, 엔드포인트, 체인 ID, 발신자 및 노드 ID를 출력합니다.
2. `eth_call`을 통해 트랜잭션을 확인하고, 발신자가 가스 비용을 지불할 수 있는지 확인합니다. 두 확인 중 하나라도 실패하면 아무것도 전송되지 않습니다.
3. 트랜잭션을 전송한 후 수신 확인을 기다립니다.
4. AddressBookV2에서 노드의 상태를 읽어와 출력합니다.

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

### 주목할 점 <a id="things-to-watch"></a>

- **에포크 블록이 임박했습니다.** 다음 에포크 블록까지 5분 미만이 남으면 `ready-candidate`와 `ready-validator`가 경고를 표시합니다. 해당 블록 이후에 트랜잭션이 포함될 경우, 변경 사항은 한 에포크 후에 적용됩니다.
- **유휴 시간 초과.** 노드가 활성화될 예정인 에포크 블록보다 먼저 노드의 유휴 시간 초과가 발생하면 `ready-validator`가 경고를 표시합니다. 그러면 해당 노드는 ‘등록됨(Registered)’ 상태가 되며, 다시 `ready-candidate` 단계를 거쳐야 합니다.
- **보류 중인 트랜잭션.** v3.0.1부터, 발신자가 엔드포인트 노드에 이미 보류 중인 트랜잭션을 가지고 있는 경우 이 명령은 전송을 거부합니다. 다시 시도하기 전에 이전 거래의 영수증을 확인해 주세요.
- **피어가 없습니다.** v3.0.1부터 엔드포인트 노드에 피어가 없을 경우 이 명령어가 경고 메시지를 표시합니다. 연결된 노드를 통해 전송하려면 `--endpoint`를 사용하십시오.
- **영수증이 없습니다.** `--timeout` 이내에 영수증이 도착하지 않으면 결과는 알 수 없습니다. 다시 전송하기 전에 거래 해시를 확인해 주세요.
- **슬롯 제한.** 이미 너무 많은 검증자가 일시 중지되었거나 종료 중인 경우, `pause` 및 `exit` 요청이 거부될 수 있습니다. [검증기 수명 주기](./validator-lifecycle.md#maintenance)를 참조하십시오.

## 키 준비하기 <a id="preparing-keys"></a>

이 두 명령어는 오프라인 상태에서도 작동합니다. 그들은 거래를 전송하지 않습니다.

### 키 생성 <a id="generate-keys"></a>

```sh
kcn valops generate-keys --datadir /var/kcnd/data
```

`generate-keys`는 `<datadir>/klay` 아래에 온보딩용 키 세트를 생성합니다. 파일을 덮어쓰는 일은 절대 없습니다. 이미 실행된 노드의 기존 키는 재사용되며, 누락된 파일만 생성됩니다.

| 키                 | 역할                                             |
| :---------------- | :--------------------------------------------- |
| `nodekey`         | 노드 식별자(P2P) 및 노드 ID. 라이프사이클 트랜잭션에 서명합니다        |
| `bls-nodekey`     | BLS 키에 대한 합의. 해당 노드에는 공개 키와 소유권 증명이 등록되어 있습니다. |
| `관리자`             | 스테이킹 계약을 배포하고, 스테이킹을 수행하며, 노드를 등록합니다.          |
| `cnstaking-owner` | 스테이킹 계약의 소유자                                   |
| `유권자`             | 온체인 거버넌스를 위한 유권자 주소                            |
| `보상`              | 보상 수령 주소. ‘공개 위임’이 활성화된 경우에는 사용되지 않습니다.        |
| `mev-reward`      | MEV 경매 계약의 보상 수령자                              |

`nodekey`와 `bls-nodekey`는 노드가 이를 직접 불러오기 때문에 원시 16진수 형식으로 저장됩니다. 나머지 키들은 `<datadir>/klay/operator-keys/` 아래에 암호화된 키스토어로 저장되어 있으며, 각 키 옆에는 `.pass` 파일에 무작위로 생성된 비밀번호가 포함되어 있습니다. 이 디렉터리를 백업하고, 해당 디렉터리에 대한 접근을 제한하십시오.

:::warning

`generate-keys`가 이미 실행된 노드에 새로운 `nodekey`를 생성했다고 보고한다면, 해당 노드의 ID가 변경된 것입니다. `--datadir`이 노드의 데이터 디렉터리를 가리키는지 확인하십시오.

:::

### 노드 생성 <a id="sign-create-node"></a>

```sh
kcn valops sign-create-node --datadir /var/kcnd/data --chain-id 8217 \
  --manager 0x1111... --staking-contract 0x2222...
```

AddressBookV2에 등록(`createNode`)하려면 노드 ID에 대한 소유권을 증명하는 서명이 필요합니다. `sign-create-node`는 노드 키를 사용하여 이를 생성합니다.

| 깃발                   | 설명                                            |
| :------------------- | :-------------------------------------------- |
| `--chain-id`         | 네트워크의 체인 ID (메인넷은 8217, 카이로스는 1001)           |
| `--manager`          | `createNode`를 전송할 주소입니다. 해당 노드의 관리자가 됩니다.     |
| `--staking-contract` | 증명에 포함된 스테이킹 계약의 주소                           |
| `--node-id`          | 선택 사항입니다. 예상 노드 ID. 서명 키와 일치하지 않으면 명령이 실패합니다. |

서명이 stdout에 출력됩니다. `createNode`는 동일한 스테이킹 계약을 가진 `--manager` 주소에서 전송되어야 하며, 그렇지 않으면 트랜잭션이 롤백됩니다.

## 서스펜더 명령어 <a id="suspender-commands"></a>

`suspend-validator`와 `unsuspend-validator`는 검증기를 일시 중지하거나 일시 중지 해제합니다. AddressBookV2에서 ‘suspender’ 역할을 가진 계정만 이를 실행할 수 있습니다. 검증자 운영자는 이러한 명령어가 필요하지 않습니다.
