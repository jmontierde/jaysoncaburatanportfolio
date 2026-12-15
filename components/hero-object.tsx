import type { CSSProperties } from "react";

const layer = (z: number) => ({ "--z": z }) as CSSProperties;

export function HeroObject({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`stack-scene relative ${className}`}>
      <div className="stack-shadow" />
      <div className="stack">
        <div className="stack-orbit" />
        <div className="stack-layer stack-layer--data" style={layer(0)} />
        <div className="stack-layer stack-layer--api" style={layer(1)} />
        <div className="stack-layer stack-layer--ui" style={layer(2)}>
          <svg viewBox="27 24 76 82" className="absolute inset-[24%] size-[52%]">
            <g transform="translate(3.1 4.1)" fill="none" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" stroke="var(--accent-ink)">
              <path d="M46 28 H90 M70 28 V72" />
              <path d="M70 72 L50 92 L32 74" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
