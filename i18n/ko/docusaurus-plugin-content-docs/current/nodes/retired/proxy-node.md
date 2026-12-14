---
sidebar_label: 프록시 노드(PN)
---

# 프록시 노드(PN)

:::warning[Retired [Kaia v3.0에서]

프로キシ 노드(PN) 역할은 Permissionless 하드포크([KIP-311](https://kips.kaia.io/KIPs/kip-311))를 통해 폐지되었습니다. Kaia v3.0.0 및 이후 버전에는 `kpn`이나 `kspn` 바이너리나 패키지가 없으며, `--nodetype pn` 옵션은 시작 시 오류가 발생합니다. 이제 엔드포인트 노드가 합의 노드에 직접 연결됩니다.

이 페이지는 여전히 v3.0 이전 버전에서 PN을 운영 중인 운영자를 위해 마련되었습니다. 이 기능을 사용하여 새 노드를 설정하지 마십시오.

:::

## 프록시 노드란 무엇이었는가 <a id="what-a-proxy-node-was"></a>

Kaia v3.0 이전에는 네트워크에 합의 노드(CN), 프록시 노드(PN), 엔드포인트 노드(EN)의 세 가지 노드 유형이 있었습니다. 코어 셀은 1개의 CN에 2개 이상의 PN이 있는 것을 말합니다.

- PN은 코어 셀과 나머지 네트워크를 연결하는 인터페이스 역할을 했습니다. 이 노드는 EN들로부터 받은 트랜잭션 요청을 자체 CN으로 전달하고, 새로운 블록을 EN들에게 하향 전파했습니다.
- CN은 다른 CN과 자체 코어 셀에 속한 PN으로부터의 연결만 허용했다. PN은 CN을 공용 인터넷에서 차단하고, EN과 CN 간의 직접적인 부하를 줄였습니다.
- PN들은 EN 부트노드를 통해 서로와 EN들을 찾아냈으며, EN의 수가 늘어남에 따라 확장할 수 있었다.

![프록시 노드가 포함된 코어 셀](/img/nodes/cn_set.png)

| 이름 | 설명                                                                                                                                                                | 네트워크 보안                                                                                                                                                                                                                    | 수량                                                       |
| :- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------- |
| PN | - 엔드포인트 노드 네트워크로부터 수신한 트랜잭션을 CN에 제출한 노드. <br/>- 생성된 블록을 엔드포인트 노드 네트워크로 전파했습니다. <br/>- EN의 수에 따라 수평적으로 확장할 수 있습니다. | - 이 노드는 코어 셀 내의 CN에 연결되어 있었으며, 인터넷상의 다른 카이아 노드들로부터 연결을 수락할 수 있도록 IP 주소와 포트가 공개되어 있었습니다. <br/>- PN 부트노드를 통해 다른 코어 셀에 있는 PN들과 연결될 수 있습니다. <br/>- EN 부트노드를 통해 EN에 연결할 수 있습니다. | 최소 1 PN. 2개 이상이 권장되었습니다. |

## 그 자리를 대신한 것은 무엇이었을까 <a id="what-replaced-it"></a>

| v3.0 이전                          | v3.0부터                                                                                                                                      |
| :----------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| EN → PN → CN                                     | EN → CN으로 직접. 기본적으로 CN은 EN을 위해 3개의 연결 슬롯을 예약하고, EN은 CN을 위해 2개의 슬롯을 예약합니다(`--reserved-cross-type-slots`). |
| 코어 셀은 CN 1개와 PN 2개 이상으로 구성됩니다.   | 코어 셀은 그 CN입니다. [Core Cell](../core-cell/core-cell.md)을 참조하십시오.                                                              |
| CN용, EN 및 PN용 부트노드를 분리                           | 노드 유형마다 하나의 부트노드 목록                                                                                                                                         |
| `kpn`, `kpnd`, `kspn` 바이너리 및 패키지                 | 삭제됨. `kcn`과 `ken`을 사용하세요.                                                                                                   |
| `homi --pn-num`, `--spn-num`, `--pn-nodekey-dir` | 삭제됨                                                                                                                                                         |

v3.0 노드는 이전 버전을 실행하는 PN의 연결을 여전히 수락하며, 이를 EN으로 취급합니다. 이러한 호환성은 사전 공지 없이 중단될 수 있습니다.

## 아직도 PN을 운영 중이라면 <a id="if-you-still-run-a-pn"></a>

v2.2.2 버전의 PN은 Permissionless 하드포크를 따를 수 없습니다. 네트워크의 하드포크 블록이 발생하기 전에:

1. 해당 네트워크의 하드포크가 포함된 릴리스로 CN 및 EN을 업그레이드하십시오. [Kaia 릴리스 노트](https://github.com/kaiachain/kaia/releases)를 참조하세요.
2. EN을 CN에 직접 연결하십시오. EN에 `static-nodes.json` 파일에 PN이 나열되어 있다면, 해당 항목을 수정하십시오.
3. PN을 중단하세요.

| 네트워크 | 허가 없이 진행되는 하드포크 블록                            | 보도자료                                                                                            |
| :--- | :-------------------------------------------- | :---------------------------------------------------------------------------------------------- |
| 카이로스 | 233366400 (2026년 11월 18일)  | [v3.0.0](https://github.com/kaiachain/kaia/releases/tag/v3.0.0) |
| 메인넷  | 237081600 (2027년 1월 7일 예정) | [v3.0.1](https://github.com/kaiachain/kaia/releases/tag/v3.0.1) |

## PN 서브넷이 포함된 네트워크 구성 <a id="network-layout-with-a-pn-subnet"></a>

v3.0 이전에는 권장되는 Core Cell 레이아웃에 CN 서브넷, PN 서브넷 및 관리 서브넷이 포함되어 있었습니다. PN 서브넷에는 외부 EN에 연결된 PN 서버들이 배치되어 있었다.

PN 서브넷은 다음 노드들에 연결되어 있었습니다:

- 코어 세포 내의 CNs
- 다른 코어 셀의 일부 PN
- 핵심 셀 관리 서버 (관리, 모니터링)
- EN 노드

![CN 서브넷](/img/nodes/cn_subnet.png)

![PN 서브넷](/img/nodes/pn_subnet.png)

| 원본 서브넷 | 대상 서브넷                      | 잉그레스                                                            | 출구 |
| :----- | :-------------------------- | :-------------------------------------------------------------- | :- |
| CN 서브넷 | PN 서브넷                      | P2P: 32323 (다중 채널의 경우 32324) | 전체 |
| PN 서브넷 | CN 서브넷                      | P2P: 32323 (다중 채널의 경우 32324) | 전체 |
| PN 서브넷 | 관리 서브넷                      | SSH: 22, 모니터링: 61001            | 전체 |
| PN 서브넷 | 공개 (인터넷) | P2P: 32323                                      | 전체 |
| 관리 서브넷 | PN 서브넷                      | 전체                                                              | 전체 |

![관리 서브넷](/img/nodes/admin_subnet.png)

![단일 서브넷을 가진 코어 셀](/img/nodes/cc_single_subnet.png)

![CN, PN, EN 네트워크로 구성된 계층형 아키텍처](/img/learn/klaytn_network_node.png)

현재 레이아웃에 대해서는 [네트워크 구성](../core-cell/network-configuration.md)을 참조하십시오.

## 구버전 설치 안내서 (v2.2.2 및 그 이전 버전) <a id="legacy-installation-guide"></a>

이 페이지의 나머지 부분은 v3.0 이전 버전의 PN 설치 안내서입니다. 현재 릴리스 버전에는 `kpn`이 포함되어 있지 않습니다. 해당 패키지는 v2.2.2 및 그 이전 버전의 [릴리스 페이지](https://github.com/kaiachain/kaia/releases)에서 확인할 수 있습니다.

PN에 권장되는 txpool 크기는 다음과 같았습니다:

```text
TXPOOL_EXEC_SLOTS_ALL=8192
TXPOOL_NONEXEC_SLOTS_ALL=8192
TXPOOL_EXEC_SLOTS_ACCOUNT=8192
TXPOOL_NONEXEC_SLOTS_ACCOUNT=8192
```

CN의 경우와 마찬가지로 `kgen`을 사용하여 PN 노드 URI를 생성했습니다([설치 전 준비 사항](../core-cell/install/before-you-install.md) 참조):

```text
회사: 카카오
PN URI : kni://
4f2f47f3bf35a2c576d3345e6e9c49b147d510c05832d2458709f63c3c90c76ead205975d944ed65e77dd4c6f63ebe1ef21d60da95952bc1e200e7487f4d9e1b@123.456.789.012:32323?discport=0
```

## 설치 <a id="installation"></a>

### Linux 아카이브 배포 <a id="linux-archive-distribution"></a>

아카이브 파일은 실행 가능한 바이너리와 다음과 같은 구조의 구성 파일로 구성됩니다.

**참고**: 파일 구조나 파일 이름을 변경하지 마세요. 변경하면 노드가 제대로 작동하지 않을 수 있습니다.

```text
- bin
  |- kpn
  |- kpnd
- conf
  |- kpnd.conf
```

| 파일명                            | 파일 설명            |
| :----------------------------- | :--------------- |
| bin/kpn                        | PN 실행 파일         |
| bin/kpnd                       | PN 시작/종료 스크립트 파일 |
| conf/kpnd.conf | PN 구성 파일         |

설치는 다운로드한 패키지의 압축을 풀고 패키지를 설치하려는 위치에 설치하는 것입니다.

```bash
$ tar zxf kpn-vX.X.X-linux-amd64.tar.gz
```

또는,

```bash
$ tar zxf kpn-baobab-vX.X.X-linux-amd64.tar.gz
```

**참고**: 압축되지 않은 디렉터리 `kpn-linux-amd64/bin` 경로를 환경 변수 `$PATH`에 추가하여 `kpn` 및 `kpnd`를 전역적으로 실행할 것을 권장합니다. 예를 들어

```bash
$ export PATH=$PATH:~/downloaded/path/kpn-linux-amd64/bin
```

다른 섹션에서는 경로가 변수에 추가되었다고 가정합니다.

### RPM 배포 (RHEL/CentOS/Fedora) <a id="rpm-rhel-centos-fedora"></a>

다운로드한 RPM 파일을 다음 `yum` 명령으로 설치할 수 있습니다.

```bash
$ yum install kpnd-vX.X.X.el7.x86_64.rpm
```

또는,

```bash
$ yum install kpnd-baobab-vX.X.X.el7.x86_64.rpm
```

### Kaia Yum 리포지토리에서 설치 <a id="install-from-klaytn-yum-repo"></a>

또는 Kaia Yum 저장소에서 `kpnd`를 설치하고 실행할 수 있습니다:

```bash
$ sudo curl -o /etc/yum.repos.d/kaia.repo https://packages.kaia.io/config/rhel/7/kaia.repo && sudo yum install kpnd
```

또는

```bash
sudo curl -o /etc/yum.repos.d/kaia.repo https://packages.kaia.io/config/rhel/9-stream/kaia.repo && sudo yum install kpnd
```

### 설치된 위치 <a id="installed-location"></a>

설치된 파일은 다음과 같은 위치에 있습니다.

| 파일명                       | 위치                                       |
| :------------------------ | :--------------------------------------- |
| kpn                       | /usr/bin/kpn                             |
| kpnd.conf | /etc/kpnd/conf/kpnd.conf |

## 구성 <a id="configuration"></a>

PN 설정은 데이터 디렉터리를 생성하고 설정 파일 `kpnd.conf`에서 몇 가지 값을 설정하는 것입니다.

1. PN 데이터 디렉터리 생성
2. 노드 키 설치
3. `static-node.json` 설치
4. `kpnd.conf`로 PN을 구성

### PN 데이터 디렉터리 생성 <a id="pn-data-directory-creation"></a>

Kaia 블록체인 데이터의 크기가 항상 증가한다는 사실을 고려하면 충분히 큰 스토리지를 사용하는 것을 권장합니다. 원하는 경로에 디렉터리를 생성해야 할 수도 있습니다.

```bash
$ mkdir -p /var/kpnd/data
```

### 노드 키 설치 <a id="install-node-key"></a>

PN을 작동하려면 `nodekey`가 필요합니다. 노드키가 없는 경우 KPN 바이너리가 새로 생성합니다. 노드키가 있는 경우, PN 데이터 디렉터리에 노드키를 넣어야 합니다. `nodekey`를 생성하는 방법은 “[설치 전](../core-cell/install/before-you-install.md)” 섹션에 나와 있습니다. 다음 명령줄은 `nodekey`를 PN 데이터 디렉터리에 복사합니다.

```bash
$ cp nodekey /var/kpnd/data
```

### `static-nodes-json` 설치 <a id="install-static-nodes-json"></a>

`static-nodes-json`는 PN 운영자가 생성해야 합니다. 여기에는 PN이 연결된 주소가 포함됩니다. CN과 다른 코어 셀의 PN을 포함한 주소를 추가하는 것을 권장합니다. 자세한 내용은 Kaia 공식 이메일(메인넷의 경우 `bootstrap@klaytn.com`, Kairos의 경우 `baobab@klaytn.com`)로 문의하시기 바랍니다.

**static-nodes.json**

```text
[
  "kni://4f2f47f3bf35a2c576d3345e6e9c49b147d510c05832d2458709f63c3c90c76ead205975d944ed65e77dd4c6f63ebe1ef21d60da95952bc1e200e7487f4d9e1b@10.11.2.101:32323?discport=0&ntype=cn",
  "kni://8dee912aeda2ccfaa4fe421f015d4d75c2e3fd4aab75fa399b42767caad33531e57f3356b4a4af374593e33ec4320e1325aa2390a7be2489fa6b5724894680eb@10.11.2.102:32323?discport=0&ntype=pn"
]
```

PN의 노드 URI는 “[설치 전](../core-cell/install/before-you-install.md)” 섹션에 있습니다. 다음 명령줄은 `static-nodes.json` 파일을 PN 데이터 디렉터리에 복사합니다.

```bash
$ cp static-nodes.json /var/kpnd/data
```

### 구성 파일 업데이트 <a id="update-the-configuration-file"></a>

구성 파일 위치:

- 아카이브 배포의 경우, 설정 디렉터리 위치는 기본적으로 `$INSTALL_PATH/kpn-linux-amd64/conf/`입니다.
- 패키지 배포의 경우, 설정 디렉터리의 기본 위치는 `/etc/kpnd/conf/`입니다.

#### 데이터 디렉터리 추가 <a id="add-data-directory"></a>

구성 파일 `kpnd.conf`에서 데이터 디렉토리 환경 변수 `$DATA_DIR`를 업데이트해야 합니다.

```text
...
DATA_DIR=/var/kpnd/data
...
```

### (Optional) Download Chaindata Snapshot

제네시스 블록에서 동기화하는 데는 시간이 많이 걸립니다. [Chaindata Snapshot](../../misc/operation/chaindata-snapshot.md)을 사용하면 [전체 동기화](../../learn/storage/block-sync.md#full-sync) 과정을 건너뛸 수 있습니다.

## PN 시작하기 <a id="startup-the-pn"></a>

### PN 시작/중지 <a id="pn-start-stop"></a>

다음 `systemctl` 명령어로 Kaia 서비스를 시작/중지할 수 있습니다.

**참고**: 루트 권한이 필요합니다.

**시작**

```bash
$ systemctl start kpnd.service

```

**중지**

```bash
$ systemctl stop kpnd.service

```

**상태**

```bash
$ systemctl status kpnd.service

```

### 문제 해결 <a id="troubleshooting"></a>

다음 오류가 발생하는 경우,

```bash
Failed to start kpnd.service: Unit not found.
```

다음 명령으로 systemd 관리자 구성을 다시 로드합니다.

```bash
$ systemctl daemon-reload
```

## 코어 셀 테스트 <a id="testing-the-core-cell"></a>

이제 코어 셀이 성공적으로 설치되었는지, 설치 후 예상대로 작동하는지 확인해야 합니다.

### 프로세스 상태 <a id="process-status"></a>

상태 명령어 `systemctl`과 `kpnd`를 사용하여 PN의 프로세스 상태를 확인할 수 있습니다.

#### systemctl <a id="systemctl"></a>

`systemctl`은 RPM과 함께 설치되며, 아래와 같이 PN의 상태를 확인할 수 있습니다.

```bash
$ systemctl status kpnd.service
● kpnd.service - (null)
   Loaded: loaded (/etc/rc.d/init.d/kpnd; bad; vendor preset: disabled)
   Active: active (running) since Wed 2019-01-09 11:42:39 UTC; 1 months 4 days ago
     Docs: man:systemd-sysv-generator(8)
  Process: 29636 ExecStart=/etc/rc.d/init.d/kpnd start (code=exited, status=0/SUCCESS)
 Main PID: 29641 (kcn)
   CGroup: /system.slice/kpnd.service
           └─29641 /usr/local/bin/kcn --networkid 1000 --datadir /kpnd_home --port 32323 --srvtype fasthttp --metrics --prometheus --verbosity 3 --txpool.global...

Jan 09 11:42:39 ip-10-11-2-101.ap-northeast-2.compute.internal systemd[1]: Starting (null)...
Jan 09 11:42:39 ip-10-11-2-101.ap-northeast-2.compute.internal kpnd[29636]: Starting kpnd: [  OK  ]
Jan 09 11:42:39 ip-10-11-2-101.ap-northeast-2.compute.internal systemd[1]: Started (null).
```

위 예시에서 `Active: active (running)`과 같은 현재 상태를 확인할 수 있습니다.

#### kpnd <a id="kcnd-kpnd"></a>

패키지와 함께 `kpnd`가 설치되며, 아래와 같이 PN의 상태를 확인할 수 있습니다.

```bash
$ kpnd status
kpnd is running
```

### 로그 <a id="logs"></a>

로그는 `kpnd.conf` 파일의 `LOG_DIR` 필드에 정의된 경로에 위치한 `kpnd.out` 파일에 저장됩니다. 노드가 정상적으로 작동하면 다음과 같이 초당 블록이 생성되는 것을 확인할 수 있습니다.

예시:

```bash
$ tail kpnd.out
INFO[02/13,07:02:24 Z] [35] Commit new mining work                    number=11572924 txs=0 elapsed=488.336µs
INFO[02/13,07:02:25 Z] [5] Imported new chain segment                blocks=1 txs=0 mgas=0.000     elapsed=1.800ms   mgasps=0.000       number=11572924 hash=f46d09…ffb2dc cache=1.59mB
INFO[02/13,07:02:25 Z] [35] Commit new mining work                    number=11572925 txs=0 elapsed=460.485µs
INFO[02/13,07:02:25 Z] [35] 🔗 block reached canonical chain           number=11572919 hash=01e889…524f02
INFO[02/13,07:02:26 Z] [14] Committed                                 address=0x1d4E05BB72677cB8fa576149c945b57d13F855e4 hash=1fabd3…af66fe number=11572925
INFO[02/13,07:02:26 Z] [5] Imported new chain segment                blocks=1 txs=0 mgas=0.000     elapsed=1.777ms   mgasps=0.000       number=11572925 hash=1fabd3…af66fe cache=1.59mB
INFO[02/13,07:02:26 Z] [35] Commit new mining work                    number=11572926 txs=0 elapsed=458.665µs
INFO[02/13,07:02:27 Z] [14] Committed                                 address=0x1d4E05BB72677cB8fa576149c945b57d13F855e4 hash=60b9aa…94f648 number=11572926
INFO[02/13,07:02:27 Z] [5] Imported new chain segment                blocks=1 txs=0 mgas=0.000     elapsed=1.783ms   mgasps=0.000       number=11572926 hash=60b9aa…94f648 cache=1.59mB
INFO[02/13,07:02:27 Z] [35] Commit new mining work                    number=11572927 txs=0 elapsed=483.436µs
```

### kpn 콘솔 <a id="kcn-console-kpn-console"></a>

Kaia는 `kpn console`이라는 CLI 클라이언트를 제공합니다. 그러나 PN은 보안상의 이유로 클라이언트에 대한 RPC 인터페이스를 비활성화할 수 있습니다. 클라이언트를 사용하는 또 다른 방법은 IPC(프로세스 간 통신)를 통해 프로세스에 연결하는 것입니다.

The IPC file `klay.ipc` is located in the `DATA_DIR` path on a PN.

다음 명령을 실행하고 결과를 확인하세요.

```bash
 $ kpn attach --datadir /var/kpnd/data
 Welcome to the Kaia JavaScript console!

 instance: Kaia/vX.X.X/XXXX-XXXX/goX.X.X
 coinbase: 0x67f68fdd9740fd7a1ac366294f05a3fd8df0ed40
 at block: 11573551 (Wed, 13 Feb 2019 07:12:52 UTC)
  datadir: /var/kpnd/data
  modules: admin:1.0 debug:1.0 istanbul:1.0 klay:1.0 miner:1.0 net:1.0 personal:1.0 rpc:1.0 txpool:1.0
  >
```

You can check the usable commands on [API Document](../../../references/json-rpc/klay/account-created)

PN의 상태를 확인하는 데 유용한 API입니다:

- `klay.blockNumber` (최신 블록 번호 가져오기)
- `net.peerCount` (현재 연결된 Kaia 노드 수 확인)

#### klay.blockNumber <a id="klay-blocknumber"></a>

최신 블록 번호를 확인하여 노드 유형에 따라 블록이 제대로 생성(CN의 경우)되었는지 또는 전파(CN 및 PN의 경우)되었는지 확인할 수 있습니다.

```javascript
> klay.blockNumber
11573819
```

#### net.peerCount <a id="net-peercount"></a>

```javascript
> net.peerCount
14
```

위의 명령줄은 노드 유형에 따라 다른 값을 반환합니다.

- CN: 연결된 CN의 수 + 연결된 PN의 수입니다.
- PN: 연결된 CN의 수 + 연결된 PN의 수 + 연결된 EN의 수.