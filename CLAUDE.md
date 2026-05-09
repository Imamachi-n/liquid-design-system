# Liquid Design System

shadcn/ui ベースのデザインシステム monorepo。Figma UI Kit と Code Connect で双方向統合し、Storybook 単一ドキュメント / Next.js 検証アプリを併設する。

## 技術スタック

- **パッケージマネージャ**: pnpm 9 (workspace + catalog)
- **ビルドオーケストレーション**: Turborepo 2.x
- **フロント**: React 19 / Next.js 15 (App Router) / Vite (Storybook)
- **スタイル**: Tailwind CSS v4 (CSS-first `@theme inline`)
- **コンポーネント基盤**: shadcn/ui (style: `new-york`, baseColor: `neutral`)
- **ドキュメント**: Storybook 9.x (Docs MDX、Foundations / Components / Patterns の 3 階層)
- **Figma 連携**: Figma Code Connect (`.figma.tsx` をコンポーネント横に同居)
- **言語**: TypeScript 5.7
- **Linter**: oxc (oxlint) — ESLint は採用しない
- **Formatter**: Prettier (+ `prettier-plugin-tailwindcss`)

## 主要コマンド

```bash
pnpm install            # 初回セットアップ
pnpm dev                # Storybook (6006) と playground (3000) を並列起動
pnpm storybook          # Storybook 単体
pnpm playground         # Next.js playground 単体
pnpm build              # 全パッケージビルド
pnpm typecheck          # 全パッケージ型チェック
pnpm lint               # oxlint (root の .oxlintrc.json で全 workspace を一括)
pnpm lint:fix           # 自動修正
pnpm format             # Prettier フォーマット
pnpm ui:add <name>      # shadcn コンポーネント追加 (例: pnpm ui:add dialog)
pnpm figma:publish:dry  # Code Connect ドライラン
pnpm figma:publish      # Code Connect 反映
```

## ディレクトリ概要

| パス | 役割 |
| --- | --- |
| `apps/playground` | `@liquid/playground` — Next.js 15 検証アプリ |
| `apps/storybook` | `@liquid/storybook` — Storybook ドキュメント (Foundations / Components / Patterns) |
| `packages/ui` | `@liquid/ui` — shadcn 派生コンポーネント + Code Connect (`.figma.tsx` 同居) |
| `packages/tokens` | `@liquid/tokens` — Tailwind v4 トークン (CSS-first `@theme inline`)、Figma Variables と 1:1 同期 |
| `packages/tsconfig` | `@liquid/tsconfig` — base / nextjs / react-library |
| `packages/prettier-config` | `@liquid/prettier-config` — Prettier + Tailwind プラグイン |
| `docs/spec` | 実装計画・設計判断・調査メモ (Markdown 正本) |
| `.claude` | Claude Code 設定 (`settings.json` を commit、`settings.local.json` は gitignored) |

## アーキテクチャ原則

1. **shadcn コピー型** — 汎用 npm ライブラリ化せず、`@liquid/ui` にソースを取り込んで編集可能にする。
2. **Bundleless** — `@liquid/ui` / `@liquid/tokens` は tsup 等でビルドせず、`exports` で `.ts/.tsx/.css` を直供給。Next.js は `transpilePackages` で読む。
3. **トークン一元化** — Tailwind v4 `@theme inline` は `@liquid/tokens/globals.css` のみ。各 app は 1 行 import (`@import "@liquid/tokens/globals.css";`)。
4. **Storybook で全ドキュメント完結** — Foundations / Components / Patterns。別の静的サイトは作らない。
5. **Figma を Single Source of Design Truth に** — Figma UI Kit の Variables 名と `@liquid/tokens` の CSS 変数名を **1:1 で同期**。命名は shadcn 標準 (`--primary` / `--primary-foreground` / `--radius` 等) を踏襲。

## Figma UI Kit リファレンス

