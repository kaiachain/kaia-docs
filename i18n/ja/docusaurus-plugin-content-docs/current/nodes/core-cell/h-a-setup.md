# 高可用性の設定

コアセルを効率的に運用するためには、CNを高可用性に設定することが重要です。推奨される高可用性スキームは、コアセルが物理インフラ上に配置されるかクラウドインフラ上に配置されるかによって異なる。

## Active-Standby (recommended for bare-metal) <a id="active-standby-recommended-for-bare-metal"></a>

この構成では、2台のCNノードがアクティブ・スタンバイ構成で設置される。通常動作時、アクティブノードはブロック生成に参加し、スタンバイノードはネットワークからのチェーンデータの同期のみを行う。この構成により、アクティブ・ノードに障害が発生した場合でも、スタンバイCNノードがチェーンデータのフレッシュなコピーを持つことが保証される。

### セットアップ<a id="setup"></a>

1. アクティブなCNの `nodekey` のバックアップを作成する。
2. スタンバイCNを設置する。以外はアクティブCNと同じ構成である：
   - スタンバイでは別の `nodekey` を使用する。
   - `static-nodes.json` のエントリは不要です。 Kaia v3.0 以降、CN は静的なピアリストではなく、アドレス帳へのオンチェーン登録に基づいて CN ネットワークに受け入れられます。スタンバイの `nodekey` は登録されていないため、他の CN はこれを CN ピアとして受け入れず、EN を通じてブロックを同期しています。
   - 必要に応じて、ご自身が運用しているENのアドレスを `$DATA_DIR/static-nodes.json` に追加し、スタンバイ側のノードが同期を行う固定ピアを指定してください。

### フェイルオーバー<a id="failover"></a>

1. スタンバイCNを停止する： `sudo systemctl stop kcnd`
2. スタンバイの `nodekey` を故障したアクティブCNの `nodekey` に置き換える。
3. アクティブCNのIPアドレスをスタンバイCNに再割り当てする。
4. スタンバイCNを起動し、ネットワークと同期していることを確認する：sudo systemctl start kcnd\`

## Machine Image & Snapshot (recommended for cloud) <a id="machine-image-snapshot-recommended-for-cloud"></a>

クラウド・インフラストラクチャでは、運用者は故障したノードをより迅速に交換できるため、2つ目のスタンバイCNを運用する必要はない。その代わり、新しいCNを迅速にプロビジョニングし、チェーンデータの最新コピーを提供できるようにすれば十分である。

正確な用語や手順は、クラウド環境によって異なる場合がある。 The procedure below is based on AWS (specifically EC2 and EBS), but can be adapted for other cloud platforms.

### セットアップ<a id="setup"></a>

1. アクティブなCNの `nodekey` のバックアップを作成する。
2. Each time the CN configuration or software is updated, create a machine image (e.g. AMI). DATA_DIR\`を含むボリュームはこのイメージに含めないでください。

### フェイルオーバー<a id="failover"></a>

チェーンデータのスナップショットを取得するには、ご自身が運用しているENをご利用ください：

1. EN に接続し、kend を停止してください：`sudo systemctl stop kend`。データの整合性を確保するためには、まずkendを停止することが重要です。
2. AWSコンソールを使用して、ENの`DATA_DIR`が含まれているボリュームのスナップショットを作成してください。
3. kend を起動します：`sudo systemctl start kend`

ベースCNイメージとchaindataイメージを使って新しいCNを作成する：

1. Create an instance using the CN image (created in "Setup" above).
2. ENの`$DATA_DIR `のスナップショットから作成されたボリュームをマウントしてください。
3. `$DATA_DIR/klay/chaindata` を除くすべてのファイルをボリュームから削除する。 `kcnd.conf`に設定されている`DATA_DIR`がchaindataのあるディレクトリと一致していることを確認する。ディレクトリ名が異なる場合は、リネームする必要があるかもしれない。
4. 失敗した CN の `nodekey` を `$DATA_DIR/klay/nodekey` にコピーする。
5. 障害が発生したCNのIPアドレスを代替CNに再割り当てする。
6. kcndを起動する：`sudo systemctl start kcnd` です。
7. CNがネットワークと同期していることを確認する。
