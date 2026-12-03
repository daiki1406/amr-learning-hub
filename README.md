# AMR Engineering Learning Hub

AMRの機械設計・駆動系を深掘りし、制御・センサー・システムの全体像も学ぶためのPWA対応Webアプリです。

## GitHub Pagesで公開する
1. GitHubリポジトリの **Settings → Pages** を開きます。
2. **Build and deployment** の **Source** を **Deploy from a branch** にします。
3. Branchを **main**、Folderを **/(root)** にして **Save** します。
4. 数分後、https://daiki1406.github.io/amr-learning-hub/ にアクセスします。

## iPhoneでホーム画面に追加
1. iPhoneのSafariで公開URLを開きます。
2. 共有ボタンを押し、「ホーム画面に追加」を選択します。

## 学習データの追加
data/lessons.json の配列に新しいオブジェクトを追加します。
- id: 重複しない一意のID
- title: ページ名
- category: mechanical / drive / electrical / control / sensors / system
- depth: deep（深掘り）または overview（概要理解）
- sections: 解説セクション
- design_points: 設計時のチェックポイント
- related: 関連するページのID
- resources: 参考Webページ
- tags: 検索用キーワード

学習済みと「あとで読む」の状態は現在ブラウザ内に保存され、端末間同期はしません。同期機能はデータベース導入時に追加できます。
