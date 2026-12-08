/** localStorage の入出力。外から来る値は unknown で受けて検証する。パレットは版番号つきで保存する。 */
import { normalizeHex } from '../domain/color.ts';
import { MAX_PALETTE_COLORS } from '../domain/defaults.ts';

export const STORAGE_KEYS = {
  palette: 'color-recommendation:v2next:palette',
  theme: 'color-recommendation:v2next:theme',
  /** V2.0 のキー。読むだけで、書き換えない（既存の版のデータを守る） */
  legacyV2Palette: 'color-recommendation:v2:palette',
} as const;

export const PALETTE_SCHEMA_VERSION = 1;

export function sanitizePalette(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  for (const item of value) {
    const hex = typeof item === 'string' ? normalizeHex(item) : null;
    if (hex) seen.add(hex);
    if (seen.size >= MAX_PALETTE_COLORS) break;
  }
  return [...seen];
}

function read(key: string): unknown {
  try { const raw = localStorage.getItem(key); return raw === null ? undefined : JSON.parse(raw); } catch { return undefined; }
}

/** 新しいキー → 無ければ V2.0 のパレットを読む（書き込みは新しいキーにだけ行う） */
export function loadPalette(): string[] {
  const current = read(STORAGE_KEYS.palette);
  if (current && typeof current === 'object' && !Array.isArray(current) && (current as { v?: unknown }).v === PALETTE_SCHEMA_VERSION) {
    return sanitizePalette((current as { colors?: unknown }).colors);
  }
  return sanitizePalette(read(STORAGE_KEYS.legacyV2Palette));
}

export function savePalette(colors: readonly string[]): void {
  try { localStorage.setItem(STORAGE_KEYS.palette, JSON.stringify({ v: PALETTE_SCHEMA_VERSION, colors })); } catch { /* 保存できなくても動く */ }
}

export type Theme = 'light' | 'dark';
export function loadTheme(): Theme {
  try { const v = localStorage.getItem(STORAGE_KEYS.theme); if (v === 'light' || v === 'dark') return v; } catch { /* 既定へ */ }
  return 'dark';
}
export function saveTheme(theme: Theme): void {
  try { localStorage.setItem(STORAGE_KEYS.theme, theme); } catch { /* 保存できなくても動く */ }
}
