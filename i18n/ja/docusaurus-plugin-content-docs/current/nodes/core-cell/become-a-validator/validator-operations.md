# kcn valops によるバリデーターの運用

Kaia v3.0 以降、`kcn` バイナリには `kcn valops` サブコマンドが含まれています。これらは、お使いのノードの[バリデーターのライフサイクル](./validator-lifecycle.md)に関するトランザクションをAddressBookV2コントラクトに送信し、登録に必要な鍵の準備をお手伝いします。

```
kcn valops <command> [flags]
```

:::note

ライフサイクルコマンドはノードキーで署名されています。これは、AddressBookV2が当該ノードID自体からのみこれらのコマンドを受け付けるためです。ノードキーアドレスからガス代が支払われますので、そのアドレスには少額のKAIA残高を残しておいてください。

:::

## ライフサイクルコマンド<a id="lifecycle-commands"></a>

| コマンド                | 移行                                   | どのような場合に使うか                                     |
| :------------------ | :----------------------------------- | :---------------------------------------------- |
| `ready-candidate`   | 登録済み → CandReady                     | 登録とステーキングが完了しており、次のエポックからVRankのテストを開始したいと考えています |
| `unready-candidate` | CandReady → 登録済み                     | テスト開始前にキャンセルしてください                              |
| `ready-validator`   | ValInactive → ValReady               | 次のエポックでトップ50入りを目指しましょう                          |
| `unready-validator` | ValReady → ValInactive               | 準備完了信号を解除してください                                 |
| `pause`             | ValActive → ValPaused                | メンテナンス前                                         |
| `履歴書`               | ValPaused → ValActive                | メンテナンス終了後                                       |
| `exit`              | ValActive または ValPaused → ValExiting | バリデータセットをそのままにしておいてください                         |
| `オフボード`             | ValInactive → 登録済み                   | ノードが終了した後、そのノードをオフボードにしてください                    |

CNホストでコマンドを実行してください：

```sh
# Package (rpm) installation: uses /var/kcnd/data
kcn valops ready-candidate

# Archive (tar) installation: pass DATA_DIR from conf/kcnd.conf
kcn valops ready-candidate --datadir /data/kcnd
```

### 国旗<a id="flags"></a>

| 旗               | デフォルト                | 説明                                                                                                   |
| :-------------- | :------------------- | :--------------------------------------------------------------------------------------------------- |
| `--datadir`     | `/var/kcnd/data`     | ノードのデータディレクトリ。ノードキーは、存在する場合、`<datadir>/nodekey` から読み込まれ、存在しない場合は `<datadir>/klay/nodekey` から読み込まれます。 |
| `--endpoint`    | `<datadir>/klay.ipc` | 送信に使用するRPCエンドポイント（HTTP、WS、またはIPC）                                                                    |
| `--private-key` |                      | ノードの鍵ファイルの代わりに使用される、16進数でエンコードされた秘密鍵                                                                 |
| `--timeout`     | `2m`                 | 取引の領収書が届くまでどれくらいかかりますか                                                                               |

ノードキーファイルを使用することをお勧めします。 `--private-key` オプションで指定された鍵は、コマンドの実行中はシェルの履歴に残り、プロセス一覧にも表示されます。

### このコマンドの機能<a id="what-the-command-does"></a>

1. 送信しようとしている内容（メソッド、エンドポイント、チェーンID、送信者、ノードID）を出力します。
2. `eth_call` を使用してトランザクションを確認し、送信者がガス代を支払えるかどうかを確認します。いずれかのチェックに失敗した場合、何も送信されません。
3. トランザクションを送信し、受領の確認を待ちます。
4. AddressBookV2 からノードの状態を読み取り、それを表示します。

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

### 注目すべき点<a id="things-to-watch"></a>

