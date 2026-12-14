# Validator Operations with kcn valops

From Kaia v3.0, the `kcn` binary includes the `kcn valops` subcommands. They send the [validator lifecycle](./validator-lifecycle.md) transactions of your node to the AddressBookV2 contract, and they help you prepare keys for registration.

```
kcn valops <command> [flags]
```

:::note

The lifecycle commands are signed with the node key, because AddressBookV2 only accepts them from the node ID itself. The node key address pays the gas, so keep a small KAIA balance on it.

:::

## Lifecycle commands <a id="lifecycle-commands"></a>

| Command | Transition | When to use it |
| :--- | :--- | :--- |
| `ready-candidate` | Registered → CandReady | You are registered and staked, and want to start VRank testing at the next epoch |
| `unready-candidate` | CandReady → Registered | Cancel before testing starts |
| `ready-validator` | ValInactive → ValReady | Compete for a top 50 position at the next epoch |
| `unready-validator` | ValReady → ValInactive | Cancel the readiness signal |
| `pause` | ValActive → ValPaused | Before maintenance |
| `resume` | ValPaused → ValActive | After maintenance |
| `exit` | ValActive or ValPaused → ValExiting | Leave the validator set |
| `offboard` | ValInactive → Registered | Offboard the node after it has exited |

Run a command on the CN host:

```sh
# Package (rpm) installation: uses /var/kcnd/data
kcn valops ready-candidate

# Archive (tar) installation: pass DATA_DIR from conf/kcnd.conf
kcn valops ready-candidate --datadir /data/kcnd
```

### Flags <a id="flags"></a>

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--datadir` | `/var/kcnd/data` | Node data directory. The node key is read from `<datadir>/nodekey` if it exists, otherwise from `<datadir>/klay/nodekey` |
| `--endpoint` | `<datadir>/klay.ipc` | RPC endpoint to send through (HTTP, WS or IPC) |
| `--private-key` | | Hex-encoded private key, used instead of the node key file |
| `--timeout` | `2m` | How long to wait for the transaction receipt |

Prefer the node key file. A key passed with `--private-key` stays in the shell history and is visible in process listings while the command runs.

### What the command does <a id="what-the-command-does"></a>

1. It prints what it is about to send: the method, endpoint, chain ID, sender and node ID.
2. It checks the transaction with `eth_call` and checks that the sender can pay the gas. If either check fails, nothing is sent.
3. It sends the transaction and waits for the receipt.
4. It reads the node's state from AddressBookV2 and prints it.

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

### Things to watch <a id="things-to-watch"></a>

- **Close to the epoch block.** `ready-candidate` and `ready-validator` warn when less than 5 minutes are left before the next epoch block. If the transaction is included after that block, the transition takes effect one epoch later.
- **Idle timeout.** `ready-validator` warns when the node's idle timeout comes before the epoch block at which it would become active. The node then becomes Registered and must go through `ready-candidate` again.
- **Pending transaction.** From v3.0.1, the command refuses to send when the sender already has a pending transaction at the endpoint node. Check the receipt of the earlier transaction before you retry.
- **No peers.** From v3.0.1, the command warns when the endpoint node has no peers. Use `--endpoint` to send through a connected node.
- **No receipt.** If no receipt arrives within `--timeout`, the outcome is unknown. Check the transaction hash before you send again.
- **Slot limits.** `pause` and `exit` can be rejected when too many validators are already paused or exiting. See [Validator Lifecycle](./validator-lifecycle.md#maintenance).

## Preparing keys <a id="preparing-keys"></a>

These two commands work offline. They do not send a transaction.

### generate-keys <a id="generate-keys"></a>

```sh
kcn valops generate-keys --datadir /var/kcnd/data
```

`generate-keys` creates the key set for onboarding under `<datadir>/klay`. It never overwrites a file. Existing keys of a node that has already run are reused, and only missing files are created.

| Key | Role |
| :--- | :--- |
| `nodekey` | Node identity (P2P) and node ID. Signs the lifecycle transactions |
| `bls-nodekey` | Consensus BLS key. Its public key and proof of possession are registered with the node |
| `manager` | Deploys the staking contract, stakes, and registers the node |
| `cnstaking-owner` | Owner of the staking contract |
| `voter` | Voter address for on-chain governance |
| `reward` | Reward address. Not used when Public Delegation is enabled |
| `mev-reward` | Reward recipient for the MEV auction contract |

`nodekey` and `bls-nodekey` are stored as raw hex, because the node loads them directly. The other keys are stored as encrypted keystores under `<datadir>/klay/operator-keys/`, each with a random password in a `.pass` file next to it. Back up this directory and restrict access to it.

:::warning

If `generate-keys` reports that it created a new `nodekey` on a node that has already run, the node ID has changed. Check that `--datadir` points to the node's data directory.

:::

### sign-create-node <a id="sign-create-node"></a>

```sh
kcn valops sign-create-node --datadir /var/kcnd/data --chain-id 8217 \
  --manager 0x1111... --staking-contract 0x2222...
```

Registration in AddressBookV2 (`createNode`) requires a signature that proves ownership of the node ID. `sign-create-node` creates it with the node key.

| Flag | Description |
| :--- | :--- |
| `--chain-id` | Chain ID of the network (8217 for Mainnet, 1001 for Kairos) |
| `--manager` | Address that will send `createNode`. It becomes the node's manager |
| `--staking-contract` | Address of the staking contract bound into the proof |
| `--node-id` | Optional. Expected node ID. The command fails if it does not match the signing key |

The signature is printed on stdout. `createNode` must be sent from the `--manager` address with the same staking contract, or it reverts.

## Suspender commands <a id="suspender-commands"></a>

`suspend-validator` and `unsuspend-validator` suspend and unsuspend a validator. Only an account that holds the suspender role in AddressBookV2 can run them. Validator operators do not need these commands.
