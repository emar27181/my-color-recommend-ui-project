import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PROPOSED_SCHEMES } from '../src/v2next/domain/proposed/schemes.ts';
import { hueRecommendations, toneTable, quantizeHue, closestToneCell, TONE_SATURATIONS, TONE_LIGHTNESSES, HUE_STEP } from '../src/v2next/domain/proposed/recommend.ts';

// 正解データは V1 を実際に動かして取ったもの（scripts/gen-proposed-golden.mjs）。V1 は変更しない。
const golden = JSON.parse(readFileSync(new URL('./fixtures/proposed-golden.json', import.meta.url), 'utf8'));

test('配色技法は V1 と同じ id・角度・並び（18パターン）', () => {
  assert.equal(PROPOSED_SCHEMES.length, 18);
  assert.deepEqual(PROPOSED_SCHEMES.map(s => ({ id: s.id, angles: [...s.angles] })), golden.schemes);
});

test('色相推薦は V1 と総当たりで一致（18技法 × 17基準色）', () => {
  let checked = 0;
  for (const base of golden.bases) for (const s of PROPOSED_SCHEMES) {
    const expected = golden.hueRecommendations[base + '|' + s.id];
    assert.deepEqual(hueRecommendations(base, s.id).map(r => r.hex), expected, `${base} ${s.id}`);
    checked++;
  }
  assert.equal(checked, 18 * 17);
});

test('トーン表は V1 と総当たりで一致（基準色17色 × 4×4）', () => {
  for (const base of golden.bases) {
    const flat = toneTable(base).flatMap(row => row.cells.map(c => c.hex));
    assert.equal(flat.length, 16);
    assert.deepEqual(flat, golden.tones[base], base);
  }
});

test('トーン表の軸: 彩度は左→右に 20/40/60/80、明度は上→下に 80/60/40/20', () => {
  assert.deepEqual([...TONE_SATURATIONS], [20, 40, 60, 80]);
  assert.deepEqual([...TONE_LIGHTNESSES], [80, 60, 40, 20]);
  const rows = toneTable('#b51a00');
  assert.deepEqual(rows.map(r => r.lightness), [80, 60, 40, 20]);
  assert.ok(rows.every(r => r.cells.map(c => c.saturation).join() === '20,40,60,80'));
});

test('色相の量子化は V1 の quantizeHue と一致（15度刻み）', () => {
  assert.equal(HUE_STEP, 15);
  for (const [input, expected] of golden.quantizeHue) assert.equal(quantizeHue(input), expected, String(input));
});

test('現在の色にいちばん近いマスを返す（トーン表の中の色はそのマス自身）', () => {
  const rows = toneTable('#336699');
  assert.deepEqual(closestToneCell(rows, rows[2].cells[3].hex), { row: 2, col: 3 });
  assert.equal(closestToneCell([], '#336699'), null);
});
