import type { ButtonHTMLAttributes, Ref } from 'react';

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'role'> & { selected: boolean; ref?: Ref<HTMLButtonElement> };

/** 排他選択のチップ。選択は塗りで示す（枠線の太さ・文字の太さは変えない）。 */
export function Chip({ selected, children, className = '', type = 'button', ...rest }: Props) {
  return (
    <button type={type} role="radio" aria-checked={selected} tabIndex={selected ? 0 : -1}
      className={`crn-chip ${selected ? 'is-selected' : ''} ${className}`} {...rest}>
      {children}
    </button>
  );
}
