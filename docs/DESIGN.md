# DESIGN（刷新版のデザイン規格）

> 骨組み。値の正本は Phase 1 で導入する design-kit（`--wpk-*`）と `src/v2next/design/tokens.css`。
> ここには値を複製せず、段階と選び方だけを書く。計画: `V2_RENEWAL_PLAN.md` §3.1。旧 V2.0 の規格は `V2_DESIGN.md`（凍結）。

- 文字: caption / body / input・title / heading / display の5段階（12〜24px、12px が下限）。入力欄は 16px 固定。
- 余白: 2 / 4 / 6 / 8 / 10 / 12 / 16 / 20 / 24 / 40。
- 角丸: control / card / pill の役割で選ぶ。
- 操作部品の高さ: md=44px（指で押す）と sm=24px（補助）の2段階。同じ行は同じ段階。
- 画面幅: 360 / 760 / 1100（`src/v2/design/breakpoints.ts` と同値。Phase 1 で刷新版へ移す）。
- 状態は塗りで示し、外形（枠線・文字の太さ）は変えない。色だけで状態を示さない。
- 色見本の上の文字は、コントラスト判定の関数に決めさせる。ユーザーが選んだ HEX の `backgroundColor` だけは直書きの例外。
- 検査: `npm run test:guards`（直書き・生コントロール・段階・依存の向き）。実描画の分布: `npm run audit:styles`。
