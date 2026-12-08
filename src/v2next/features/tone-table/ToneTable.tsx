import { SwatchButton } from '../../ui/atoms/Swatch.tsx';
import { closestToneCell, type ToneRow } from '../../domain/proposed/recommend.ts';

export interface ToneTableProps {
  rows: readonly ToneRow[];
  currentHex: string;
  onPick: (hex: string) => void;
  labels: { caption: string; saturation: string; lightness: string };
}

/** トーン表（4×4）。列＝彩度（左→右に濃く）、行＝明度（上→下に暗く）。現在の色に最も近いマス（V1 と同じ deltaE）を塗り＋チェックで示す。 */
export function ToneTable({ rows, currentHex, onPick, labels }: ToneTableProps) {
  const current = closestToneCell(rows, currentHex);
  return (
    <table className="crn-tone">
      <caption className="crn-sr-only">{labels.caption}</caption>
      <thead>
        <tr>
          <th scope="col" className="crn-tone__corner"><span className="crn-sr-only">{labels.lightness} / {labels.saturation}</span></th>
          {rows[0]?.cells.map(cell => (
            <th key={cell.saturation} scope="col" className="crn-tone__axis">
              <span className="crn-tone__axis-name">{labels.saturation}</span> {cell.saturation}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, r) => (
          <tr key={row.lightness}>
            <th scope="row" className="crn-tone__axis">
              <span className="crn-tone__axis-name">{labels.lightness}</span> {row.lightness}
            </th>
            {row.cells.map((cell, c) => (
              <td key={cell.saturation}>
                <SwatchButton
                  color={cell.hex}
                  selected={current?.row === r && current.col === c}
                  label={`${labels.lightness} ${row.lightness}, ${labels.saturation} ${cell.saturation}: ${cell.hex.toUpperCase()}`}
                  onClick={() => onPick(cell.hex.toUpperCase())}
                />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
