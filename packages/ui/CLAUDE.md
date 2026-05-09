# @liquid/ui

shadcn/ui (style: new-york, baseColor: neutral) 派生コンポーネントライブラリ。

## 構造

- `src/components/ui/` — shadcn 由来コンポーネント (`<name>.tsx` + `<name>.figma.tsx`)
- `src/components/composed/` — 自社固有の組み合わせコンポーネント
- `src/lib/utils.ts` — `cn` ヘルパー (clsx + tailwind-merge)
- `src/hooks/` — 共通フック
- `src/index.ts` — バレル export

## 追加方法

ルートから `pnpm ui:add <name>` のみ。`packages/ui` 内で直接 `cd` しないこと。`components.json` の `aliases.ui` に従って `src/components/ui/<name>.tsx` に展開される。

## 編集ルール

- shadcn 由来コンポーネントの編集は最小限に。改造したい場合は `composed/` に派生を作る (再 add で上書きされない)。
- variant 追加は `cva` の構造を尊重 (compound variants で破綻しないように)。
- すべてのコンポーネントに `<name>.figma.tsx` を作成し、Figma UI Kit (community 1342715840824755935 を duplicate した自社ファイル) の対応 node とマッピング。

## peerDependencies

React 19 / React DOM 19 のみ。Tailwind は消費側 (Next.js / Storybook) が `@liquid/tokens/globals.css` 経由で読み込む。

## exports field のメンテ

新コンポーネント追加時は `src/index.ts` のバレルに `export * from "./components/ui/<name>";` を 1 行足す。個別パス export (`./components/ui/<name>`) は `package.json` の `exports` でワイルドカード対応済みなので追加不要。
