import { useState } from 'react';
import { SwatchButton } from '../../ui/atoms/Swatch.tsx';
import { TextField } from '../../ui/atoms/TextField.tsx';
import { normalizeHex } from '../../domain/color.ts';

export interface BaseColorPaletteProps {
  /** 基準色の候補（色相を等間隔に並べた鮮やかな色） */
  colors: readonly string[];
  baseHex: string;
  onPick: (hex: string) => void;
  labels: { palette: string; hex: string; invalid: string };
}

/** 基準色を選ぶパレットと HEX 入力。色相の候補は横にスクロールする。 */
export function BaseColorPalette({ colors, baseHex, onPick, labels }: BaseColorPaletteProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const shown = draft ?? baseHex;
  const invalid = draft !== null && normalizeHex(draft) === null;
  return (
    <div className="crn-basepalette">
      <div className="crn-basepalette__row" role="group" aria-label={labels.palette}>
        {colors.map(color => (
          <SwatchButton key={color} color={color} selected={color.toUpperCase() === baseHex.toUpperCase()}
            label={color.toUpperCase()} onClick={() => { setDraft(null); onPick(color); }} />
        ))}
      </div>
      <TextField
        aria-label={labels.hex}
        value={shown}
        invalid={invalid}
        maxLength={7}
        spellCheck={false}
        autoCapitalize="characters"
        onChange={event => {
          const value = event.target.value;
          setDraft(value);
          const hex = normalizeHex(value);
          if (hex) { onPick(hex); setDraft(null); }
        }}
        onBlur={() => setDraft(null)}
      />
      {invalid && <p className="crn-note crn-note--error" role="alert">{labels.invalid}</p>}
    </div>
  );
}
