# 相談支援事業所 ひきのー｜LOKAHI

相談支援事業所 ひきのー（LOKAHI）の公式サイトです。Astro で構築し、Firebase Hosting で公開しています。お知らせ記事は microCMS の API 連携で管理しています。

## 技術スタック

- **フレームワーク**: Astro
- **ホスティング**: Firebase Hosting
- **ヘッドレスCMS**: microCMS（お知らせ管理）
- **サイトマップ**: `@astrojs/sitemap`

## プロジェクト構成

```text
/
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
├── firebase.json        # Firebase Hosting 設定
└── package.json
```

## 開発環境のセットアップ

```sh
npm install
npm run dev
```

起動後、`http://localhost:4321` でローカル確認できます。

## お知らせの更新（microCMS）

お知らせは microCMS から API 連携で取得・表示しています。
実際の記事作成・修正・公開の手順については、IT専門でない担当者様向けの [CMS_GUIDE.md](./docs/CMS_GUIDE.md) を参照してください。

## コマンド一覧

すべてプロジェクトルートで実行します。

| コマンド | 内容 |
| :--- | :--- |
| `npm install` | 依存パッケージをインストール |
| `npm run dev` | ローカル開発サーバーを起動（`localhost:4321`） |
| `npm run build` | 本番用ビルドを `./dist/` に出力 |
| `npm run preview` | ビルド済みサイトをローカルでプレビュー |
| `npm run astro ...` | `astro add` / `astro check` などの CLI コマンド実行 |
| `npm run astro -- --help` | Astro CLI のヘルプを表示 |

## ドキュメント管理

- [x] README.md（開発環境構築）
- [x] [DEPLOY.md（デプロイ手順）](./docs/DEPLOY.md)
- [x] [CMS_GUIDE.md（お知らせ更新方法）](./docs/CMS_GUIDE.md)
- [x] [ACCOUNT_LIST.md（管理サービス一覧）](./docs/ACCOUNT_LIST.md)
- [x] [OPERATION_GUIDE.md（運用マニュアル）](./docs/OPERATION_GUIDE.md)