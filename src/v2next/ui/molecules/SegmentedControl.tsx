import { useRef, type KeyboardEvent } from 'react';
import { Chip } from '../atoms/Chip.tsx';

export interface SegmentOption { readonly id: string; readonly label: string }

/** 排他選択の列。横にスクロールでき、← → で移動する。選択中のチップだけが Tab で止まる。 */
export function SegmentedControl({ options, value, onChange, label }: {
  options: readonly SegmentOption[]; value: string; onChange: (id: string) => void; label: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (event: KeyboardEvent, index: number) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + options.length) % options.length;
    onChange(options[next]!.id);
    refs.current[next]?.focus();
  };
  return (
    <div role="radiogroup" aria-label={label} className="crn-segmented">
      {options.map((option, index) => (
        <Chip key={option.id} selected={option.id === value} ref={el => { refs.current[index] = el; }}
          onClick={() => onChange(option.id)} onKeyDown={event => move(event, index)}>
          {option.label}
        </Chip>
      ))}
    </div>
  );
}
