# デプロイ手順（DEPLOY.md）

相談支援事業所 ひきのー｜LOKAHI のウェブサイト（Astro）およびメールフォーム送信機能（Firebase Functions）を本番公開・更新する手順です。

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
4. **プロジェクトの確認・紐付け**
   ```sh
   firebase projects:list
   firebase use --add
   # プロジェクト（com-locahi-hikino）選択後、エイリアスは原則 default
   ```
5. **プラン・環境変数の確認**
   - Firebase Functions を利用するため、対象プロジェクト（`com-locahi-hikino`）が Blaze（従量課金）プランであること
   - `.env`（microCMS 接続情報等）は Git 管理外とし、ローカルおよびビルド環境で別途設定すること

## 本番デプロイ手順（Firebase Hosting）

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

---

## メールフォーム（Firebase Functions）のデプロイ手順

### 1. シークレット（Resend API キー）の登録（初回・変更時のみ）

API キーはコードや `.env` に直書きせず、Secret Manager に登録します。

```sh
firebase functions:secrets:set RESEND_API_KEY
# プロンプトで re_... の API キーを入力
```

### 2. 関数のデプロイ

```sh
cd functions
npm install
npx eslint . --fix
cd ..

firebase deploy --only functions:sendContact
```

- 初回や設定変更時にコンテナイメージの保持日数を聞かれた場合は、テスト・小規模運用であれば `1` 日（そのまま Enter）で問題ありません。
- ESLint の構文・インデントエラーが出る場合は、`functions/index.js` の記述（`||` への置換やインデント揃え）または `.eslintrc.js` の `parserOptions` を確認します。
- デプロイ完了後に出力された Function URL を、Astro 側のフォーム（`FUNCTION_URL`）に設定して再ビルド・Hosting デプロイを行います。

### 3. `curl` での疎通確認

```sh
curl -i -X POST "https://asia-northeast1-com-locahi-hikino.cloudfunctions.net/sendContact" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "テスト太郎",
    "email": "test@example.com",
    "phone": "090-0000-0000",
    "message": "疎通テストです。"
  }'
```

- 正常時：`200` と `{"ok":true}` が返り、宛先メールに届くこと
- 必須項目欠け時：`400` が返ること

### 4. ログ確認

```sh
firebase functions:log --only sendContact
```

---

## 公開後の確認チェックリスト

- [ ] トップページおよび下層ページが正しく表示される
- [ ] microCMS のお知らせ一覧・詳細が表示される
- [ ] お問い合わせフォームからテスト送信し、メールが届く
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

### メールフォームで `403` / `500` エラーが出る
- `403`：Functions v2 の呼び出し権限（`allUsers` に `Cloud Functions Invoker` が付いているか）を確認します。
- `500`：`RESEND_API_KEY` の登録名や、`from` / `to` の制限（テスト中は Resend 登録アドレス宛てのみ等）を `firebase functions:log --only sendContact` で確認します。

## 独自ドメイン移行時のメモ（将来対応）

独自ドメインへ移行する際は、以下の箇所を新しいドメインに差し替えて再ビルド・デプロイします。

1. `astro.config.mjs` の `site`
2. `public/robots.txt` の `Sitemap:` URL
3. Firebase Hosting のカスタムドメイン設定
4. Google Search Console のプロパティ追加と `sitemap-index.xml` の再送信
5. Resend 側で独自ドメインの DNS 認証を行い、Functions の `from` を本番用アドレスへ、`to` を事業所用メールアドレスへ、`cors` を本番 URL のみに制限する