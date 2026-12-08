import type { InputHTMLAttributes } from 'react';

type Props = InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean };

/** 文字入力。文字サイズは 16 固定（iOS の自動拡大を防ぐ）。 */
export function TextField({ invalid = false, className = '', ...rest }: Props) {
  return <input aria-invalid={invalid} className={`crn-field ${invalid ? 'is-invalid' : ''} ${className}`} {...rest} />;
}
