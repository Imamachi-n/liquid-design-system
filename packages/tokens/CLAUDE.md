# @liquid/tokens

Tailwind v4 のトークン定義。Single Source of Truth。Figma UI Kit (community 1342715840824755935 を duplicate した自社ファイル) の Variables と 1:1 同期。

## ファイル

- `src/styles/globals.css` — Tailwind 本体 import + `@source` + `@theme inline` ブロック (shadcn 命名ブリッジ込み) + `:root` / `.dark` のトークン値 + `@layer base`
- `src/styles/theme.css` — 純粋なトークン値のみ (`@theme inline` 抜き)。将来 shadcn 命名から脱したい場合や別バンドラから直接参照したい場合用
- `src/index.ts` — JS から参照する型/値 (radius など)

## 編集時の注意

- 新トークン追加は `:root` と `.dark` 両方を更新。片方だけ更新するとダークモードで破綻する。
- shadcn 標準命名 (`--primary` 等) を変えるときは `@liquid/ui` 全コンポーネントを `rg "primary|secondary|..."` で grep して整合性を確認する。
- `@source` のパスは monorepo の相対パス (`../../../ui/src/**/*.{ts,tsx}`)。パッケージ移動時に必ず更新する。
- 値は OKLCH 推奨 (sRGB の hex は避ける)。Figma UI Kit が OKLCH 採用なので追従。

## 同期方向

**Figma → コード**。新トークン追加時は Figma Variables を先に更新し、CSS を追従させる。コードから先に追加した場合は Figma 側にも同じ変数を追加して双方向を保つ。
