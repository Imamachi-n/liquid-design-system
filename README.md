# Liquid Design System

shadcn/ui ベースの汎用デザインシステム monorepo。Figma UI Kit と Code Connect で双方向統合し、Storybook 単一ドキュメント / Next.js 検証アプリを同梱する。

## ✨ Highlights

- **Figma → コード 1:1 同期** — [@shadcn/ui components with variables & Tailwind classes](https://www.figma.com/community/file/1342715840824755935) を起点に、Variables 名と CSS 変数名を完全一致で運用
- **Bundleless** — `@liquid/ui` / `@liquid/tokens` は生 `.ts/.tsx/.css` を直供給。Next.js は `transpilePackages` で読む。HMR が高速
- **Storybook で全ドキュメント完結** — Foundations / Components / Patterns の 3 階層で MDX 記述
- **oxlint で爆速 lint** — Rust 製、モノレポ全体を 10ms 台で完走
- **Tailwind v4 (CSS-first)** — `@theme inline` でトークンと Tailwind ユーティリティを橋渡し

## 🛠 技術スタック

| カテゴリ                   | 採用                                                |
| -------------------------- | --------------------------------------------------- |
| パッケージマネージャ       | pnpm 9 (workspace + catalog)                        |
| ビルドオーケストレーション | Turborepo 2.x                                       |
| フレームワーク             | React 19 / Next.js 15 (App Router, Turbopack)       |
| スタイル                   | Tailwind CSS v4 (CSS-first `@theme inline`)         |
| コンポーネント基盤         | shadcn/ui (style: `new-york`, baseColor: `neutral`) |
| ドキュメント               | Storybook 9.x (Docs MDX)                            |
| Figma 連携                 | Figma Code Connect (`@figma/code-connect`)          |
| アイコン                   | Lucide                                              |
| 言語                       | TypeScript 5.7+                                     |
| Linter                     | oxc (oxlint)                                        |
| Formatter                  | Prettier (+ `prettier-plugin-tailwindcss`)          |

## 📁 ディレクトリ構成

```text
liquid-design-system/
├── apps/
│   ├── playground/                   # @liquid/playground — Next.js 15 検証アプリ
│   └── storybook/                    # @liquid/storybook — Storybook ドキュメント
├── packages/
│   ├── ui/                           # @liquid/ui — shadcn 派生 UI + Code Connect
│   ├── tokens/                       # @liquid/tokens — Tailwind v4 トークン
│   ├── tsconfig/                     # @liquid/tsconfig — 共有 TS 設定
│   └── prettier-config/              # @liquid/prettier-config — Prettier 設定
├── docs/
│   └── spec/                         # 実装計画・設計判断・調査メモの正本
├── .claude/
│   ├── settings.json                 # Claude Code 権限 allowlist
│   └── settings.local.json           # FIGMA_ACCESS_TOKEN 等 (gitignored)
├── CLAUDE.md                         # Claude Code 用プロジェクト記憶
├── figma.config.json                 # Figma Code Connect 設定
├── .oxlintrc.json                    # oxlint 単一設定
├── pnpm-workspace.yaml               # pnpm workspace + catalog
├── tsconfig.base.json                # 全パッケージの基底 TS 設定
└── turbo.json                        # Turborepo タスク定義
```

### パッケージ依存関係

```text
@liquid/playground  ──┬──→ @liquid/ui ──→ @liquid/tokens
@liquid/storybook  ──┘
```

## 🚀 セットアップ

### 必要要件

- Node.js >= 20.11.0 (`.nvmrc` 参照)
- pnpm >= 9

### 初回セットアップ

```bash
# 依存インストール
pnpm install

# (任意) Figma Code Connect を使う場合は token を設定
cp .env.example .env.local
# .env.local の FIGMA_ACCESS_TOKEN= に値を埋める
# token 取得方法: https://www.figma.com/developers/api#access-tokens
# 必要スコープ: Code Connect: Write, File content: Read
```

## 📜 主要コマンド

```bash
# 開発
pnpm dev                # Storybook (6006) と playground (3000) を並列起動
pnpm storybook          # Storybook 単体 — http://localhost:6006
pnpm playground         # Next.js playground 単体 — http://localhost:3000

# ビルド & 検査
pnpm build              # 全パッケージビルド
pnpm typecheck          # 全パッケージ型チェック
pnpm lint               # oxlint (root の .oxlintrc.json で全 workspace を一括)
pnpm lint:fix           # 自動修正
pnpm format             # Prettier フォーマット
pnpm format:check       # Prettier 差分チェック (CI 用)

# コンポーネント追加
pnpm ui:add <name>      # shadcn コンポーネント追加 (例: pnpm ui:add dialog)

# Figma Code Connect
pnpm figma:publish:dry  # ドライラン (CI 推奨)
pnpm figma:publish      # 本番反映

# クリーンアップ
pnpm clean              # node_modules / .turbo を全削除
```

## 🧩 新コンポーネント追加フロー

```bash
# 1. shadcn から取得
pnpm ui:add card
```

```ts
// 2. packages/ui/src/index.ts にバレル export を追加
export * from "./components/ui/card";
```

```tsx
// 3. packages/ui/src/components/ui/card.figma.tsx を作成 (Code Connect)
import figma from "@figma/code-connect";
import { Card } from "@liquid/ui";

figma.connect(Card, "https://www.figma.com/design/...", {
  /* props mapping */
});
```

```tsx
// 4. apps/storybook/src/stories/components/Card.stories.tsx
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "@liquid/ui";
// ...全 variant を Story 化
```

```bash
# 5. 検証
pnpm typecheck
pnpm lint
pnpm figma:publish:dry
pnpm playground   # 実環境で動作確認
```

## 🎨 デザイントークン

トークンは `@liquid/tokens` で集約管理。各 app は **1 行 import するだけ**でトークンが使えるようになる。

```css
/* apps/playground/app/globals.css または apps/storybook/.storybook/preview.css */
@import "@liquid/tokens/globals.css";
```

これだけで:

- `bg-primary`, `text-foreground`, `border-border` など shadcn 標準のユーティリティが解決される
- `:root` (light) / `.dark` の切替が `<html class="dark">` で機能
- `var(--primary)` 等の CSS 変数も使える

### トークンを追加するには

1. **Figma の Variables を先に追加**(または変更)
2. `packages/tokens/src/styles/globals.css` の `:root` と `.dark` 両方に同名で値を追加
3. 必要なら `@theme inline` ブロックに `--color-<name>: var(--<name>);` を追加して Tailwind ユーティリティ化

> 詳細: [docs/spec/2026-05-09-figma-ui-kit-duplicate-and-variables-sync.md](docs/spec/2026-05-09-figma-ui-kit-duplicate-and-variables-sync.md)

## 📖 ドキュメント

- **[CLAUDE.md](CLAUDE.md)** — Claude Code 用のプロジェクトメモリ。技術スタック、コマンド、開発原則、活用すべき agent skill 一覧
- **[docs/spec/](docs/spec/)** — 実装計画・設計判断・調査メモの正本
  - [README](docs/spec/README.md) — 命名規約とテンプレート
  - [Monorepo bootstrap (2026-05-09)](docs/spec/2026-05-09-liquid-design-system-monorepo-bootstrap.md) — 本プロジェクトのブートストラップ計画と結果
  - [Figma UI Kit duplicate & Variables sync (2026-05-09)](docs/spec/2026-05-09-figma-ui-kit-duplicate-and-variables-sync.md) — Figma 起点で Code Connect を回す手順
- **Storybook** (起動時) — Foundations (Design Principles / Colors / Typography / Spacing / Radius / Shadow / Iconography) と Components / Patterns

### サブパッケージの README / CLAUDE.md

| パッケージ                                   | 役割                                        |
| -------------------------------------------- | ------------------------------------------- |
| [packages/ui](packages/ui/CLAUDE.md)         | shadcn 由来コンポーネントの追加・編集ルール |
| [packages/tokens](packages/tokens/CLAUDE.md) | トークン編集ルール、Figma との同期方向      |
| [apps/playground](apps/playground/CLAUDE.md) | 検証ページの追加方針                        |
| [apps/storybook](apps/storybook/CLAUDE.md)   | Stories / MDX の構成方針                    |

## 🎯 アーキテクチャ原則

1. **shadcn コピー型** — 汎用 npm ライブラリ化せず、`@liquid/ui` にソースを取り込んで編集可能にする
2. **Bundleless** — `@liquid/ui` / `@liquid/tokens` は tsup 等でビルドせず、`exports` で `.ts/.tsx/.css` を直供給。Next.js は `transpilePackages` で読む
3. **トークン一元化** — Tailwind v4 `@theme inline` は `@liquid/tokens/globals.css` のみ
4. **Storybook で全ドキュメント完結** — 別の静的サイトは作らない
5. **Figma を Single Source of Design Truth に** — Variables 名は shadcn 標準を踏襲し、コードは追従する

## 📝 ドキュメント運用ルール

実装計画・設計判断・調査メモは **必ず `docs/spec/<YYYY-MM-DD>-<内容に即した名前>.md`** に保存する (CLAUDE.md でも MUST レベルで規定)。

詳細は [docs/spec/README.md](docs/spec/README.md) 参照。

## 🤝 Claude Code との連携

本プロジェクトは Claude Code (Anthropic 公式 CLI) との連携を前提に設計されている。

- 権限 allowlist: [.claude/settings.json](.claude/settings.json)
- プロジェクト記憶: [CLAUDE.md](CLAUDE.md) (各サブパッケージにも CLAUDE.md あり)
- 推奨 skill:
  - `figma:figma-implement-design` — Figma 画面 → コード化
  - `figma:figma-code-connect` — `.figma.tsx` 作成・更新
  - `figma:figma-use` — Figma MCP 経由で Variables 同期
  - `chrome-devtools-mcp:a11y-debugging` — a11y 検証
  - `simplify` — 実装後のレビュー
  - `ima-commit` — 日本語 Conventional Commits

## 📦 公開ステータス

現状は **private** (`workspace:*` 参照、外部 publish なし)。将来 npm publish したい場合は以下が必要:

- `@liquid/ui` `@liquid/tokens` に `tsup` ビルド導入 (`exports` を `dist/*` 向きに変更)
- `changesets` 導入でバージョン管理
- CI (GitHub Actions) で `pnpm build && pnpm typecheck && pnpm lint && pnpm figma:publish:dry`

## 📄 License

MIT — [LICENSE](LICENSE) 参照。
