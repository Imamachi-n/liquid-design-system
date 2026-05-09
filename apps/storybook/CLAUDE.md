# @liquid/storybook

Liquid Design System の単一ドキュメント。Foundations / Components / Patterns の 3 階層構成。

## 階層方針

- **Foundations**: デザイン原則とトークン (Introduction / Design Principles / Colors / Typography / Spacing / Radius / Shadow / Iconography)。MDX のみ。
- **Components**: 各コンポーネントの `<Name>.stories.tsx` (CSF) + 必要に応じて `<Name>.mdx` (usage / do-don't)。
- **Patterns**: 複数コンポーネントを組み合わせた実例 (Form Layout, Empty State, etc)。MDX 中心。

## ストーリー作成テンプレート

- すべての variant を Story として列挙する (Default / Secondary / Outline / ... の個別 + AllVariants の網羅 Story)。
- `tags: ["autodocs"]` を付与して Args Table の自動生成を活用する。
- a11y addon が pass するか必ず確認 (`addon-a11y` パネル)。
- ダーク / ライト両方で破綻しないか themes addon で確認。
- icon-only ボタンには `aria-label` を必ず Story 経由で渡す。

## docgen

TypeScript の prop 型から自動生成 (`reactDocgen: "react-docgen-typescript"`)。`@param` / インラインコメントを書くと Args Table の Description カラムに反映される。

## 起動 / ビルド

- `pnpm storybook` — http://localhost:6006
- `pnpm storybook:build` — `apps/storybook/storybook-static/` に static export

## CSS

`@liquid/tokens/globals.css` を `.storybook/preview.css` で 1 行 import。Storybook 固有の CSS 上書きはここに集約。
