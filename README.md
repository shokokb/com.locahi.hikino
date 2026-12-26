# 相談支援事業所 ひきのー｜LOKAHI

相談支援事業所 ひきのー（LOKAHI）の公式サイトです。Astro で構築し、Firebase Hosting で公開しています。お知らせ記事は microCMS の API 連携で管理し、お問い合わせフォームは Cloud Functions for Firebase（v2）と Resend を利用して送信します。

## 事業者様に決めていただくこと・今後実施すること

### 掲載内容・確認事項

- [ ] **文言・画像等のデザイン調整**：どんな項目を表示したいかなどを決めます（現在の画像はAIで作成しており、著作権等の侵害はありません）。
- [ ] **事業所情報の最終照合**：法人名・事業所番号・住所・電話番号・営業時間・サービス提供地域などが、行政への届出内容と一致しているか確認します。
- [ ] **プライバシー・掲載指針の確認**：写真（スタッフ・利用者等）を追加する場合の掲載許可や、個人情報保護方針・重要事項・各種指針（虐待防止等）の記載漏れがないか確認します。
- [ ] **実機での表示確認**：事業者様のスマートフォン・PCでの見た目や、LINE等でURLを共有した際のプレビュー表示に問題がないか確認します。

### アカウント・移管・検索登録

- [x] **貴所Googleアカウントの用意**：Firebase・Search Console・Googleビジネスプロフィールの管理をまとめるための事業所用アカウント（共有または代表アドレス推奨）を用意します。
- [ ] **公開サーバー（Firebase）の移管**：所有者の変更および請求先（Blazeプラン）の確認を行います。
  - ※ Cloud Functions（メールフォーム）の利用には **Blaze（従量課金）プラン** が必要ですが、小規模サイトであれば通常は**無料枠内で利用可能**です。意図しない課金を防ぐため、予算アラートの設定を推奨します。
- [ ] **お問い合わせフォームの送信先の変更**：Resend のアカウント移管／ドメイン認証を行い、送信先を事業所のメール宛に変更します。
- [ ] **お知らせ（microCMS）の移管**：オーナー変更／移植を行います。
- [ ] **Google Search Console 登録**：Google検索に反映させるための登録・サイトマップ送信を行います。
- [ ] **Google ビジネスプロフィール登録**：Googleマップや検索結果に住所・営業時間・電話番号を表示させるための登録を行います。
- [ ] **【任意】カスタムドメインの取得**：独自ドメイン（例：lokahi.co.jp 等）を取得する場合に実施します。

### 運用体制の確認

- [ ] **問い合わせ先・緊急連絡ルートの確認**：サイト記載の連絡先が日常的に確認されているか、およびサイト不具合時の連絡先（引き継ぎ方針含む）を共有します。

---

## 技術者用

### 技術スタック

- **フレームワーク**: Astro
- **ホスティング**: Firebase Hosting
- **ヘッドレスCMS**: microCMS（お知らせ管理）
- **メールフォーム**: Cloud Functions for Firebase※（v2 / JavaScript） + Resend API　※Blaze プラン／無料枠内で利用可能
- **シークレット管理**: Google Cloud Secret Manager（`RESEND_API_KEY`）
- **サイトマップ**: `@astrojs/sitemap`

### プロジェクト構成

```text
/
├── docs/                # 運用・引き継ぎドキュメント
│   ├── ACCOUNT_LIST.md
│   ├── CMS_GUIDE.md
│   ├── DEPLOY.md
│   └── OPERATION_GUIDE.md
├── functions/           # Cloud Functions for Firebase（メール送信API）
│   ├── index.js         # sendContact 関数
│   └── package.json
├── public/
│   ├── favicon.png
│   ├── ogp.png          # OGP画像（1200×630px）
│   └── robots.txt       # クローラー向け案内
├── src/
│   ├── components/      # 再利用可能なUIコンポーネント
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/           # ルーティング対象のページ
│   └── styles/
│       └── global.css
├── astro.config.mjs     # site URL・sitemap 等の設定
├── firebase.json        # Firebase Hosting / Functions 設定
└── package.json
```

### 開発環境のセットアップ

```sh
npm install
npm run dev
```

起動後、`http://localhost:4321` でローカル確認できます。

※ 環境変数およびシークレットの管理ルール：
- microCMS 接続用の環境変数（`.env`）は **Git 管理外** とし、ローカルおよびビルド環境で別途設定してください。
- メールフォーム用の Resend API キー（`RESEND_API_KEY`）はコードや `.env` に直書きせず、Secret Manager に登録します。
- 詳細は [DEPLOY.md](./docs/DEPLOY.md) および [ACCOUNT_LIST.md](./docs/ACCOUNT_LIST.md) を参照してください。

### お知らせの更新（microCMS）

お知らせは microCMS から API 連携で取得・表示しています。
実際の記事作成・修正・公開の手順については、IT専門でない担当者様向けの [CMS_GUIDE.md](./docs/CMS_GUIDE.md) を参照してください。

### コマンド一覧

すべてプロジェクトルートで実行します。

| コマンド | 内容 |
| :--- | :--- |
| `npm install` | フロントエンドの依存パッケージをインストール |
| `npm run dev` | ローカル開発サーバーを起動（`localhost:4321`） |
| `npm run build` | 本番用ビルドを `./dist/` に出力 |
| `npm run preview` | ビルド済みサイトをローカルでプレビュー |
| `firebase deploy --only hosting` | Firebase Hosting へ本番デプロイ |
| `firebase deploy --only functions:sendContact` | メール送信関数（`sendContact`）をデプロイ |
| `firebase functions:log --only sendContact` | メール送信関数のログを確認 |
| `npm run astro ...` | `astro add` / `astro check` などの CLI コマンド実行 |
| `npm run astro -- --help` | Astro CLI のヘルプを表示 |

### ドキュメント管理

- [x] README.md（全体概要・開発環境構築）
- [x] [DEPLOY.md（デプロイ手順）](./docs/DEPLOY.md)
- [x] [CMS_GUIDE.md（お知らせ更新方法）](./docs/CMS_GUIDE.md)
- [x] [ACCOUNT_LIST.md（管理サービス一覧）](./docs/ACCOUNT_LIST.md)
- [x] [OPERATION_GUIDE.md（運用マニュアル）](./docs/OPERATION_GUIDE.md)