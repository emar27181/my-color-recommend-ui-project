import { ICONS, type IconName } from '../../design/icons.ts';

/** アイコン。大きさは親の文字サイズ（1em）に従う。意味のあるときは呼び出し側が aria-label を持つ。 */
export function Icon({ name }: { name: IconName }) {
  const Component = ICONS[name];
  return <Component className="crn-icon" size="1em" aria-hidden="true" />;
}
