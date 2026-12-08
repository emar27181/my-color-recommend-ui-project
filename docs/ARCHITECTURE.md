# ARCHITECTURE（刷新版 src/v2next の構成と依存の向き）

> 骨組み。Phase 1 以降の実装に合わせて更新する。計画の正本は `V2_RENEWAL_PLAN.md` §3.2〜3.3。

依存は上から下へだけ向ける: pages → templates → organisms(features) → molecules → atoms → design(tokens)。
domain / state / adapters は UI を知らない。

| ディレクトリ | 意味 |
|---|---|
| `src/v2next/ui/atoms` | デザイントークンだけを知る部品。文言・context を持たない |
| `src/v2next/ui/molecules` | atoms の組み合わせ方だけを知る |
| `src/v2next/ui/templates` | AppShell（画面幅ごとの grid 配置） |
| `src/v2next/features/*` | 色・キャンバス・パレットの概念を知る organisms |
| `src/v2next/domain` | 純粋関数（推薦・トーン・抽出・パレット・出力・キャンバス） |
| `src/v2next/state` | 刷新版専用の状態。V1 のストアは読まない |
| `src/v2next/adapters` | localStorage（版番号つき・unknown で受けて検証）、clipboard、画像読み込み |
| `src/routing/landing.ts` | URL と版の対応の唯一の定義元 |

禁止する向き（テストで検査）: `src/v2next` → `src/store/colorStore`・`experimentStore`・`src/components`。
