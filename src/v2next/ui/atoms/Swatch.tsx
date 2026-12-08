import type { ButtonHTMLAttributes } from 'react';
import { Icon } from './Icon.tsx';
import { readableOn } from '../../domain/color.ts';

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'> & {
  color: string;
  selected?: boolean;
  /** 色を読み上げるためのラベル（例: 「#B51A00」） */
  label: string;
};

/** 正方形の色見本ボタン。選択は塗り＋チェックで示し、外形は変えない。色面はユーザーが選んだ動的な値。 */
export function SwatchButton({ color, selected = false, label, className = '', type = 'button', ...rest }: Props) {
  return (
    <button
      type={type}
      aria-label={label}
      aria-pressed={selected}
      className={`crn-swatch crn-on-${readableOn(color)} ${selected ? 'is-selected' : ''} ${className}`}
      style={{ backgroundColor: color }}
      {...rest}
    >
      {selected && <Icon name="done" />}
    </button>
  );
}

/** 押せない正方形の色面（パレットの表示など）。 */
export function SwatchSurface({ color, className = '' }: { color: string; className?: string }) {
  return <span className={`crn-swatch crn-swatch--static ${className}`} style={{ backgroundColor: color }} aria-hidden="true" />;
}
