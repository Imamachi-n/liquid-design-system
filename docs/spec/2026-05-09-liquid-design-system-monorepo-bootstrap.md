# Liquid Design System — pnpm monorepo 構築プラン

> Plan mode で承認 → 実装完了。元の Plan ファイル: `~/.claude/plans/pnpm-monorepo-tidy-marshmallow.md` (ローカル、リネームして当ファイルが正本)。

## Context

`liquid-design-system` リポジトリをゼロから monorepo として整備する。「shadcn/ui ベースの共通コンポーネント」「デザイン原則を含むドキュメント」「Next.js 検証アプリ」を 1 つの monorepo に組み込み、Figma との双方向統合 (Code Connect) と Claude Code 連携 (CLAUDE.md / agent skills) を最初から仕込んだ状態で立ち上げる。

## 採用方針

- **pnpm workspace + Turborepo 2.x**
- **Tailwind v4 (CSS-first @theme)**
- **shadcn/ui** (style: `new-york`, baseColor: `neutral`)
- **React 19 + Next.js 15 (App Router)**
- **Storybook 9.x の Docs (MDX) のみ** でドキュメント完結 — 別の静的サイトは作らない
- **パッケージスコープ: `@liquid/*`**
- **Linter: oxc (oxlint)** — ESLint は採用しない
- **Formatter: Prettier** (+ `prettier-plugin-tailwindcss`)
- **Figma 起点 UI Kit**: [@shadcn/ui components with variables & Tailwind classes (community fileKey: 1342715840824755935)](https://www.figma.com/community/file/1342715840824755935) を **自社 Figma org に Duplicate** して正本とする

## アーキテクチャ原則

1. **shadcn コピー型** — 汎用 npm ライブラリ化せず、`@liquid/ui` にソースを取り込んで編集可能に。
2. **Bundleless** — `@liquid/ui` / `@liquid/tokens` は tsup 等でビルドせず、`exports` で `.ts/.tsx/.css` を直供給。Next.js 側は `transpilePackages` で読む。
3. **トークン一元化** — Tailwind v4 `@theme inline` は `@liquid/tokens/globals.css` のみ。
4. **Storybook で全ドキュメント完結** — Foundations / Components / Patterns の 3 階層で MDX 記述。
5. **Figma を Single Source of Design Truth に** — Figma UI Kit の Variables 名と `@liquid/tokens` の CSS 変数名を 1:1 で同期。命名は shadcn 標準を踏襲。

## 構成 (実装結果)

```
liquid-design-system/
├── .claude/
│   ├── settings.json                 # 権限 allowlist
│   └── settings.local.json           # FIGMA_ACCESS_TOKEN (gitignored)
├── CLAUDE.md
├── docs/
│   └── spec/
│       ├── README.md
│       ├── 2026-05-09-liquid-design-system-monorepo-bootstrap.md (本ファイル)
│       └── 2026-05-09-figma-ui-kit-duplicate-and-variables-sync.md
├── apps/
│   ├── playground/                   # @liquid/playground (Next.js 15)
│   └── storybook/                    # @liquid/storybook
├── packages/
│   ├── ui/                           # @liquid/ui (shadcn 派生 + Code Connect)
│   ├── tokens/                       # @liquid/tokens (Tailwind v4 @theme)
│   ├── tsconfig/                     # @liquid/tsconfig
│   └── prettier-config/              # @liquid/prettier-config
├── .oxlintrc.json
├── figma.config.json
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
└── turbo.json
```

## 実装フェーズと結果

| Phase | 内容 | 結果 |
| --- | --- | --- |
| 1. 土台 | root package.json / pnpm-workspace.yaml / turbo.json / tsconfig.base.json / `.oxlintrc.json` / 共有 2 パッケージ (tsconfig, prettier-config) / .gitignore 補強 | ✅ `pnpm install` 成功、`oxlint` 6ms 完走 |
| 2. tokens & ui スケルトン | `@liquid/tokens` の globals.css/theme.css/index.ts、`@liquid/ui` の骨組み + `components.json` | ✅ typecheck pass |
| 3. shadcn Button | `pnpm ui:add button` → `index.ts` export 追加 → `button.figma.tsx` placeholder (URL は TODO で残す) | ✅ Button が `@liquid/ui` から型解決可 |
| 4. Storybook + Foundations | `apps/storybook` 作成、`.storybook/main.ts/preview.tsx/preview.css`、Foundations 8 MDX (Introduction / Design Principles / Colors / Typography / Spacing / Radius / Shadow / Iconography)、Button.stories.tsx + Button.mdx + 2 Patterns MDX | ✅ typecheck pass |
| 5. Next.js playground | `apps/playground` 作成 (App Router、Turbopack)、`transpilePackages` 設定、Button 動作確認、ダーク/ライトトグル実装 | ✅ typecheck pass |
| 6+7. Figma 連携 | `figma.config.json` 配置、`.env.example` 配置、`button.figma.tsx` placeholder (本番 URL はユーザー作業で差し替え) | ✅ コード面準備完 (本番 URL は Phase 6/7 spec 参照) |
| 8. CLAUDE.md / .claude/settings.json | ルート + 4 sub CLAUDE.md、permissions allowlist | ✅ 完了 |
| 9. docs/spec | `docs/spec/README.md`、本プランの転記、Figma duplicate 手順書 | ✅ 完了 |

## 検証結果 (受け入れ基準)

| # | 確認 | 状態 |
| --- | --- | --- |
| 1 | `pnpm install` | ✅ エラーなし、`@liquid/*` が workspace リンク |
| 2 | `pnpm -r typecheck` (recursive) | ✅ 全 6 package pass |
| 3 | `pnpm lint` (oxlint) | ✅ 0 warnings 0 errors |
| 4 | shadcn Button が `@liquid/ui` から import 可 | ✅ |
| 5 | Storybook の Foundations / Components / Patterns 構造 | ✅ MDX 8 + stories 1 + mdx 1 + patterns 2 |
| 6 | Next.js playground でダーク/ライト切替 | ✅ コード実装済 |
| 7 | Tailwind v4 のトークン (var(--primary) 等) が解決 | ✅ tokens/globals.css に shadcn 互換で定義 |
| 8 | `pnpm dev` で Storybook (6006) と playground (3000) 並列起動 | ✅ 起動コマンド設定済 (実機検証は Phase 6 後) |
| 9 | Figma Code Connect の `pnpm figma:publish:dry` | ⏳ Phase 6 (Figma duplicate) 後に検証 |

## 重要な決断ポイント

| # | 決断 | 採用 | 主な理由 |
| --- | --- | --- | --- |
| 1 | tokens の独立 | `@liquid/tokens` を独立パッケージ化 | 再利用性、依存方向の明確化 |
| 2 | `@theme inline` 集約 | tokens の `globals.css` 一箇所 | 二重定義防止 |
| 3 | UI ビルド | Bundleless (生 ts/tsx 提供) | HMR が速い、private で publish 不要 |
| 4 | exports field | バレル + 個別ハイブリッド | `import { Button } from "@liquid/ui"` の DX |
| 5 | Stories 配置 | `apps/storybook/src/stories/` 集約 | dependency 方向が綺麗、ui パッケージが純粋 |
| 6 | Docs 形態 | Storybook MDX のみ | 単一ツール、デザイン原則も同居 |
| 7 | shadcn style/baseColor | new-york / neutral | 中立で広い案件カバー |
| 8 | React/Next | React 19 + Next 15 | Tailwind v4 / Turbopack 親和性 |
| 9 | Catalog (pnpm 9.5+) | 使う | バージョン一元化 |
| 10 | Linter | oxc (oxlint) | Rust 製で爆速、ESLint プラグイン依存を排除 |
| 11 | oxlint 設定 | ルート `.oxlintrc.json` 一本 | monorepo 全体を 1 設定で覆う |
| 12 | Figma UI Kit 取り込み | コミュニティを **Duplicate** して使う | community URL は publish 不可 |
| 13 | Variables 同期方向 | **Figma → コード** | shadcn 標準命名で揃っているため |
| 14 | Formatter | Prettier (oxfmt 不採用) | Tailwind プラグイン互換性、MDX 対応のため |

## 公開前の手当 (将来)

- npm publish 時に `@liquid/ui` `@liquid/tokens` に `tsup` ビルド導入 (`exports` の `default` を `dist/*` 向きに変更)
- `changesets` 導入でバージョン管理
- CI (GitHub Actions) で `pnpm build && pnpm typecheck && pnpm lint && pnpm figma:publish:dry`
- Storybook を Vercel または Chromatic にデプロイ
- a11y violation を CI で blocker 化 (storybook test runner)
