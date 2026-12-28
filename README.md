# site

https://baroqueengine.net/ のサイト本体です。`games.txt` に並んだ各リポジトリの `release` ブランチをビルドし、`/<リポジトリ名>/` に配置して、まとめて GitHub Pages にデプロイします。

## 新しいゲームを載せる

1. ゲームの `vite.config.ts` を `base: "./"` にし、`npm ci` と `npm run build` が通ることを確かめる。
2. トークンを設定する。
   - ゲームのリポジトリのシークレットに `SITE_DISPATCH_TOKEN` を登録する。
   - このリポジトリの `GAMES_TOKEN` で、ゲームのリポジトリを読めるようにする。
3. `.github/workflows/notify-site.yml` を、公開済みのゲームからコピーしてコミットする。
4. ゲームの `release` ブランチを push する。

   ```
   git push origin main:release
   ```

5. このリポジトリの次の4か所に1件ずつ足し、`main` に push する。
   - `games.txt`：リポジトリ名
   - `src/games.js`：副題
   - `public/shots/<リポジトリ名>.webp`：一覧に出すゲーム画面（880×495）
   - `index.html`：`<noscript>` の中のリンク

必ず 4 → 5 の順に行う。`release` ブランチがないまま `games.txt` に足すと、サイト全体のデプロイが失敗する。

副題は、push する前に決めておく。

## 公開済みのゲームを更新する

ゲームのリポジトリで `main` を `release` に push する。サイトの再デプロイは自動で始まる。

```
git push origin main:release
```

## デプロイが始まるとき

- このリポジトリの `main` に push したとき
- ゲームの `release` ブランチに push したとき
- Actions タブから手動で実行したとき

どの場合も、サイト本体とすべてのゲームをビルドし直す。

## 手元で確かめる

```
npm run dev        # サイト本体だけ
npm run build:all  # 隣のフォルダにある各ゲームの作業コピーも含めてビルド
```
