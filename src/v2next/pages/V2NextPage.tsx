import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import chroma from 'chroma-js';
import { COLOR_ROUTES } from '../../routing/landing.ts';
import { IconButton } from '../ui/atoms/Button.tsx';
import { LinkButton } from '../ui/atoms/LinkButton.tsx';
import { Icon } from '../ui/atoms/Icon.tsx';
import { SegmentedControl } from '../ui/molecules/SegmentedControl.tsx';
import { HueWheel } from '../features/hue-wheel/HueWheel.tsx';
import { ToneTable } from '../features/tone-table/ToneTable.tsx';
import { BaseColorPalette } from '../features/palette/BaseColorPalette.tsx';
import { PaletteTray } from '../features/palette/PaletteTray.tsx';
import { PROPOSED_SCHEMES } from '../domain/proposed/schemes.ts';
import { hueRecommendations, toneTable } from '../domain/proposed/recommend.ts';
import { BASE_PALETTE_HUE_STEP } from '../domain/defaults.ts';
import { V2_NEXT_COPY } from '../design/copy.ts';
import { useFlow } from '../state/flow.ts';
import '../design/tokens.css';
import '../design/components.css';
import '../design/breakpoints.css';

/** 基準色の候補: 色相を等間隔に並べた鮮やかな色（V1 の色相パレットと同じ考え方） */
const BASE_PALETTE = Array.from({ length: 360 / BASE_PALETTE_HUE_STEP }, (_, i) => chroma.hsl(i * BASE_PALETTE_HUE_STEP, 1, 0.5).hex().toUpperCase());

export default function V2NextPage() {
  const { i18n } = useTranslation();
  const copy = V2_NEXT_COPY[i18n.language.startsWith('en') ? 'en' : 'ja'];
  const flow = useFlow();
  const [notice, setNotice] = useState('');

  const scheme = PROPOSED_SCHEMES.find(s => s.id === flow.schemeId) ?? PROPOSED_SCHEMES[0]!;
  const families = useMemo(() => [...new Set(PROPOSED_SCHEMES.map(s => s.family))].map(id => ({ id, label: copy.family[id] })), [copy]);
  const patterns = PROPOSED_SCHEMES.filter(s => s.family === scheme.family);
  const points = useMemo(() => hueRecommendations(flow.baseHex, flow.schemeId), [flow.baseHex, flow.schemeId]);
  const rows = useMemo(() => toneTable(flow.hueHex), [flow.hueHex]);

  const copyText = async (text: string) => {
    try { await navigator.clipboard.writeText(text); setNotice(`${copy.copied}: ${text}`); } catch { setNotice(copy.copyFailed); }
  };

  return (
    <div className="crn-root" data-theme={flow.theme}>
      <header className="crn-header">
        <div className="crn-header__brand">
          <Icon name="design" />
          <h1 className="crn-header__name">{copy.appName}</h1>
          <span className="crn-header__version">{copy.version}</span>
        </div>
        <div className="crn-header__actions">
          <LinkButton to={COLOR_ROUTES.classic}>{copy.openClassic}</LinkButton>
          <LinkButton to={COLOR_ROUTES.v2}>{copy.openV2}</LinkButton>
          <IconButton icon={flow.theme === 'dark' ? 'appearanceLight' : 'appearanceDark'}
            label={flow.theme === 'dark' ? copy.themeToLight : copy.themeToDark} onClick={flow.toggleTheme} />
        </div>
      </header>

      <main className="crn-main">
        <section className="crn-card crn-area-wheel" aria-labelledby="crn-wheel-title">
            <h2 id="crn-wheel-title">{copy.wheel}</h2>
            <HueWheel baseHex={flow.baseHex} points={points} hueHex={flow.hueHex}
              onBaseHueChange={flow.setBaseHue} onPickPoint={flow.pickHue}
              labels={{ wheel: copy.wheelBase, base: copy.wheelBase, point: copy.wheelPoint }} />
            <p className="crn-note">{copy.wheelHelp}</p>
            <SegmentedControl label={copy.scheme} options={families} value={scheme.family}
              onChange={family => flow.setScheme(PROPOSED_SCHEMES.find(s => s.family === family)!.id)} />
            {patterns.length > 1 && (
              <SegmentedControl label={copy.pattern}
                options={patterns.map((p, i) => ({ id: p.id, label: `${copy.pattern} ${i + 1}` }))}
                value={flow.schemeId} onChange={flow.setScheme} />
            )}
        </section>

        <section className="crn-card crn-area-tone" aria-labelledby="crn-tone-title">
            <h2 id="crn-tone-title">{copy.tone}</h2>
            <ToneTable rows={rows} currentHex={flow.currentHex} onPick={flow.pickTone}
              labels={{ caption: copy.toneHelp, saturation: copy.saturation, lightness: copy.lightness }} />
            <p className="crn-note">{copy.toneHelp}</p>
        </section>
        <section className="crn-card crn-area-base" aria-labelledby="crn-base-title">
            <h2 id="crn-base-title">{copy.baseColor}</h2>
            <BaseColorPalette colors={BASE_PALETTE} baseHex={flow.baseHex} onPick={flow.setBaseColor}
              labels={{ palette: copy.basePalette, hex: copy.baseHex, invalid: copy.baseHexInvalid }} />
        </section>
      </main>

      <PaletteTray currentHex={flow.currentHex} palette={flow.palette} onToggle={flow.togglePalette}
        onPickFromPalette={flow.pickFromPalette} onCopy={copyText} notice={notice}
        labels={{ current: copy.current, copyHex: copy.copyHex, add: copy.addToPalette, remove: copy.removeFromPalette,
          palette: copy.myPalette, empty: copy.paletteEmpty, full: copy.paletteFull, copyAll: copy.copyAll }} />
    </div>
  );
}
