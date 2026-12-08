// V1（src/store/colorStore.ts）の提案手法の出力を、実際に動かして取り、tests/fixtures/proposed-golden.json に書く。
// V2 刷新版の domain/proposed が V1 と同じ出力かを tests/v2-proposed.test.mjs が照合するための正解データ。
// 使い方: npm run dev（ポート 5179）→  PLAYWRIGHT_MODULE=... GOLDEN_URL=http://localhost:5179 npm run gen:golden
import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.GOLDEN_URL || 'http://localhost:5173';
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(base + '/classic', { waitUntil: 'networkidle' });
  const golden = await page.evaluate(async () => {
    const m = await import('/src/store/colorStore.ts');
    const chroma = (await import('/node_modules/.vite/deps/chroma-js.js')).default;
    const store = m.useColorStore;
    // 12 色相（鮮やか）＋ 研究版の既定色 ＋ 無彩色・端の色
    const bases = [...Array.from({ length: 12 }, (_, i) => chroma.hsl(i * 30, 0.7, 0.5).hex()), '#b51a00', '#808080', '#101010', '#f0f0f0', '#336699'];
    const schemes = m.COLOR_SCHEMES.map(s => ({ id: s.id, angles: s.angles }));
    const hueRecommendations = {}; const tones = {};
    for (const baseColor of bases) {
      store.getState().generateRecommendedTones(baseColor);
      tones[baseColor] = store.getState().recommendedTones.slice();
      for (const s of schemes) {
        store.setState({ baseColor, selectedScheme: s.id });
        store.getState().generateRecommendedColors();
        hueRecommendations[baseColor + '|' + s.id] = store.getState().recommendedColors.slice();
      }
    }
    const quantizeHue = [0, 7, 7.5, 8, 22, 22.5, 37.5, 90, 179, 352, 359].map(h => [h, m.quantizeHue(h)]);
    return { schemes, bases, hueRecommendations, tones, quantizeHue };
  });
  await writeFile(new URL('../tests/fixtures/proposed-golden.json', import.meta.url), JSON.stringify(golden, null, 1) + '\n');
  console.log('schemes', golden.schemes.length, 'bases', golden.bases.length, 'hueRecommendations', Object.keys(golden.hueRecommendations).length);
} finally { await browser.close(); }
