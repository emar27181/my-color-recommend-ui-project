# ADR 0001: V2 刷新版は既存の版を残して追加する

- 状態: 提案（2026-12-08）
- 背景: V1（研究版）は論文の URL から参照されている。V2.0（PR #8）はパレット作成だけで、V1 の中心機能（キャンバス塗り）が無く、スマホで縦に長い。
- 決定: 刷新版は別ディレクトリ `src/v2next/` に**追加**する。V1・V2.0 の URL・画面・保存データは消さず、上書きしない。URL と版の対応は `src/routing/landing.ts` に一元化する。
- 捨てた案:
  - V2.0 を直接書き換える → 比較できず、戻せない。
  - V1 を改修する → 研究ロジック・実験データを守れない。
- 結果: 刷新版は V1 の `colorStore` / `experimentStore` / `src/components` を import しない（`tests/v2-guards.test.mjs` が検査）。
- 正本: `docs/V2_RENEWAL_PLAN.md`
