# PRスクリーンショット表示の試験

このドラフトは、既存のCIが生成する `screenshot.png` を、GyazoのPRコメントに加えて、GitHubのPull Request Artifactsで直接表示できるか検証するものです。アプリ、ワークフロー、トークン権限は変更しません。

1. このPRのActions実行から `screenshot` アーティファクトを取得し、現在のPRのHEADに対応することを確認する。
2. PNGのみを、外部URLやスクリプトを含まない固定HTMLに埋め込み、認証済みのGitHub REST APIでこのPRに登録する。
3. Pull Request Artifactsプレビューを有効にした状態で、画像が表示され、既存のスクリーンショットと同じ見た目であることを確認する。同名での更新も確認する。

この試験は表示の検証であり、Actionsでの自動投稿を検証するものではありません。試験のためにこのPRをマージする必要はありません。

[GitHub REST API: Pull request artifacts](https://docs.github.com/en/rest/pulls/artifacts)

追試: #179 のマージ後、このコミットのCIで Gyazo と PR Artifacts の両方にスクリーンショットが投稿されることを確認します。
