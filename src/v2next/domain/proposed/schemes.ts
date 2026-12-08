/**
 * 提案手法の配色技法（色相環上の角度）。正本は V1 の COLOR_SCHEMES（src/store/colorStore.ts）。
 * V1 のコードは変更しない代わりに、tests/v2-proposed.test.mjs が V1 の実行結果（tests/fixtures/proposed-golden.json）と
 * 総当たりで照合する。ここを直したら `npm run gen:golden` で取り直して差分を確認する。
 * 表示名は持たない（文言は design/copy.ts）。
 */
export interface ProposedScheme {
  /** V1 の id と同一（保存・照合のキー） */
  readonly id: string;
  /** 技法の系統。文言の見出しにする */
  readonly family: SchemeFamily;
  /** 基準色の色相を 0 とした角度（度）。負の値は反時計回り */
  readonly angles: readonly number[];
}

export type SchemeFamily =
  | 'identity' | 'analogous' | 'intermediate' | 'opponent' | 'dyad' | 'dominant'
  | 'triad' | 'splitComplementary' | 'tetrad' | 'pentad' | 'hexad';

export const PROPOSED_SCHEMES: readonly ProposedScheme[] = [
  { id: 'identity', family: 'identity', angles: [0] },
  { id: 'analogous_1', family: 'analogous', angles: [0, 30] },
  { id: 'analogous_2', family: 'analogous', angles: [0, -30] },
  { id: 'intermediate_1', family: 'intermediate', angles: [0, 90] },
  { id: 'intermediate_2', family: 'intermediate', angles: [0, -90] },
  { id: 'opponent_1', family: 'opponent', angles: [0, 135] },
  { id: 'opponent_2', family: 'opponent', angles: [0, -135] },
  { id: 'complementary', family: 'dyad', angles: [0, 180] },
  { id: 'dominant_1', family: 'dominant', angles: [0, 30, -30] },
  { id: 'dominant_2', family: 'dominant', angles: [0, 30, 60] },
  { id: 'dominant_3', family: 'dominant', angles: [0, -30, -60] },
  { id: 'triadic', family: 'triad', angles: [0, 120, 240] },
  { id: 'split_complementary_1', family: 'splitComplementary', angles: [0, 150, 210] },
  { id: 'split_complementary_2', family: 'splitComplementary', angles: [0, 60, 210] },
  { id: 'split_complementary_3', family: 'splitComplementary', angles: [0, 150, 300] },
  { id: 'tetradic', family: 'tetrad', angles: [0, 90, 180, 270] },
  { id: 'pentad', family: 'pentad', angles: [0, 72, 144, 216, 288] },
  { id: 'hexad', family: 'hexad', angles: [0, 60, 120, 180, 240, 300] },
];

export const DEFAULT_SCHEME_ID = 'complementary';
