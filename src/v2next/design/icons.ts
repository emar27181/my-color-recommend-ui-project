/** 刷新版のアイコン登録簿。lucide-react の import はこのファイルだけ。 */
import { Palette, Copy, Check, Plus, Minus, Sun, Moon, ClipboardCopy, type LucideIcon } from 'lucide-react';

export const ICONS = {
  design: Palette,
  copy: Copy,
  done: Check,
  add: Plus,
  remove: Minus,
  appearanceLight: Sun,
  appearanceDark: Moon,
  copyAll: ClipboardCopy,
} as const satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;
