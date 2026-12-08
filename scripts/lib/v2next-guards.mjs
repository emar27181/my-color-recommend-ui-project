// 刷新版（src/v2next）の規約を機械的に守らせる検査。純粋関数だけを置き、tests/v2-guards.test.mjs が使う。
// 決まりの正本は docs/V2_RENEWAL_PLAN.md §4。上限・段階の数値はここだけに書く。
export const GUARD_SPEC = {
  fontSizeSteps: [12, 14, 16, 20, 24],
  controlHeights: { md: 44, sm: 24 },
  breakpoints: [360, 760, 1100],
  rawControls: ['button', 'input', 'select', 'textarea'],
  // 刷新版から読んではいけないもの（研究ロジックと旧UIを守る）
  forbiddenImports: [/store\/colorStore/, /store\/experimentStore/, /src\/components\//, /\.\.\/components\//, /pages\/Experiment/],
};

const HEX = /#[0-9a-fA-F]{3,8}\b/g;
const PX = /(?<![\w-])-?\d*\.?\d+px\b/g;
const RGBA = /\brgba?\(/g;

/** tokens.css・atoms は値の定義元なので直書きを許す。除外には必ず理由を書く。 */
export const GUARD_ALLOWLIST = [
  { pathEnds: 'design/tokens.css', reason: 'トークンの定義元' },
  { pathEnds: 'domain/defaults.ts', reason: '色データの既定値（UI の色ではない）' },
  { pathEnds: 'domain/color.ts', reason: 'コントラスト計算の基準（白・黒）。表示色ではない' },
  { pathEnds: 'design/breakpoints.css', reason: '画面幅の定義元（breakpoints.ts と同値をテストで確認）' },
];

const allowed = (path) => GUARD_ALLOWLIST.some(a => path.endsWith(a.pathEnds));

export function findHardcodedValues(path, source) {
  if (allowed(path)) return [];
  const body = source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  return [
    ...(body.match(HEX) ?? []).map(v => `色の直書き ${v}`),
    ...(body.match(PX) ?? []).map(v => `px の直書き ${v}`),
    ...(body.match(RGBA) ?? []).map(v => `rgba/rgb の直書き ${v}`),
  ].map(m => `${path}: ${m}`);
}

export function findRawControls(path, source) {
  if (/\/ui\/atoms\//.test(path)) return [];
  const re = new RegExp(`<(${GUARD_SPEC.rawControls.join('|')})[\\s>]`, 'g');
  return [...source.matchAll(re)].map(m => `${path}: 生の <${m[1]}>（atoms を使う）`);
}

export function findForbiddenImports(path, source) {
  return [...source.matchAll(/from\s+['"]([^'"]+)['"]/g)]
    .filter(m => GUARD_SPEC.forbiddenImports.some(re => re.test(m[1])))
    .map(m => `${path}: 禁止された import ${m[1]}`);
}

export function findSubFloorFontSizes(path, source) {
  const floor = Math.min(...GUARD_SPEC.fontSizeSteps);
  return [...source.matchAll(/--[\w-]*fs-[\w-]*:\s*(\d+)px/g)]
    .filter(m => Number(m[1]) < floor)
    .map(m => `${path}: 文字サイズ ${m[1]}px は下限 ${floor}px 未満`);
}

export function checkAll(files) {
  return files.flatMap(({ path, source }) => [
    ...(/\.(tsx?|css)$/.test(path) ? findHardcodedValues(path, source) : []),
    ...(/\.tsx$/.test(path) ? findRawControls(path, source) : []),
    ...(/\.tsx?$/.test(path) ? findForbiddenImports(path, source) : []),
    ...(/\.css$/.test(path) ? findSubFloorFontSizes(path, source) : []),
  ]);
}
