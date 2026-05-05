# 実行手順書 — AI Disruption Risk Analyzer

## 0. 事前準備(15分)

### 必要なもの
- Node.js 18以上(`node -v` で確認)
- GitHub アカウント
- Vercel アカウント(GitHub でサインアップ可、無料)
- Anthropic API キー(https://console.anthropic.com で発行、$5 程度クレジット入れておけば十分)
- Claude Code(`npm install -g @anthropic-ai/claude-code`)

### Anthropic API キーの取得
1. https://console.anthropic.com にログイン
2. 左メニュー「API Keys」→「Create Key」
3. 名前を「disruption-risk-prototype」などにして発行
4. **キーは一度しか表示されないので必ずコピー**して安全な場所に保存
5. Billing で $5 〜 $10 入金(プロトタイプなら $1 も使わないはず)

---

## 1. プロジェクト作成(5分)

ターミナルで:

```bash
mkdir ~/disruption-risk
cd ~/disruption-risk
claude
```

Claude Code が起動したら、`CLAUDE_CODE_SPEC.md` の中身を**全文コピペ**して送る。最初のメッセージは:

> 添付の仕様に従って、AI Disruption Risk Analyzer を Next.js で作って。BUILD ORDER セクションの順番で進めて。各ステップ完了後に何をしたか報告して。

Claude Code が `npx create-next-app` を実行する際にいくつか質問されるが、仕様書通りのオプション(TypeScript, Tailwind, App Router, no src dir)を選ぶよう Claude Code が処理してくれる。

---

## 2. ローカル動作確認(10分)

Claude Code が一通り作り終えたら:

```bash
# .env.local ファイルを作成
echo "ANTHROPIC_API_KEY=sk-ant-あなたのキー" > .env.local

# 開発サーバー起動
npm run dev
```

ブラウザで http://localhost:3000 を開く。

**チェックリスト:**
- [ ] トップページが Bloomberg Terminal 風(黒背景、緑アクセント)になっているか
- [ ] `NYT` を入力 → 結果ページがすぐ表示される(キャッシュ)
- [ ] `SHOP` など事前登録外のティッカーを入力 → 10〜15秒で API 経由の結果が出る
- [ ] レーダーチャートが5軸で描画されている
- [ ] About ページに Christensen の説明と Hiroki の名前がある

問題があれば Claude Code に「○○が動かない」と伝えれば直してくれる。

---

## 3. GitHub にプッシュ(5分)

```bash
# .gitignore に .env.local が入っているか必ず確認
cat .gitignore | grep .env

# 入っていれば次へ
git init
git add .
git commit -m "Initial commit: AI Disruption Risk Analyzer"
```

GitHub.com で新規リポジトリを作成(`disruption-risk` など、Public で OK)。表示されたコマンドをコピペ:

```bash
git remote add origin https://github.com/あなたのID/disruption-risk.git
git branch -M main
git push -u origin main
```

---

## 4. Vercel デプロイ(5分)

1. https://vercel.com にログイン
2. 「Add New」→「Project」
3. GitHub リポジトリ `disruption-risk` を選択 →「Import」
4. Framework Preset は Next.js が自動検出される
5. **「Environment Variables」セクションを必ず開いて:**
   - Name: `ANTHROPIC_API_KEY`
   - Value: あなたの API キー
   - 「Add」
6. 「Deploy」をクリック
7. 1〜2分待つと `https://disruption-risk-xxx.vercel.app` のような URL が発行される

---

## 5. 動作確認 & 提出(10分)

デプロイ URL を開いて、ローカルと同じチェックリストを実行。

問題なければ:

1. **Canvas で URL を提出**
   https://courseworks2.columbia.edu/courses/240214/assignments/1644766

2. **サーベイリンクを生成**
   https://tech-strategy-2026-final-project-su.vercel.app/
   - UNI: `ht2756`(または正しいUNI)
   - Prototype URL: Vercel の URL

3. **2人以上の columbia.edu ユーザーにサーベイを送る**
   - クラスメートではない人(Tech Strategy 履修者以外)
   - CSIMA メンバー、他クラスの友人など
   - Maya さんは columbia.edu アドレスを持っていない可能性が高いので注意

4. **Write-up(1,800語以内)を別途提出**
   Canvas の別の課題リンクから。骨子は別ファイル `WRITEUP_OUTLINE.md` 参照。

---

## トラブルシューティング

### API 呼び出しが失敗する
- Vercel ダッシュボード → Settings → Environment Variables で `ANTHROPIC_API_KEY` が設定されているか
- 設定後は Deployments → 最新 → Redeploy が必要
- API キー残高が0になっていないか

### ビルドエラー
- Claude Code に「Vercel のビルドログを貼るので直して」と伝えてエラー全文を貼る

### レーダーチャートが出ない
- `recharts` がインストールされているか確認: `npm list recharts`

### 動作が遅い
- 事前スコア済みティッカーで試したか確認(キャッシュなしティッカーは 10-15秒かかる)

---

## タイムライン目安

- **5/4(月)夜**: プロジェクト作成 + 基本動作(2-3時間)
- **5/5(火)夜**: デザイン微調整 + 事前スコアの精度向上 + About ページ充実(2時間)
- **5/6(水)昼**: Vercel デプロイ + サーベイ送付 + Write-up 執筆(3時間)
- **5/6(水)夜**: バッファ + 提出
- **5/7(木)午前**: 最終確認 → Yellowstone へ出発前に提出完了

イエローストーン旅行が5/7発なので、5/6中に全部終わらせる前提で動くこと。
