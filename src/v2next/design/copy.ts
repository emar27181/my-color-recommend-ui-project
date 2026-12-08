/** 刷新版の表示文言の正本（ja / en）。実装の言葉（アルゴリズム名など）は画面に出さない。 */
import type { SchemeFamily } from '../domain/proposed/schemes.ts';

export interface V2NextStrings {
  appName: string;
  version: string;
  openClassic: string;
  openV2: string;
  themeToLight: string;
  themeToDark: string;
  baseColor: string;
  baseHex: string;
  baseHexInvalid: string;
  basePalette: string;
  wheel: string;
  wheelHelp: string;
  wheelBase: string;
  wheelPoint: string;
  scheme: string;
  tone: string;
  toneHelp: string;
  saturation: string;
  lightness: string;
  current: string;
  copyHex: string;
  copied: string;
  copyFailed: string;
  addToPalette: string;
  removeFromPalette: string;
  myPalette: string;
  paletteEmpty: string;
  paletteFull: string;
  copyAll: string;
  family: Record<SchemeFamily, string>;
  pattern: string;
}

export const V2_NEXT_COPY: Record<'ja' | 'en', V2NextStrings> = {
  ja: {
    appName: 'Color Recommendation', version: 'V2.1（提案手法）', openClassic: '従来版', openV2: 'V2.0',
    themeToLight: 'ライトに切り替え', themeToDark: 'ダークに切り替え',
    baseColor: '基準色', baseHex: '基準色のHEX', baseHexInvalid: 'HEXは #RRGGBB の形式で入力してください',
    basePalette: '基準色のパレット',
    wheel: '色相環', wheelHelp: '環をタップ・ドラッグで基準色の色相を変えます（15度刻み）。丸を押すとその色相のトーン表を表示します。',
    wheelBase: '基準色の色相', wheelPoint: '推薦色相',
    scheme: '配色技法',
    tone: 'トーン表', toneHelp: '選んだ色相の彩度×明度。押すとその色を使います。',
    saturation: '彩度', lightness: '明度',
    current: '今の色', copyHex: 'HEXをコピー', copied: 'コピーしました', copyFailed: 'コピーできませんでした',
    addToPalette: 'パレットに追加', removeFromPalette: 'パレットから外す',
    myPalette: 'マイパレット', paletteEmpty: '気に入った色を追加すると、ここに並びます', paletteFull: 'パレットがいっぱいです（最大12色）',
    copyAll: 'すべてコピー', pattern: 'パターン',
    family: {
      identity: 'アイデンティティ', analogous: 'アナロジー', intermediate: 'インターミディエート', opponent: 'オポーネント',
      dyad: 'ダイアード', dominant: 'ドミナント', triad: 'トライアド', splitComplementary: 'スプリットコンプリメンタリー',
      tetrad: 'テトラード', pentad: 'ペンタード', hexad: 'ヘクサード',
    },
  },
  en: {
    appName: 'Color Recommendation', version: 'V2.1 (proposed method)', openClassic: 'Classic', openV2: 'V2.0',
    themeToLight: 'Switch to light', themeToDark: 'Switch to dark',
    baseColor: 'Base color', baseHex: 'Base color HEX', baseHexInvalid: 'Enter HEX as #RRGGBB',
    basePalette: 'Base color palette',
    wheel: 'Hue wheel', wheelHelp: 'Tap or drag the ring to change the base hue (15 degree steps). Press a dot to see its tone table.',
    wheelBase: 'Base hue', wheelPoint: 'Recommended hue',
    scheme: 'Color scheme',
    tone: 'Tone table', toneHelp: 'Saturation by lightness of the chosen hue. Press a cell to use that color.',
    saturation: 'Saturation', lightness: 'Lightness',
    current: 'Current color', copyHex: 'Copy HEX', copied: 'Copied', copyFailed: 'Could not copy',
    addToPalette: 'Add to palette', removeFromPalette: 'Remove from palette',
    myPalette: 'My palette', paletteEmpty: 'Colors you add appear here', paletteFull: 'Palette is full (max 12)',
    copyAll: 'Copy all', pattern: 'Pattern',
    family: {
      identity: 'Identity', analogous: 'Analogous', intermediate: 'Intermediate', opponent: 'Opponent',
      dyad: 'Dyad', dominant: 'Dominant', triad: 'Triad', splitComplementary: 'Split complementary',
      tetrad: 'Tetrad', pentad: 'Pentad', hexad: 'Hexad',
    },
  },
};
