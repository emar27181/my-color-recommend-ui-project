/**
 * 刷新版の状態。V1 の colorStore / experimentStore は読まない（研究ロジックを守る）。
 * 「今の色」を中心にして、色相環・トーン表・パレットが同じ色を共有する。
 */
import { create } from 'zustand';
import { DEFAULT_SCHEME_ID } from '../domain/proposed/schemes.ts';
import { quantizeHue, withHue } from '../domain/proposed/recommend.ts';
import { DEFAULT_BASE_HEX, MAX_PALETTE_COLORS } from '../domain/defaults.ts';
import { normalizeHex } from '../domain/color.ts';
import { loadPalette, loadTheme, savePalette, saveTheme, type Theme } from '../adapters/storage.ts';

export interface FlowState {
  /** 基準色（色相推薦の元） */
  baseHex: string;
  schemeId: string;
  /** トーン表の元になる色相の色（色相環の点を選ぶと変わる） */
  hueHex: string;
  /** 今の色（塗る・追加する・コピーする対象） */
  currentHex: string;
  palette: string[];
  theme: Theme;
  setBaseColor: (hex: string) => void;
  setBaseHue: (hue: number) => void;
  setScheme: (id: string) => void;
  pickHue: (hex: string) => void;
  pickTone: (hex: string) => void;
  pickFromPalette: (hex: string) => void;
  togglePalette: (hex: string) => void;
  toggleTheme: () => void;
}

export const useFlow = create<FlowState>((set, get) => ({
  baseHex: DEFAULT_BASE_HEX,
  schemeId: DEFAULT_SCHEME_ID,
  hueHex: DEFAULT_BASE_HEX,
  currentHex: DEFAULT_BASE_HEX,
  palette: loadPalette(),
  theme: loadTheme(),
  setBaseColor: hex => {
    const normalized = normalizeHex(hex);
    if (normalized) set({ baseHex: normalized, hueHex: normalized, currentHex: normalized });
  },
  setBaseHue: hue => {
    const next = withHue(get().baseHex, quantizeHue(hue) % 360).toUpperCase();
    set({ baseHex: next, hueHex: next, currentHex: next });
  },
  setScheme: id => set(state => ({ schemeId: id, hueHex: state.baseHex, currentHex: state.baseHex })),
  pickHue: hex => set({ hueHex: hex, currentHex: hex }),
  pickTone: hex => set({ currentHex: hex }),
  pickFromPalette: hex => set({ hueHex: hex, currentHex: hex }),
  togglePalette: hex => {
    const palette = get().palette;
    const next = palette.includes(hex) ? palette.filter(c => c !== hex) : palette.length < MAX_PALETTE_COLORS ? [...palette, hex] : palette;
    if (next !== palette) { savePalette(next); set({ palette: next }); }
  },
  toggleTheme: () => {
    const theme: Theme = get().theme === 'dark' ? 'light' : 'dark';
    saveTheme(theme);
    set({ theme });
  },
}));
