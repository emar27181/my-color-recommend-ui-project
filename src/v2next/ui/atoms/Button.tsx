import type { ButtonHTMLAttributes } from 'react';
import { Icon } from './Icon.tsx';
import type { IconName } from '../../design/icons.ts';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary';
  size?: 'md' | 'sm';
  icon?: IconName;
};

/** 文字つきボタン。高さは md(44) / sm(24) の2段階だけ。 */
export function Button({ variant = 'secondary', size = 'md', icon, children, className = '', type = 'button', ...rest }: Props) {
  return (
    <button type={type} className={`crn-btn crn-btn--${variant} crn-btn--${size} ${className}`} {...rest}>
      {icon && <Icon name={icon} />}
      <span>{children}</span>
    </button>
  );
}

type IconProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  icon: IconName;
  label: string;
  size?: 'md' | 'sm';
};

/** アイコンだけのボタン。label は必須（読み上げ用）。 */
export function IconButton({ icon, label, size = 'md', className = '', type = 'button', ...rest }: IconProps) {
  return (
    <button type={type} aria-label={label} title={label} className={`crn-iconbtn crn-iconbtn--${size} ${className}`} {...rest}>
      <Icon name={icon} />
    </button>
  );
}
