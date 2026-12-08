import { useRef, type KeyboardEvent, type PointerEvent } from 'react';
import { WheelPoint } from '../../ui/atoms/WheelPoint.tsx';
import { hueOf, HUE_STEP, quantizeHue, type HueRecommendation } from '../../domain/proposed/recommend.ts';

export interface HueWheelProps {
  baseHex: string;
  points: readonly HueRecommendation[];
  /** 今トーン表に出している色相の色 */
  hueHex: string;
  onBaseHueChange: (hue: number) => void;
  onPickPoint: (hex: string) => void;
  labels: { wheel: string; base: string; point: string };
}

/** 点を置く半径（0〜1）。環の中央に合わせる（環の幅は tokens の --crn-wheel-ring-width） */
const POINT_RADIUS = 0.78;

/** 色相環。環のタップ・ドラッグで基準色の色相を変え（15度刻み）、配色技法の点を中心から線で結ぶ。 */
export function HueWheel({ baseHex, points, hueHex, onBaseHueChange, onPickPoint, labels }: HueWheelProps) {
  const ringRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const actualHue = hueOf(baseHex);
  const baseHue = quantizeHue(actualHue) % 360;

  const hueFromPointer = (event: PointerEvent) => {
    const rect = ringRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    return ((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360;
  };
  const update = (event: PointerEvent) => { const h = hueFromPointer(event); if (h !== null) onBaseHueChange(h); };
  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.key === 'ArrowRight' || event.key === 'ArrowUp' ? HUE_STEP : event.key === 'ArrowLeft' || event.key === 'ArrowDown' ? -HUE_STEP : 0;
    if (!step) return;
    event.preventDefault();
    onBaseHueChange((baseHue + step + 360) % 360);
  };

  return (
    <div className="crn-wheel">
      <div
        ref={ringRef}
        className="crn-wheel__ring"
        role="slider"
        tabIndex={0}
        aria-label={labels.wheel}
        aria-valuemin={0}
        aria-valuemax={360 - HUE_STEP}
        aria-valuenow={baseHue}
        aria-valuetext={`${Math.round(actualHue)}°`}
        onKeyDown={onKeyDown}
        onPointerDown={event => { dragging.current = true; event.currentTarget.setPointerCapture(event.pointerId); update(event); }}
        onPointerMove={event => { if (dragging.current) update(event); }}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
      />
      <svg className="crn-wheel__lines" viewBox="0 0 100 100" aria-hidden="true">
        {points.map(point => {
          const rad = (hueOf(point.hex) * Math.PI) / 180;
          return <line key={point.hex + point.angle} x1="50" y1="50" x2={50 + 50 * POINT_RADIUS * Math.sin(rad)} y2={50 - 50 * POINT_RADIUS * Math.cos(rad)} />;
        })}
      </svg>
      <div className="crn-wheel__center" aria-hidden="true">
        <span className="crn-wheel__degrees">{Math.round(actualHue)}°</span>
      </div>
      {points.map((point, index) => (
        <WheelPoint
          key={point.hex + point.angle}
          color={point.hex}
          hue={hueOf(point.hex)}
          radius={POINT_RADIUS}
          selected={point.hex.toUpperCase() === hueHex.toUpperCase()}
          base={point.angle === 0}
          label={`${point.angle === 0 ? labels.base : labels.point} ${index + 1}: ${Math.round(hueOf(point.hex))}° ${point.hex.toUpperCase()}`}
          onClick={() => onPickPoint(point.hex)}
        >
          {index + 1}
        </WheelPoint>
      ))}
    </div>
  );
}
