import type { ButtonHTMLAttributes } from 'react';
import { readableOn } from '../../domain/color.ts';

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'> & {
  color: string;
  /** 色相（度）。0 が真上、時計回り */
  hue: number;
  /** 環の中心から点までの距離（0〜1） */
  radius: number;
  selected: boolean;
  base: boolean;
  label: string;
};

/** 色相環の上の点。位置は割合（%）で決め、押せる範囲は 44px を保つ。基準色は外側のふちで区別する。 */
export function WheelPoint({ color, hue, radius, selected, base, label, children, className = '', type = 'button', ...rest }: Props) {
  const rad = (hue * Math.PI) / 180;
  const left = 50 + 50 * radius * Math.sin(rad);
  const top = 50 - 50 * radius * Math.cos(rad);
  return (
    <button
      type={type}
      aria-label={label}
      aria-pressed={selected}
      className={`crn-wheelpoint crn-on-${readableOn(color)} ${selected ? 'is-selected' : ''} ${base ? 'is-base' : ''} ${className}`}
      style={{ left: `${left}%`, top: `${top}%`, backgroundColor: color }}
      {...rest}
    >
      {children}
    </button>
  );
}
