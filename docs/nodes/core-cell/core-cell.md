# Core Cell

## Intended Audience  <a id="intended-audience"></a>

- Core Cell Operators
- If your interest is in making and running Blockchain Applications on Kaia, you don't need to maintain a Core Cell. You need to run an [Endpoint Node](../endpoint-node/endpoint-node.md) instead to make your application interact with Kaia network. 


## Core Cell Overview <a id="core-cell-overview"></a>

Core Cell (CC) is an entity that is participating in the consensus process, and is in charge of executing transactions and generating blocks.
A Kaia Core Cell (CC) runs a Consensus Node (CN), which participates in the block generation process.

A CN connects to the other CNs of the network to perform consensus. Since Kaia v3.0, a CN also accepts connections from Endpoint Nodes (ENs) directly: it receives transaction requests from them and propagates blocks to them. By default a CN reserves 3 connection slots for ENs.

![Core Cell Overview](/img/nodes/cc_overview.png)

| Name | Description | Network Security | Quantity |
| :--- | :--- | :--- | :--- |
| CN | - A node that creates a new block with other CNs. <br/>- It receives transactions from ENs and propagates the created blocks to them. | - It connects to every other CN that is a candidate or validator, as recorded on-chain in AddressBookV2. <br/>- Its P2P port accepts connections from ENs. | 1 unit. A standby CN is recommended for high availability. |

:::note

Before Kaia v3.0, a Core Cell also had two or more Proxy Nodes (PNs) between its CN and the ENs. The PN role is retired. See [Proxy Node (PN)](../retired/proxy-node.md).

:::
