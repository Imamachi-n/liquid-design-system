# docs/spec

実装計画・設計判断・調査メモなどの **plan/spec 系ドキュメントの正本** を保管するディレクトリ。

ルート [`CLAUDE.md`](../../CLAUDE.md) の「ドキュメント運用ルール」セクションで MUST レベル ルールとして規定されている。

## 配下に置くもの

- 実装計画 (Plan mode で生成した plan ファイルの正本転記版)
- 設計判断 (ADR 風メモ — 採用と却下の選択肢、トレードオフ、結論)
- 調査ログ (技術検証、性能調査、ベンダー比較)
- バグ / インシデント postmortem (再発防止策まで含む)

## 配下に置かないもの

- コード本体やテストコード (各 package 配下)
- 一般的な README (各 package の `README.md`)
- 仕様確定後の API ドキュメント (Storybook MDX に書く)
- ふわっとしたメモ (Notion など repo 外でやる)

## ファイル命名規約

形式: `YYYY-MM-DD-<topic-in-kebab-case>.md`

- **日付プレフィクス必須**: 時系列の追跡を容易にする。後で振り返るときに作成順で並ぶ。
- **トピック名は内容を一目で表す具体名詞句にする**:
  - ✅ `2026-05-09-liquid-design-system-monorepo-bootstrap.md`
  - ✅ `2026-06-01-button-component-figma-code-connect-mapping.md`
  - ✅ `2026-07-15-storybook-foundations-mdx-ia-redesign.md`
  - ❌ `pnpm-monorepo-tidy-marshmallow.md` (Plan mode のランダム自動命名)
  - ❌ `plan.md` / `notes.md` (汎用すぎ)
  - ❌ `2026-05-09-update.md` (中身不明)

## テンプレート

新規 spec を起こすときは以下の構成を踏襲する:

```markdown
# <タイトル: 内容を簡潔に>

## Context

なぜこの spec を書くか。背景・問題・解決したいこと。

## 方針

採用するアプローチ。複数案がある場合は最後の「決断ポイント」セクションに比較表を作る。

## 構成

ファイル構造、データフロー、API 仕様など。図 (mermaid) や表を活用。

## 実装手順

Phase 分けして書く。Phase ごとに「内容 / 検証方法」を明記。

## 検証 (受け入れ基準)

| # | 確認 | 期待結果 |
| --- | --- | --- |
| 1 | ... | ... |

## 決断ポイント

| # | 決断 | 採用 | 却下案 | トレードオフ |
| --- | --- | --- | --- | --- |
| 1 | ... | ... | ... | ... |
```

## 運用ルール

- **1 トピック 1 ファイル**。500 行を超えたら分割を検討。
- **廃止された計画は削除しない**。`docs/spec/archive/` に移動する (歴史を残すため)。
- **Plan mode との連携**: Claude Code の Plan mode で生成された計画ファイル (例: `~/.claude/plans/<random>.md`) は、最終承認後に **必ず内容に即した名前にリネームして** 当ディレクトリにコピー/移動する。Plan mode のランダム自動命名のままで commit しない。

## archive

`docs/spec/archive/` に移動するタイミング:

- 該当機能が削除された
- 別 spec によって完全に置き換えられた
- 検討段階で却下された案 (今後参照しないが履歴として残す)
