# 카이아 하드포크 역사

이 페이지는 카이아 블록체인의 모든 하드포크를 보여줍니다.

:::note

- Kaia 릴리스에 대한 자세한 내용은 [GitHub의 Kaia 릴리스 노트](https://github.com/kaiachain/kaia/releases)를 참조하세요.
- 카이아 전환 이전의 하드포크는 [클레이튼 하드포크 히스토리](klaytn-history.md)를 참고하세요.

:::

## 허가 없이

| ` `   | 카이로스                                        | 메인넷                                                               |
| ----- | ------------------------------------------- | ----------------------------------------------------------------- |
| 날짜    | 2026년 11월 18일 23:06 / UTC+9 | 2027년 1월 7일 10:52 / UTC+9 (예상) |
| 블록 번호 | `#233,366,400`                              | `#237,081,600`                                                    |

### 요약

허가 없이 진행되는 하드포크는 카이로스 테스트넷의 [v3.0.0 릴리스](https://github.com/kaiachain/kaia/releases/tag/v3.0.0)와 메인넷의 [v3.0.1 릴리스](https://github.com/kaiachain/kaia/releases/tag/v3.0.1)를 통해 도입되었습니다. 검증자는 [KIP-286](https://kips.kaia.io/KIPs/kip-286)의 검증자 라이프사이클 및 [KIP-290](https://kips.kaia.io/KIPs/kip-290)의 시스템 계약에 따라 AddressBookV2 계약을 통해 네트워크에 참여, 일시 중지, 재개 및 탈퇴합니다. 검증기의 성능은 [KIP-227](https://kips.kaia.io/KIPs/kip-227)에 따라 VRank로 평가됩니다. 피어 접속 및 CN-EN 네트워크 토폴로지는 [KIP-311](https://kips.kaia.io/KIPs/kip-311)을 따르며, 프록시 노드(PN) 역할은 폐지됩니다. [검증기 수명 주기](../nodes/core-cell/become-a-validator/validator-lifecycle.md)를 참조하십시오.

## 프라하

| ` `   | 카이로스                                       | 메인넷                                        |
| ----- | ------------------------------------------ | ------------------------------------------ |
| 날짜    | 2025년 6월 10일 10:26 / UTC+9 | 2025년 7월 17일 10:26 / UTC+9 |
| 블록 번호 | `#187,930,000`                             | `#190,670,000`                             |

### 요약

프라하 하드포크는 카이로스 테스트넷의 [v2.0.0 릴리스](https://github.com/kaiachain/kaia/releases/tag/v2.0.0)와 메인넷의 [v2.0.2 릴리스](https://github.com/kaiachain/kaia/releases/tag/v2.0.2)와 함께 도입되었습니다. EIP-2537에 따른 BLS12-381 사전 컴파일, EIP-2935에 따른 과거 블록해시 시스템 컨트랙트, EIP-7610에 따른 컨트랙트 생성 확인, EIP-7623 및 [KIP-223](https://kips.kaia.io/KIPs/kip-223), EIP-7702 및 [KIP-228](https://kips.kaia.io/KIPs/kip-228), [KIP-226](https://kips.kaia.io/KIPs/kip-226) 합의 유동성 기능을 소개합니다. 또한 토큰으로 가스 요금을 지불할 수 있는 가스 추상화 기능도 포함되어 있습니다.

## 카이아 전환

| ` `   | 카이로스                                       | 메인넷                                        |
| ----- | ------------------------------------------ | ------------------------------------------ |
| 날짜    | 2024년 6월 13일 10:13 / UTC+9 | 2024년 8월 29일 10:29 / UTC+9 |
| 블록 번호 | `#156,660,000`                             | `#162,900,480`                             |

### 요약

카이로스 테스트넷의 경우 [v1.0.0 릴리스](https://github.com/kaiachain/kaia/releases/tag/v1.0.0)와 메인넷의 경우 [v1.0.2 릴리스](https://github.com/kaiachain/kaia/releases/tag/v1.0.2)를 통해 카이아 트랜지션 하드포크가 도입되었습니다. 이번 하드포크는 클레이튼에서 카이아 블록체인으로의 전환을 의미합니다. 여기에는 [KIP-160](https://kips.kaia.io/KIPs/kip-160), EIP-1559와 유사한 [KIP-162](https://kips.kaia.io/KIPs/kip-162)에 따른 거래 우선순위 수수료(팁), [KIP-163](https://kips.kaia.io/KIPs/kip-163)에 설명된 검증자의 PublicDelegation 및 CnStakingV3 계약, 1블록으로 변경된 스테이킹 업데이트 간격이 포함됩니다.