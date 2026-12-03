# AMR Engineering Learning Hub

AMRの機械設計・駆動系を基礎から設計計算まで学び、制御・センサー・システムとの境界も確認できるPWAです。

## GitHub Pagesで公開する

1. GitHubリポジトリの **Settings → Pages** を開きます。
2. **Build and deployment** の **Source** を **Deploy from a branch** にします。
3. Branchを **main**、Folderを **/(root)** にして **Save** します。
4. 数分後、https://daiki1406.github.io/amr-learning-hub/ にアクセスします。

## iPhoneでホーム画面に追加

1. iPhoneのSafariで公開URLを開きます。
2. 共有ボタンを押し、「ホーム画面に追加」を選択します。

## 教材データ（スキーマ v2）

`data/lessons.json` は教材の配列です。各項目に `schema_version`、一意な `id`、`title`、`category`、`depth`、`summary`、`minutes`、`sections`、`figure`、`design_points`、`failures`、`related`、`resources`、`tags` を記録します。各セクションは `heading` と `body` を持ち、計算式を示す場合は `equation.formula` と `equation.variables` を追加できます。

図は `assets/figures/` 内の教材用自作SVGです。第三者の写真・図版はコピーしていません。`figure` の `src`、`alt`、`caption`、`sourceLabel`、`sourceUrl` に図の場所、代替テキスト、説明、出典情報を記録します。外部資料は `resources` にラベルとURLを追加してください。数値例は仮定を明記した説明用で、実機の設計値ではありません。実設計では床・荷重・デューティ・製品条件で再計算し、適用する規格や安全要求を個別に確認します。

計算式・座標・パラメータの追加説明には、ROS 2の[差動駆動コントローラー資料](https://control.ros.org/rolling/doc/ros2_controllers/diff_drive_controller/doc/userdoc.html)、[REP 105 座標フレーム](https://www.ros.org/reps/rep-0105.html)、Oriental Motorの[モーター選定資料](https://qa.orientalmotor.com/technology/motor-sizing-calculations.html)も参照できます。特定の制御ソフトや製品の設定例は、そのバージョンの公式資料で再確認してください。

学習済みと「あとで読む」の状態はブラウザー内に保存され、端末間では同期しません。
