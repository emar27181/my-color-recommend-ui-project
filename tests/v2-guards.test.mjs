import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { GUARD_SPEC, checkAll, findHardcodedValues, findRawControls, findForbiddenImports, findSubFloorFontSizes } from '../scripts/lib/v2next-guards.mjs';
import { BREAKPOINTS } from '../src/v2/design/breakpoints.ts';

const ROOT = new URL('../src/v2next', import.meta.url).pathname;
const walk = dir => readdirSync(dir).flatMap(n => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

test('刷新版（src/v2next）は規約違反を含まない', () => {
  if (!existsSync(ROOT)) return; // Phase 1 で作られるまでは対象なし
  const files = walk(ROOT).filter(p => /\.(tsx?|css)$/.test(p)).map(path => ({ path, source: readFileSync(path, 'utf8') }));
  assert.deepEqual(checkAll(files), []);
});

// 落ちないガードは無いのと同じ。わざと違反を入れて検出されることを確かめる。
test('ガード自身: 違反を検出できる', () => {
  assert.equal(findHardcodedValues('a/x.css', '.a{color:#fff}').length, 1);
  assert.equal(findHardcodedValues('a/x.css', '.a{padding:12px}').length, 1);
  assert.equal(findHardcodedValues('a/x.tsx', 'style={{background:"rgba(0,0,0,.5)"}}').length, 1);
  assert.equal(findHardcodedValues('a/design/tokens.css', '--x:#fff;--y:12px').length, 0);
  assert.equal(findRawControls('a/page.tsx', '<div><button>x</button></div>').length, 1);
  assert.equal(findRawControls('a/ui/atoms/Button.tsx', '<button>x</button>').length, 0);
  assert.equal(findForbiddenImports('a/p.tsx', "import { useColorStore } from '../../store/colorStore'").length, 1);
  assert.equal(findForbiddenImports('a/p.tsx', "import { x } from '../state/palette'").length, 0);
  assert.equal(findSubFloorFontSizes('a/t.css', '--crv2-fs-micro: 11px').length, 1);
  assert.equal(findSubFloorFontSizes('a/t.css', '--crv2-fs-caption: 12px').length, 0);
});

test('段階の数が計画（§3.1）どおりに固定されている', () => {
  assert.deepEqual(GUARD_SPEC.fontSizeSteps, [12, 14, 16, 20, 24]);
  assert.equal(Math.min(...GUARD_SPEC.fontSizeSteps), 12);
  assert.deepEqual(GUARD_SPEC.controlHeights, { md: 44, sm: 24 });
  assert.deepEqual(GUARD_SPEC.breakpoints, [BREAKPOINTS.tinyPhoneMax, BREAKPOINTS.phoneMax, BREAKPOINTS.tabletMax]);
});
