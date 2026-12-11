# Validator Lifecycle

From the Permissionless hardfork (Kaia v3.0), a validator joins, pauses, resumes and leaves the network through on-chain state transitions. The Kaia Team no longer adds or removes validators by hand. The rules are defined in [KIP-286](https://kips.kaia.io/KIPs/kip-286), and the state of each node is recorded in the AddressBookV2 system contract ([KIP-290](https://kips.kaia.io/KIPs/kip-290)).

| Network | Permissionless hardfork block | Release |
| :--- | :--- | :--- |
| Kairos | `#233,366,400` (Nov 18, 2026) | [v3.0.0](https://github.com/kaiachain/kaia/releases/tag/v3.0.0) |
| Mainnet | `#237,081,600` (estimated Jan 7, 2027) | [v3.0.1](https://github.com/kaiachain/kaia/releases/tag/v3.0.1) |

This page explains the states and the rules. To send the transitions from your node, see [Validator Operations with kcn valops](./validator-operations.md).

## States <a id="states"></a>

A node is in one of nine states.

| Group | State | Meaning |
| :--- | :--- | :--- |
| Registration | Unknown | Not registered. |
| Registration | Registered | Registered in AddressBookV2. Not a candidate yet. |
| Candidate | CandReady | Has signaled that it is ready for VRank testing at the next epoch. |
| Candidate | CandTesting | Under VRank testing, to prove that its infrastructure is reliable. |
| Validator | ValActive | In the top 50 by stake. Participates in consensus and earns rewards. |
| Validator | ValReady | Has signaled that it is ready to become ValActive. Waits for a top 50 position. |
| Validator | ValInactive | Does not participate in consensus. Must signal readiness or leave before the idle timeout. |
| Validator | ValPaused | In maintenance or recovery. Either requested by the validator or forced by a minor VRank violation. |
| Validator | ValExiting | Leaving the active set. Becomes ValInactive at the next epoch. |

Only ValActive validators participate in consensus and receive rewards.

## How a node moves between states <a id="how-a-node-moves-between-states"></a>

A transition happens in one of two ways:

- **Your transaction.** The node operator sends a transaction, for example with [`kcn valops`](./validator-operations.md). It takes effect from the next block.
- **Automatically.** The network applies the transition, either at the first block of an epoch or at any block when a rule is broken or a timeout is reached.

An epoch is 86,400 blocks, which is about one day at one block per second.

### Joining <a id="joining"></a>

1. **Register** the node in AddressBookV2 (Unknown → Registered).
2. **Signal readiness** as a candidate (Registered → CandReady). The node needs at least the minimum stake. At most 3 nodes can be in CandReady at the same time, and the total number of candidates and validators cannot exceed 100.
3. At the next epoch the node **starts VRank testing** (CandReady → CandTesting). If its stake is below the minimum at that point, it goes back to Registered.
4. At the following epoch the test is evaluated:
   - Passed and in the top 50 by stake: the node becomes **ValActive**.
   - Passed but below the top 50: the node becomes **ValInactive**.
   - Failed: the node goes back to **Registered**.

### Staying in the active set <a id="staying-in-the-active-set"></a>

At every epoch, the ValActive, ValReady and ValPaused validators and the candidates that passed testing compete for 50 slots by stake.

- A **ValReady** validator in the top 50 becomes ValActive.
- A **ValActive** validator stays ValActive while it is in the top 50.
- A **ValPaused** validator in the top 50 stays paused. It must resume by itself.
- A validator outside the top 50, or below the minimum stake, becomes **ValInactive**.

A ValInactive validator that wants to compete again must stake enough and signal readiness (ValInactive → ValReady). It can cancel this at any time (ValReady → ValInactive).

Stake is counted as effective stake: the staked amount minus the amount being unstaked ([KIP-290](https://kips.kaia.io/KIPs/kip-290)).

### Maintenance <a id="maintenance"></a>

A ValActive validator can pause itself for maintenance (ValActive → ValPaused) and resume when it is done (ValPaused → ValActive). Both take effect from the next block.

- The number of validators that can be paused at the same time is limited, so a pause request can be rejected.
- A validator that stays paused longer than the pause timeout becomes ValInactive.

### Leaving <a id="leaving"></a>

1. A ValActive or ValPaused validator **requests to exit** (→ ValExiting). The number of validators that can exit in the same epoch is limited.
2. At the next epoch it becomes **ValInactive**.
3. A ValInactive validator can **offboard** (ValInactive → Registered).

A Registered node can then be removed from AddressBookV2 (Registered → Unknown).

## Penalties and timeouts <a id="penalties-and-timeouts"></a>

VRank ([KIP-227](https://kips.kaia.io/KIPs/kip-227)) scores validators. The lifecycle uses two scores:

- **Proposal failure score (PFS)**, for ValActive validators that fail to propose blocks.
- **Candidate failure score (CFS)**, for candidates during testing.

| What happens | Result |
| :--- | :--- |
| A candidate's CFS reaches the threshold (300) during testing | CandTesting → Registered at the next epoch |
| Minor violation: a ValActive validator's PFS is above 0 but below the threshold (2) | ValActive → ValPaused |
| Severe violation: a ValActive validator's PFS reaches the threshold (2) | ValActive → ValExiting |
| A ValActive or ValPaused validator's stake falls below the minimum | → ValExiting. At an epoch block it becomes ValInactive directly |
| A ValReady validator's stake falls below the minimum | ValReady → ValInactive |
| A validator stays in ValPaused longer than the pause timeout | ValPaused → ValInactive |
| A validator stays in ValInactive or ValReady longer than the idle timeout | → Registered |

Notes:

- Forced pauses and exits are limited by the same slot limits as voluntary ones, and they are not applied when they would leave too few ValActive validators for consensus.
- The idle timer adds up the time in ValInactive and ValReady. Moving between these two states does not reset it. It resets only when the validator becomes ValActive or Registered.
- A node that returns to Registered must go through candidate testing again to become a validator.

## Parameters <a id="parameters"></a>

The values below are the ones given in KIP-286. The values enforced on each network are set on-chain.

| Parameter | Value | Meaning |
| :--- | :--- | :--- |
| Minimum stake | 5,000,000 KAIA | Stake needed to become a candidate and to stay in the validator set |
| Active validators | 50 | Maximum number of ValActive and ValPaused validators |
| Maximum nodes | 100 | Maximum number of candidates and validators in total |
| CandReady slots | 3 | Maximum number of nodes in CandReady |
| Epoch | 86,400 blocks | Interval for VRank evaluation and for the top 50 competition |
| Pause timeout | 8 hours | Maximum time in ValPaused |
| Idle timeout | 30 days | Maximum total time in ValInactive and ValReady |
| PFS threshold | 2 | PFS at which a violation is severe |
| CFS threshold | 300 | CFS at which a candidate fails testing |

## What changed for existing operators <a id="what-changed-for-existing-operators"></a>

- **Committee.** The committee for a block is every ValActive validator that is not suspended. The `istanbul.committeesize` governance parameter is ignored.
- **Governance votes.** `governance_vote` rejects `governance.addvalidator`, `governance.removevalidator` and `istanbul.committeesize`.
- **Staking information.** `kaia_getStakingInfo` and `governance_getStakingInfo` list only the validators that receive the staking reward of the block (the ValActive validators), and the amounts are effective stakes.
- **Network.** A CN is accepted by other CNs based on its state in AddressBookV2, and the Proxy Node is retired. See [Network Configuration](../network-configuration.md) and [Retired](../../retired/retired.md).

## Checking state and scores <a id="checking-state-and-scores"></a>

- `kaia_getNodesByState` returns the nodes in AddressBookV2 at a block, filtered by state.
- `governance_getPFS` and `governance_getCFS` return the VRank proposal failure and candidate failure scores.
- [`kcn valops`](./validator-operations.md) prints the state of your node after each command.
