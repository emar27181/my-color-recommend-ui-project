import { Button, IconButton } from '../../ui/atoms/Button.tsx';
import { SwatchButton, SwatchSurface } from '../../ui/atoms/Swatch.tsx';
import { MAX_PALETTE_COLORS } from '../../domain/defaults.ts';

export interface PaletteTrayProps {
  currentHex: string;
  palette: readonly string[];
  onToggle: (hex: string) => void;
  onPickFromPalette: (hex: string) => void;
  onCopy: (text: string) => void;
  notice: string;
  labels: { current: string; copyHex: string; add: string; remove: string; palette: string; empty: string; full: string; copyAll: string };
}

/** 画面の下に常に出るトレイ。今の色のコピー・追加と、集めたパレットを1か所にまとめる。 */
export function PaletteTray({ currentHex, palette, onToggle, onPickFromPalette, onCopy, notice, labels }: PaletteTrayProps) {
  const inPalette = palette.includes(currentHex);
  const full = !inPalette && palette.length >= MAX_PALETTE_COLORS;
  return (
    <section className="crn-tray" aria-label={labels.palette}>
      <div className="crn-tray__current">
        <SwatchSurface color={currentHex} />
        <div className="crn-tray__hex">
          <span className="crn-note">{labels.current}</span>
          <code>{currentHex}</code>
        </div>
        <IconButton icon="copy" label={labels.copyHex} onClick={() => onCopy(currentHex)} />
        <Button variant="primary" icon={inPalette ? 'remove' : 'add'} disabled={full} onClick={() => onToggle(currentHex)}>
          {inPalette ? labels.remove : labels.add}
        </Button>
      </div>
      {full && <p className="crn-note" role="status">{labels.full}</p>}
      <p className="crn-toast" role="status" aria-live="polite">{notice}</p>
      <div className="crn-tray__palette">
        {palette.length === 0 ? <p className="crn-note">{labels.empty}</p> : (
          <>
            <ul className="crn-tray__list">
              {palette.map(color => (
                <li key={color}>
                  <SwatchButton color={color} selected={color === currentHex} label={color} onClick={() => onPickFromPalette(color)} />
                </li>
              ))}
            </ul>
            <IconButton icon="copyAll" label={labels.copyAll} onClick={() => onCopy(palette.join(' '))} />
          </>
        )}
      </div>
    </section>
  );
}
