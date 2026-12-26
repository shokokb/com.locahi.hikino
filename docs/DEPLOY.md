# デプロイ手順（DEPLOY.md）

相談支援事業所 ひきのー｜LOKAHI のウェブサイト（Astro）を Firebase Hosting へ本番公開・更新する手順です。

## 事前準備（初回のみ）

1. **Node.js のインストール**（LTS 版を推奨）
2. **Firebase CLI のインストール**
   ```sh
   npm install -g firebase-tools
   ```
3. **Firebase へのログイン**
   ```sh
   firebase login
   ```
4. **プロジェクトの確認**
   ```sh
   firebase projects:list
   ```
   対象プロジェクトが正しく選択されているか確認します。

## 本番デプロイ手順

プロジェクトルートディレクトリで、以下のコマンドを順に実行します。

### 1. 最新コードの取得（Git運用時）

```sh
git pull origin main
```

### 2. 依存パッケージの確認（更新時のみ）

```sh
npm install
```

### 3. ローカルでビルド＆事前確認

```sh
npm run build
npm run preview
```

ブラウザで表示やリンク切れ、お知らせ（microCMS 連携）の取得に問題がないか確認します。

**出力ファイルチェック（`dist/` 配下）**
- `index.html` に `application/ld+json`（JSON-LD）や OGP タグが含まれているか
- `ogp.png` が配置されているか
- `sitemap-index.xml` / `sitemap-0.xml` が生成されているか
- `robots.txt` が含まれているか

### 4. Firebase Hosting へデプロイ

```sh
firebase deploy --only hosting
```

デプロイ完了後、コンソールに公開 URL（`https://com-locahi-hikino.web.app/`）が表示されます。

## 公開後の確認チェックリスト

- [ ] トップページおよび下層ページが正しく表示される
- [ ] microCMS のお知らせ一覧・詳細が表示される
- [ ] `https://com-locahi-hikino.web.app/sitemap-index.xml` にアクセスできる
- [ ] `https://com-locahi-hikino.web.app/robots.txt` にアクセスできる
- [ ] OGP プレビュー（X / LINE / Slack 等）でタイトル・説明文・画像が意図通りに出る
- [ ] Google リッチリザルトテスト／Schema.org Validator で JSON-LD にエラーがない

## よくあるトラブルと対処

### `firebase deploy` で権限エラーが出る
- `firebase login` で別アカウントにログインしていないか確認します。
- 必要に応じて `firebase logout` → `firebase login` をやり直します。

### デプロイしたのに内容が更新されない
- ブラウザのキャッシュをスーパーリロード（`Ctrl + Shift + R` / `Cmd + Shift + R`）して確認します。
- `npm run build` を実行し忘れていないか確認します。

### microCMS で公開したお知らせが反映されない
- サイトがビルド時取得（静的生成）の構成になっている場合、microCMS 側で記事を公開したあとに再ビルド・再デプロイが必要です。

## 独自ドメイン移行時のメモ（将来対応）

独自ドメインへ移行する際は、以下の箇所を新しいドメインに差し替えて再ビルド・デプロイします。

1. `astro.config.mjs` の `site`
2. `public/robots.txt` の `Sitemap:` URL
3. Firebase Hosting のカスタムドメイン設定
4. Google Search Console のプロパティ追加と `sitemap-index.xml` の再送信