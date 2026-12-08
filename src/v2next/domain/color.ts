/** 色の小さな共通処理（純粋関数）。 */
import chroma from 'chroma-js';

/** #RGB / #RRGGBB を #RRGGBB（大文字）にそろえる。不正なら null */
export function normalizeHex(input: string): string | null {
  const m = /^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.exec(input.trim());
  if (!m) return null;
  const body = m[1]!.length === 3 ? m[1]!.split('').map(c => c + c).join('') : m[1]!;
  return '#' + body.toUpperCase();
}

/** その色の上に載せる文字・印の色を、コントラストの高い側に決める（ユーザーが選んだ色の上の印用） */
export function readableOn(hex: string): 'light' | 'dark' {
  return chroma.contrast(hex, '#ffffff') >= chroma.contrast(hex, '#000000') ? 'light' : 'dark';
}
