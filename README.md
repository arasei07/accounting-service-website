# AILE ACCOUNTING

個人事業主・小規模企業向けの在宅経理代行を想定した架空サービスのデザインサンプル。トップ、会社紹介、お問い合わせの3ページがあります。

## 起動と編集

Node.js 22 以降で、このフォルダから `npm ci`、`npm run dev` を実行します。本番ビルドは `npm run build` です。

- サービス名、キャッチコピー、ページ本文、サービス、FAQ、事業概要、営業時間、Instagram URL、連絡先の表示設定は `src/content.ts` を編集します。事業概要の空欄は「正式情報掲載予定」になります。
- 写真は `public/images/` の JPEG を差し替え、ファイル名・代替テキストは `src/content.ts` を更新します。
- 各ページのHTMLにあるタイトル、説明文、OGPも、正式情報への差し替え時に見直してください。展示版は検索インデックスを抑止する noindex 設定です。
- 問い合わせフォームはブラウザ内の入力チェックとデモ表示まで実装しています。フォームの値を保存・送信しません。連絡先の表示設定やInstagram URLを入力しても、問い合わせ送信は有効になりません。

## 写真・フォント

- `hero.jpg` — 生成画像。明るい仕事机、ノートパソコン、帳簿資料、電卓を白・ネイビー系の自然光で撮った構図。
- `about.jpg` — 生成画像。窓の光が入るミーティング机で、二人が書類を確認する手元。
- 写真はいずれもOpenAIの画像生成ツールでこのサンプル用に制作し、JPEGに圧縮しました。実在の事業者や顧客の写真として使用しないでください。生成出力の扱いは [OpenAI利用規約](https://openai.com/policies/terms-of-use/) を参照してください。フォントはGoogle Fonts配信のInterとNoto Sans JPです。 [Google Fontsの利用条件](https://developers.google.com/fonts/faq)

## GitHub Pagesへの公開・更新

`npm run build -- --mode github-pages` で公開用のベースパスを設定した3ページを `dist/` に出力します。公開元はこのリポジトリの `gh-pages` ブランチ直下です。`main` のソースをコミット・pushしたあと、ビルド成果物を `gh-pages` の作業ツリーに同期し、ルートの空ファイル `.nojekyll` を残してコミット・pushしてください。`main` へのpushだけでは公開版は更新されません。

## 正式納品時に決めること

- 正式なサービス範囲、運営者、所在地、営業時間、問い合わせ先、承認済みの写真・文章を確定します。税務相談や申告などは本サンプルの提供対象に含めていません。
- 正式な問い合わせの送信先、処理・保管方法、プライバシー案内を確定後、サーバー側のチェックや迷惑送信対策を備えた外部フォームサービスなどを接続し、送信テストを実施します。
- CMSは未接続です。低コスト案はオープンソースのDecap CMSです。文章をCMSが編集できるJSONなどに移し、写真用のフィールドを設定すると、管理画面で差し替えられます。GitHubアカウントと対象リポジトリの編集権限、OAuth認証先、公開用ビルドの自動化が必要です。CMS本体のライセンス料は不要ですが、認証のホスティングや運用費は構成により異なります。 [Decap CMSのGitHub連携](https://decapcms.org/docs/github-backend/)
- デモの想定月額はGitHub Pagesと付属URLで0円です。実際に業務を受け付けるサイトは、商用利用が許可されるホスティングを選び、ドメイン・フォーム・CMS認証などの費用を契約前に見積もります。 [GitHub Pagesの利用条件](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features#pages)
