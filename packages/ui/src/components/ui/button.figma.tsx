/**
 * Figma Code Connect mapping for Button.
 *
 * TODO: Figma UI Kit (community fileKey: 1342715840824755935) を自社 org に
 * Duplicate した後、以下を実施する:
 *   1. duplicate 後ファイルで Button コンポーネントの node-id を取得
 *   2. 下記の `figma.connect` 第 2 引数の URL を差し替え
 *   3. UI kit の Variant プロパティ名と props のキーが一致しているか確認
 *   4. `pnpm figma:publish:dry` で検証 → `pnpm figma:publish`
 *
 * 参考: https://www.figma.com/code-connect-docs/
 */
import figma from "@figma/code-connect";

import { Button } from "@liquid/ui";

figma.connect(
  Button,
  // Duplicate 後の自社ファイル URL に差し替え
  "https://www.figma.com/design/REPLACE_WITH_FILE_KEY/Liquid?node-id=REPLACE-WITH-NODE-ID",
  {
    props: {
      variant: figma.enum("Variant", {
        Default: "default",
        Secondary: "secondary",
        Outline: "outline",
        Ghost: "ghost",
        Link: "link",
        Destructive: "destructive",
      }),
      size: figma.enum("Size", {
        Default: "default",
        Small: "sm",
        Large: "lg",
        Icon: "icon",
      }),
      disabled: figma.boolean("Disabled"),
      children: figma.children("*"),
    },
    example: ({ variant, size, disabled, children }) => (
      <Button variant={variant} size={size} disabled={disabled}>
        {children}
      </Button>
    ),
  },
);
