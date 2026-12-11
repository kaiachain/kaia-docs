# Become a Validator

## Overview <a id="overview"></a>

:::info Permissionless hardfork (Kaia v3.0)

From the Permissionless hardfork, validators join, pause, resume and leave the network through on-chain state transitions, without approval from the Kaia Team. The hardfork is active on Kairos from block `#233,366,400` and is scheduled on Mainnet at block `#237,081,600` (estimated Jan 7, 2027).

- [Validator Lifecycle](./validator-lifecycle.md) explains the states and the rules.
- [Validator Operations with kcn valops](./validator-operations.md) explains how to send the transitions from your node.

The portal pages in this section describe the flow before the hardfork (Permissionless Phase 1). For background, see the [Permissionless Implementation Overview](https://govforum.kaia.io/t/permissionless-implementation-overview/1218).

:::

Kaia provides the [Validator Management Portal](https://portal.kaia.io/validators) for registering and managing validator information. This guide walks you through how validators can join the Kaia network using the portal.

Because the information required for validator operation must be recorded in on-chain contracts, any validator can use the portal to send transactions that write or update that information. The portal also lets validators manage the staking contracts they own when onboarding a new validator to—or offboarding an existing validator from—the Kaia network.

The portal currently supports the following features.

![Portal home](/img/nodes/become-a-validator/image01.png)

- **Home**: main screen displaying the staking contracts deployed by the validator manager.
- **Deploy Staking Contract**: deploy a new staking contract.
- **Manage Staking**: modify information on a deployed staking contract.
- **Become a Validator**: onboard as a validator by registering a deployed staking contract.
- **Manage Validator**: modify information for an onboarded validator.
- **Pending Requests**: administrative screen used by the Kaia Team.

:::note

All of the features above are also supported on testnet. We recommend performing any test operations on testnet first.

:::

## What You'll Do <a id="what-youll-do"></a>

The onboarding flow is covered in the following pages, in order:

1. [Prerequisites](./prerequisites.md) — connect a validator manager wallet (Safe Wallet recommended) and prepare the required accounts.
2. [Validator Onboarding](./onboarding.md) — deploy and initialize your staking contract, then submit an onboarding request.
3. [Managing Staking Contracts](./manage-staking.md) — update admins, stake/unstake KAIA, change reward address, manage multisig, and more.
4. [Managing Validator Information](./manage-validator.md) — transfer the manager account, request offboarding, and manage auxiliary staking contracts.
5. [Validator Lifecycle](./validator-lifecycle.md) — the validator states and the rules for moving between them from Kaia v3.0.
6. [Validator Operations with kcn valops](./validator-operations.md) — prepare keys and send lifecycle transactions from your node.

## Related Resources <a id="related-resources"></a>

- [Safe Wallet User Guide](../../../build/wallets/safe-wallet/safe-wallet.md)
- [KIP-277: Self Validator Registration](https://kips.kaia.io/KIPs/kip-277)
- [KIP-286: Permissionless Validator Lifecycle](https://kips.kaia.io/KIPs/kip-286)
- [KIP-290](https://kips.kaia.io/KIPs/kip-290) and [KIP-227](https://kips.kaia.io/KIPs/kip-227)
- [KIP-163: Redelegation](https://kips.kaia.io/KIPs/kip-163)
