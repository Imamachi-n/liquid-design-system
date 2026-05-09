# @liquid/playground

`@liquid/ui` 検証用 Next.js 15 (App Router) アプリ。

## 役割

- 新規コンポーネントを実アプリ環境で動作確認
- Server Components / Client Components 両方での挙動検証
- ダーク / ライト切替の動作検証

## 編集方針

- `app/` 配下に検証ページを `app/play/<topic>/page.tsx` として追加 (Storybook に移行する前の試作場所)。
- グローバル CSS は `app/globals.css` で `@import "@liquid/tokens/globals.css";` のみ。トークン値の上書きや独自 `@theme` を書かない。
- `next.config.ts` の `transpilePackages: ["@liquid/ui", "@liquid/tokens"]` を維持 (Bundleless 戦略の必須要素)。
- 永続的な実装サンプルは Storybook の Patterns / Components MDX に移行する。playground はあくまで使い捨て検証スペース。

## 起動

ルートから `pnpm playground` (Turbopack 利用、http://localhost:3000)。
