// 描画された全要素の computed style を集計し、画面に実在する値の種類と件数を JSON で出す。
// 使い方: npm run dev で起動した URL に対して  AUDIT_URL=http://localhost:5173 AUDIT_PATH=/classic node scripts/audit-rendered-styles.mjs
// 出力先は artifacts/audit/（コミットしない）。結果の要約は docs/V2_RENEWAL_PLAN.md §6 へ手で書き写す。
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';

// playwright は devDependency に入れていない。無ければ PLAYWRIGHT_MODULE（例: /opt/node-tools/node_modules/playwright）を指定する。
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.AUDIT_URL || 'http://localhost:5173';
const path = process.env.AUDIT_PATH || '/';
const views = [[320, 740], [390, 844], [820, 1180], [1440, 900]];
const outDir = 'artifacts/audit';
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const report = [];
try {
  for (const [w, h] of views) {
    for (const scheme of ['dark', 'light']) {
      const page = await browser.newPage({ viewport: { width: w, height: h }, colorScheme: scheme });
      await page.goto(base + path, { waitUntil: 'networkidle' });
      await page.waitForTimeout(1500);
      const data = await page.evaluate(() => {
        const count = (o, k) => { o[k] = (o[k] || 0) + 1; };
        const fontSize = {}, radius = {}, controlHeight = {};
        let smallTargets = 0;
        for (const el of document.body.querySelectorAll('*')) {
          if (el.offsetParent === null && getComputedStyle(el).position !== 'fixed') continue;
          const cs = getComputedStyle(el);
          if ([...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) count(fontSize, cs.fontSize);
          if (cs.borderRadius !== '0px') count(radius, cs.borderRadius);
          if (el.matches('button,a[href],input,select,textarea,[role=button],[role=radio],[role=tab]')) {
            const r = el.getBoundingClientRect();
            if (r.height) { count(controlHeight, Math.round(r.height) + 'px'); if (r.height < 44) smallTargets++; }
          }
        }
        const de = document.documentElement;
        return { overflowX: de.scrollWidth > de.clientWidth, documentHeight: de.scrollHeight, fontSize, radius, controlHeight, targetsUnder44: smallTargets };
      });
      report.push({ path, width: w, height: h, scheme, ...data });
      await page.close();
    }
  }
} finally { await browser.close(); }
const file = `${outDir}/${path.replace(/\W+/g, '_') || 'root'}.json`;
await writeFile(file, JSON.stringify(report, null, 2));
console.log('wrote', file);
for (const r of report) console.log(`${r.width}x${r.height} ${r.scheme}: fontSize種類=${Object.keys(r.fontSize).length} radius種類=${Object.keys(r.radius).length} 44px未満=${r.targetsUnder44} 横はみ出し=${r.overflowX}`);
