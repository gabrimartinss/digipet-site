import type { ReactNode } from "react";
import icons from "../data/icons.json";

export type IconName = keyof typeof icons;

export function PixelIcon({ name, scale = 2 }: { name: IconName; scale?: number }) {
  const icon = icons[name];
  return (
    <svg className="pixel-icon" width={icon.w * scale} height={icon.h * scale} viewBox={`0 0 ${icon.w} ${icon.h}`} shapeRendering="crispEdges" aria-hidden="true">
      {icon.paths.map(([fill, d]) => (
        <path key={fill} fill={fill} d={d} />
      ))}
    </svg>
  );
}

export function Window({ id, title, note, className = "", children }: { id?: string; title: string; note?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`window ${className}`}>
      <header className="window-title">
        <h2>{title}</h2>
        {note && <p>{note}</p>}
      </header>
      {children}
    </section>
  );
}

export function DataBox({ tag, title, children }: { tag: string; title: string; children: ReactNode }) {
  return (
    <div className="data">
      <span className="data-tag">{tag}</span>
      <h3 className="data-head">{title}</h3>
      <div className="data-body">{children}</div>
    </div>
  );
}

export function Bar({ value, max, color }: { value: number; max: number; color: string }) {
  return (
    <span className="bar" aria-hidden="true">
      <span style={{ width: `${Math.max(3, Math.min(100, (value / max) * 100))}%`, backgroundColor: color }} />
    </span>
  );
}

export function Stepper({ label, onStep }: { label: string; onStep: (by: number) => void }) {
  return (
    <div className="stepper">
      <button type="button" className="btn btn-dim" aria-label={`Previous ${label}`} onClick={() => onStep(-1)}>◀</button>
      <button type="button" className="btn btn-dim" aria-label={`Next ${label}`} onClick={() => onStep(1)}>▶</button>
    </div>
  );
}