- **起点**: community fileKey `1342715840824755935` ([@shadcn/ui components with variables & Tailwind classes](https://www.figma.com/community/file/1342715840824755935))
- **運用**: 上記を**自社 Figma org に Duplicate** した自社ファイルを正本とする。コミュニティ URL は read-only のため Code Connect publish 不可。
- **同期方向**: **Figma → コード**。新トークン追加時は Figma Variables を先に作って `@liquid/tokens/src/styles/globals.css` を追従させる。
- **Code Connect URL**: `packages/ui/src/components/ui/*.figma.tsx` の第 2 引数に duplicate 後の URL を貼る。`.env.local` に `FIGMA_ACCESS_TOKEN` を設定。

## 新コンポーネント追加フロー

1. `pnpm ui:add <name>` で shadcn から取得 (`packages/ui/src/components/ui/<name>.tsx` に生成)
2. `packages/ui/src/index.ts` に `export * from "./components/ui/<name>";` を追記
3. `packages/ui/src/components/ui/<name>.figma.tsx` を作成 (Figma の該当 node URL を埋込)
4. `apps/storybook/src/stories/components/<Name>.stories.tsx` を作成 (全 variant・全 size を Story 化)
5. `apps/storybook/src/stories/components/<Name>.mdx` を作成 (任意、usage / do-don't)
6. `pnpm typecheck && pnpm lint && pnpm figma:publish:dry` で検証
7. `pnpm playground` で Next.js 上の動作確認

## ドキュメント運用ルール（必ず守る）

実装計画・設計判断・調査メモなどの **plan/spec 系ドキュメントは `docs/spec/<内容に即したファイル名>.md` に保存する**。これは厳格なルールで、例外なく守ること。

### ファイル命名規約（必ず内容に即した名前にする）

- 形式: `YYYY-MM-DD-<topic-in-kebab-case>.md`（日付プレフィクス必須）
- `<topic>` は **ドキュメントの中身を一目で表す具体的な名詞句**にする。Plan mode が自動生成するランダム名（例: `pnpm-monorepo-tidy-marshmallow`）を **そのまま使ってはいけない**。docs/spec へ転記する際に必ずリネームする
- 良い例:
  - `2026-05-09-liquid-design-system-monorepo-bootstrap.md`
  - `2026-06-01-button-component-figma-code-connect-mapping.md`
  - `2026-07-15-storybook-foundations-mdx-ia-redesign.md`
  - `2026-08-03-tokens-package-dark-mode-support.md`
- 悪い例:
  - `pnpm-monorepo-tidy-marshmallow.md`（ランダム形容詞）
  - `plan.md` / `design.md` / `notes.md`（汎用すぎ）
  - `2026-05-09-update.md`（中身不明）
  - `feature-x.md`（プロジェクトコンテキスト不足）

### 運用ルール

- Claude Code の Plan mode で生成した計画は、最終承認後に **必ず内容に即した名前にリネームして** `docs/spec/` 配下にコピー/移動して commit する
- 1 トピック 1 ファイル。1 ファイルが 500 行を超えたら分割を検討
- 廃止された計画は削除せず `docs/spec/archive/` へ移動
- 配下の構造とテンプレートは `docs/spec/README.md` に記載

### NG

- ルート直下に `PLAN.md` `DESIGN.md` 等を置く
- `apps/*` や `packages/*` に個別の plan/spec ファイルを散らす
- `.md` 以外の形式（Notion 等）に流す（要約は OK だが正本は必ず repo 内）
- Plan mode のデフォルト自動生成ファイル名のまま commit する

## 活用すべき Agent Skill

| 場面 | Skill |
| --- | --- |
| Figma → 画面/コンポーネント実装 | `figma:figma-implement-design`（必須先行） |
| `.figma.tsx` 作成・更新 | `figma:figma-code-connect` |
| Figma 上にライブラリ構築（双方向同期） | `figma:figma-generate-library` + `figma:figma-use` |
| 初期 DS 変換ルール生成 | `figma:figma-create-design-system-rules` |
| a11y 検証 (Storybook ビルド済みを browse) | `chrome-devtools-mcp:a11y-debugging` |
| 実装後のレビュー / 簡素化 | `simplify` |
| 日本語 Conventional Commits | `ima-commit` |
| PR 説明文 | `pr-description-writer` |
| 設計判断の Notion 記録 | `ima-notion-writing` |

## サブ CLAUDE.md（@-import）

@packages/ui/CLAUDE.md
@packages/tokens/CLAUDE.md
@apps/playground/CLAUDE.md
@apps/storybook/CLAUDE.md

## 開発時の注意

- shadcn add したコンポーネントを直接編集する場合は、再 add で上書きされる可能性をコメントに残す。改造したい場合は `packages/ui/src/components/composed/` に派生を作る。
- Tailwind の `@source` ディレクティブは `@liquid/tokens/src/styles/globals.css` のみ。各 app では追記しない。
- Figma access token は `.env.local` (gitignore 済み) のみ。コードや commit に含めない。
- React 19 / Next 15 / Tailwind v4 はいずれも比較的新しいので、依存追加時は互換性を必ず確認。
- 不要な `mkdir`/`cd` は走らせず、Read/Edit/Write で完結させる。
