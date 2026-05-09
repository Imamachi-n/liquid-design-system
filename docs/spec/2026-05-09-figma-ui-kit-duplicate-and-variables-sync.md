# Figma UI Kit の Duplicate と Variables 同期手順

> 対応 spec: [2026-05-09-liquid-design-system-monorepo-bootstrap.md](./2026-05-09-liquid-design-system-monorepo-bootstrap.md) の Phase 6/7。

## Context

[@shadcn/ui components with variables & Tailwind classes](https://www.figma.com/community/file/1342715840824755935) (community fileKey: `1342715840824755935`) を起点としつつ、Code Connect の publish には自社 org に Duplicate したファイルが必要。本書は Duplicate 後に必要なステップを **手順書** としてまとめる。

## 前提

- Figma 有料アカウント (Code Connect は Professional / Organization プランで利用可能)
- `FIGMA_ACCESS_TOKEN` を取得できる権限 ([設定方法](https://www.figma.com/developers/api#access-tokens))
  - 必要スコープ: `Code Connect: Write`, `File content: Read`

## 手順

### Step 1: コミュニティファイルを Duplicate

1. ブラウザで https://www.figma.com/community/file/1342715840824755935 を開く
2. 右上の `Open in Figma` または `Get a copy` をクリック
3. 自社 Figma org の好きな Project に保存
4. ファイル名を `Liquid - Foundations & Components` 等に変更

### Step 2: ライブラリとして Publish

1. Duplicate したファイルを開く
2. 左メニューの `Assets` → `Libraries` → `Publish library` を実行
3. Components / Variables / Styles のすべてを公開

### Step 3: Variables を一覧で書き出し、コードと同期

1. ファイル左メニューの `Variables` (color / spacing / radius / typography / shadow / etc) を開く
2. 各 Variable 名を書き出す:
   - color: `--background`, `--foreground`, `--primary`, ... (shadcn 標準命名のはず)
   - radius: `--radius`
   - typography: `--font-sans`, `--font-mono`
3. コード側 `packages/tokens/src/styles/globals.css` の `:root` / `.dark` ブロックの変数名と **完全一致** することを確認
4. **不一致がある場合は Figma 側を正として CSS 側を更新**:
   ```css
   /* packages/tokens/src/styles/globals.css */
   :root {
     /* Figma で確認した値をここに同期 */
     --primary: oklch(0.205 0 0);
     ...
   }
   ```
5. 値も OKLCH で一致させる (Figma UI Kit が OKLCH を採用しているはず)。

> Tip: Figma MCP の `mcp__claude_ai_Figma__get_variable_defs` を使うと自動で書き出せる。Claude Code に「duplicate した Figma ファイルの Variables を書き出して、`packages/tokens/src/styles/globals.css` と差分を出して」と依頼するのが速い。

### Step 4: `.env.local` に Token 設定

```bash
cp .env.example .env.local
# エディタで .env.local を開いて FIGMA_ACCESS_TOKEN=... を実値で埋める
```

### Step 5: Code Connect の Button マッピング URL を差し替え

`packages/ui/src/components/ui/button.figma.tsx` の以下 2 箇所を差し替える:

```tsx
figma.connect(
  Button,
  // ↓ ここを duplicate 後ファイルの Button node URL に変更
  "https://www.figma.com/design/<FILE_KEY>/Liquid?node-id=<NODE-ID>",
  ...
)
```

URL は Figma で Button コンポーネント (Variants 親) を選択 → 右クリック → `Copy link to selection` で取得。

### Step 6: Variant プロパティ名の確認

`button.figma.tsx` の `props` ブロックで参照している Figma Variant プロパティ名 (例: `"Variant"`, `"Size"`, `"Disabled"`) が duplicate ファイルの実プロパティ名と完全一致するか確認。

shadcn UI Kit の標準は:

| props (TS) | Figma Variant property |
| --- | --- |
| `variant` | `Variant` (Default / Secondary / Outline / Ghost / Link / Destructive) |
| `size` | `Size` (Default / Small / Large / Icon) |
| `disabled` | `Disabled` (true/false) |

UI Kit 側にある追加 variant (例: `xs`, `icon-xs` など) があれば、`button.figma.tsx` の `figma.enum` のマッピングを拡張する。

### Step 7: ドライラン → 本番 publish

```bash
pnpm figma:publish:dry  # exit 0 を確認、警告に対処
pnpm figma:publish      # 本番反映
```

成功すると Figma の Dev Mode で Button を選択した時、右ペインに `<Button variant="default">...</Button>` のコードが表示される。

## 検証 (受け入れ基準)

| # | 確認 | 期待 |
| --- | --- | --- |
| 1 | duplicate 後ファイルの Variables 名 ↔ `globals.css` の一致 | 100% 一致、値 (oklch) も同値 |
| 2 | duplicate 後ファイルがライブラリとして Publish 済み | `Libraries` で他ファイルから参照可能 |
| 3 | `pnpm figma:publish:dry` | exit 0、Button のマッピングが認識される |
| 4 | `pnpm figma:publish` | exit 0 |
| 5 | Figma Dev Mode で Button を選択 | `<Button>` のコードが表示される |
| 6 | Variant 切替 (Figma で Variant: Outline に切替) | Dev Mode のコードも `variant="outline"` に追従 |

## トラブルシュート

- **`figma:publish:dry` で `Component not found`**: Figma の Component が Variants の親ではなく個別 instance になっている。Variants 親を選んで URL を取り直す。
- **Variant property 名が一致しない**: Figma の `Variant` を `Type` などにリネームしている可能性。`figma.enum("Variant", ...)` の第 1 引数を実際の名前に合わせる。
- **`FIGMA_ACCESS_TOKEN` が無効**: token のスコープに `Code Connect: Write` が含まれているか確認。

## 同期メンテナンス

- 新コンポーネント追加時: shadcn add → `<name>.figma.tsx` 作成 → Figma 側で対応 Component 確認 → `figma:publish` の流れを必ず実施。
- Variables 追加時: **Figma 側を先に更新** → CSS を追従 → playground / Storybook で変更を確認。逆方向は禁止 (CSS から先だと Figma の Code Connect 表示で参照不可になる)。
- 上流 (community kit) のアップデートを取り込む場合: 新しい community 版を別 Project に Duplicate → 差分を Figma の Branch / Compare で確認 → 必要部分のみマージ。
