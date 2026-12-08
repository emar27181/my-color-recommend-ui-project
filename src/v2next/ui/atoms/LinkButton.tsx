import { Link, type LinkProps } from 'react-router-dom';

/** ほかの版・画面へのリンク。見た目はボタンと同じ（md=44）。 */
export function LinkButton({ className = '', children, ...rest }: LinkProps) {
  return <Link className={`crn-btn crn-btn--secondary crn-btn--md ${className}`} {...rest}><span>{children}</span></Link>;
}