- **エポックブロックの終了が近づいています。** `ready-candidate` および `ready-validator` は、次のエポックブロックまで残り5分を切った際に警告を表示します。そのブロックの後にそのトランザクションが含まれている場合、その変更は1エポック後に有効になります。
- **アイドルタイムアウト。** ノードがアクティブになる予定のエポックブロックよりも前に、そのノードのアイドルタイムアウトが到来した場合、`ready-validator` は警告を出します。その後、そのノードは「登録済み」となり、再度 `ready-candidate` を経由する必要があります。
- **保留中のトランザクション。** v3.0.1 以降、送信者がエンドポイントノードにすでに保留中のトランザクションを持っている場合、このコマンドは送信を拒否します。再試行する前に、前回の取引の領収書をご確認ください。
- **ピアが存在しません。** v3.0.1 以降、エンドポイントノードにピアが存在しない場合、このコマンドは警告を表示します。接続済みのノードを経由して送信するには、`--endpoint` を使用してください。
- **受信確認がありません。** `--timeout` 以内に受信確認が届かない場合、結果は不明となります。再度送信する前に、トランザクションのハッシュをご確認ください。
- **スロットの制限。** すでに一時停止中または終了中のバリデーターが多すぎる場合、`pause` および `exit` が拒否されることがあります。[バリデータライフサイクル](./validator-lifecycle.md#maintenance)をご覧ください。

## 鍵の準備<a id="preparing-keys"></a>

これら2つのコマンドはオフラインでも動作します。彼らは取引を送信しません。

### generate-keys<a id="generate-keys"></a>

```sh
kcn valops generate-keys --datadir /var/kcnd/data
```

`generate-keys` は、`<datadir>/klay` にあるオンボーディング用のキーセットを作成します。ファイルを上書きすることは決してありません。すでに実行済みのノードの既存のキーは再利用され、不足しているファイルのみが作成されます。

| キー                | 役割                                        |
| :---------------- | :---------------------------------------- |
| `nodekey`         | ノード識別子（P2P）およびノードID。ライフサイクル取引に署名します       |
| `bls-nodekey`     | コンセンサスBLSキー。その公開鍵と所有権の証明は、ノードに登録されています    |
| `マネージャー`          | ステーキング契約を展開し、ステーキングを行い、ノードを登録します          |
| `cnstaking-owner` | ステーキング契約の所有者                              |
| `有権者`             | オンチェーンガバナンスにおける投票者の住所                     |
| `報酬`              | 報酬の受け取り先アドレス。「パブリック委任」が有効になっている場合は使用されません |
| `mev-reward`      | MEVオークション契約の報酬受領者                         |

`nodekey` および `bls-nodekey` は、ノードがこれらを直接読み込むため、生の16進数として保存されます。その他の鍵は、`<datadir>/klay/operator-keys/` 配下に暗号化されたキーストアとして保存されており、それぞれの隣にはランダムなパスワードが記載された `.pass` ファイルがあります。このディレクトリをバックアップし、アクセス権を制限してください。

:::warning

もし `generate-keys` が、すでに実行済みのノード上で新しい `nodekey` を作成したと報告した場合は、そのノードの ID が変更されたことになります。 `--datadir` がノードのデータディレクトリを指していることを確認してください。

:::

### sign-create-node<a id="sign-create-node"></a>

```sh
kcn valops sign-create-node --datadir /var/kcnd/data --chain-id 8217 \
  --manager 0x1111... --staking-contract 0x2222...
```

AddressBookV2 への登録（`createNode`）には、ノード ID の所有権を証明する署名が必要です。 `sign-create-node` は、そのノードキーを使用してノードを作成します。

| 旗                    | 説明                                         |
| :------------------- | :----------------------------------------- |
| `--chain-id`         | ネットワークのチェーンID（メインネットは8217、カイロスは1001）       |
| `--manager`          | `createNode` を送信するアドレスです。そのノードのマネージャーとなります |
| `--staking-contract` | プルーフに紐付けられたステーキング契約のアドレス                   |
| `--node-id`          | 任意です。予想されるノードIDです。署名鍵と一致しない場合、コマンドは失敗します   |

署名は標準出力（stdout）に表示されます。 `createNode` は、同じステーキング契約を持つ `--manager` アドレスから送信する必要があります。そうしないと、トランザクションはリバートされます。

## サスペンダーのコマンド<a id="suspender-commands"></a>

`suspend-validator` および `unsuspend-validator` は、バリデータを一時停止および一時停止解除します。 AddressBookV2 で「suspender」ロールを保持しているアカウントのみが、これらを実行できます。バリデーターのオペレーターは、これらのコマンドを必要としません。
