/**
 * 提案手法の計算（色相環の推薦・トーン表）。純粋関数。React・DOM に依存しない。
 * V1（src/store/colorStore.ts の generateRecommendedColors / generateRecommendedTones / quantizeHue）と
 * 同じ出力になることを tests/v2-proposed.test.mjs が確かめる。
 */
import chroma from 'chroma-js';
import { PROPOSED_SCHEMES } from './schemes.ts';

/** 色相環の量子化の刻み（度）。V1 の quantizeHue と同じ */
export const HUE_STEP = 15;
/** トーン表の彩度（左→右）と明度（上→下）。単位は %。V1 の generateRecommendedTones と同じ */
export const TONE_SATURATIONS = [20, 40, 60, 80] as const;
export const TONE_LIGHTNESSES = [80, 60, 40, 20] as const;

export function quantizeHue(hue: number): number {
  return Math.round(hue / HUE_STEP) * HUE_STEP;
}

/** 0〜360 に正規化した色相（無彩色は 0） */
export function hueOf(hex: string): number {
  const h = chroma(hex).get('hsl.h');
  return Number.isNaN(h) ? 0 : ((h % 360) + 360) % 360;
}

export function hueDistance(a: number, b: number): number {
  const diff = Math.abs(a - b);
  return Math.min(diff, 360 - diff);
}

export interface HueRecommendation {
  readonly hex: string;
  /** 基準色からの角度（度）。基準色自身は 0 */
  readonly angle: number;
}

/** 配色技法の角度に従う色相推薦。基準色に近い色相の順（V1 の既定の並び） */
export function hueRecommendations(baseHex: string, schemeId: string): HueRecommendation[] {
  const scheme = PROPOSED_SCHEMES.find(s => s.id === schemeId);
  if (!scheme) return [];
  const base = chroma(baseHex);
  const hue = base.get('hsl.h') || 0;
  const saturation = base.get('hsl.s');
  const lightness = base.get('hsl.l');
  const baseHue = hue;
  return scheme.angles
    .map(angle => ({ angle, hex: chroma.hsl((hue + angle) % 360, saturation, lightness).hex() }))
    .sort((a, b) => hueDistance(baseHue, chroma(a.hex).get('hsl.h') || 0) - hueDistance(baseHue, chroma(b.hex).get('hsl.h') || 0));
}

export interface ToneRow {
  readonly lightness: number;
  readonly cells: readonly { readonly saturation: number; readonly hex: string }[];
}

/** トーン表（4×4）。色相だけ引数の色から取り、彩度・明度は固定の段階 */
export function toneTable(hex: string): ToneRow[] {
  const hue = chroma(hex).get('hsl.h') || 0;
  return TONE_LIGHTNESSES.map(lightness => ({
    lightness,
    cells: TONE_SATURATIONS.map(saturation => ({ saturation, hex: chroma.hsl(hue, saturation / 100, lightness / 100).hex() })),
  }));
}

/** 表の中で、指定色にいちばん近いマス（現在の色に印を付けるため）。距離は V1 と同じ deltaE（CIE2000） */
export function closestToneCell(rows: readonly ToneRow[], hex: string): { row: number; col: number } | null {
  let best: { row: number; col: number } | null = null;
  let bestDistance = Infinity;
  for (const [r, row] of rows.entries()) {
    for (const [c, cell] of row.cells.entries()) {
      const distance = chroma.deltaE(cell.hex, hex);
      if (distance < bestDistance) { bestDistance = distance; best = { row: r, col: c }; }
    }
  }
  return best;
}

/** 色相環の位置（絶対色相）から、基準色の色相だけを差し替えた色。彩度・明度は基準色のまま */
export function withHue(baseHex: string, hue: number): string {
  const base = chroma(baseHex);
  return chroma.hsl(hue, base.get('hsl.s'), base.get('hsl.l')).hex();
}
