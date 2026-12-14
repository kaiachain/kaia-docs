# Network Configuration

A Core Cell can be made up of:

* multiple subnets (recommended)
* a single subnet

## A Core Cell with Multiple Subnets <a id="a-core-cell-with-multiple-subnets"></a>

It is recommended to keep the CN servers and the servers used to manage them in separate subnets. This design of the subnet has more advantages on the security.

The two-layer subnet consists of the following:

* CN Subnet
* Management (Mgmt) Subnet

:::note

Before Kaia v3.0, a Core Cell also had a PN Subnet between the CN Subnet and the Internet. The Proxy Node role is retired, and ENs now connect to CNs directly. For the old layout, see [Proxy Node (PN)](../retired/proxy-node.md#network-layout-with-a-pn-subnet).

:::

### CN Subnet <a id="cn-subnet"></a>

A CN Subnet consists of CN servers in Core Cells. The working CN in a Core Cell is only one, but spare one should be prepared for high availability.

A CN connects to the following nodes:

* Every other CN that is a candidate or validator. CNs find each other through the bootnodes and admit each other based on the on-chain validator state in AddressBookV2, not on a fixed IP list.
* ENs, which connect to the CN directly to send transactions and receive blocks. By default a CN reserves 3 connection slots for ENs.
* Core Cell Management Servers (Mgmt, Monitoring)

For this reason the P2P ports of the CN, 32323 and 32324, must be reachable from the Internet over both TCP and UDP. 32323 is the default Kaia P2P port. 32324 is the second channel: multichannel is enabled by default (`MULTICHANNEL=1` in `kcnd.conf`) and uses `PORT + 1`. Furthermore, it is necessary to open other ports for the Mgmt Subnet, such as SSH (22) and the monitoring port (61001).

![CN Subnet](/img/nodes/cc_cn_subnet.png)

| Origin Subnet | Target Subnet | Ingress | Egress |
| :--- | :--- | :--- | :--- |
| CN Subnet | Mgmt Subnet | SSH: 22, Monitoring: 61001 | All |
| CN Subnet | Public (Internet) | P2P (tcp, udp): 32323, 32324 | All |

### Mgmt Subnet <a id="mgmt-subnet"></a>

A Mgmt Subnet is a gateway subnet for the operator to enter into the Core Cell nodes through ssh. A VPN server may be necessary to make the connection together with a monitoring server and a management server installed with a tool to manage the Core Cell nodes.

![Management Subnet](/img/nodes/cc_mgmt_subnet.png)

| Origin Subnet | Target Subnet | Ingress | Egress |
| :--- | :--- | :--- | :--- |
| Mgmt Subnet | CN Subnet | All | All |
| Mgmt Subnet | Public (Internet) | VPN (tcp): 443, VPN (udp): 1194 | All |

## A Core Cell with a Single Subnet <a id="a-core-cell-with-a-single-subnet"></a>

A single subnet of a Core Cell is built for the development/test purpose or under the difficult circumstances to create multiple subnets.

All nodes are setup under a single CC subnet. Firewall setup is also necessary for the CN to connect to other CNs and to accept ENs using the P2P ports (32323 and 32324) over TCP and UDP. Additionally, an optional VPN and monitoring servers are required to be managed remotely.

![CC with a Single Subnet](/img/nodes/cc_one_subnet.png)
