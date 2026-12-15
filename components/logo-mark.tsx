export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="27 24 76 82" aria-hidden="true" className={className}>
      <g transform="translate(3.1 4.1)" fill="none" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round">
        <path d="M46 28 H90 M70 28 V72" stroke="var(--ink)" />
        <path d="M70 72 L50 92 L32 74" stroke="var(--accent-text)" />
      </g>
    </svg>
  );
}
