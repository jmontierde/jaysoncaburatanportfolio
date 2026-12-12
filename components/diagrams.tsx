import type { ReactNode } from "react";
import type { Decision } from "@/lib/content";

function Svg({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 160 96" className="h-auto w-full" fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

function Db({ x, y, w = 22, h = 22, bands = 0 }: { x: number; y: number; w?: number; h?: number; bands?: number }) {
  const rx = w / 2;
  const ry = 3.5;
  return (
    <g>
      <ellipse cx={x + rx} cy={y} rx={rx} ry={ry} />
      <path d={`M${x} ${y}v${h}c0 ${ry * 1.3} ${w} ${ry * 1.3} ${w} 0v-${h}`} />
      {Array.from({ length: bands }, (_, i) => {
        const by = y + ((i + 1) * h) / (bands + 1);
        return <path key={i} d={`M${x} ${by}c0 ${ry * 1.3} ${w} ${ry * 1.3} ${w} 0`} opacity={0.6} />;
      })}
    </g>
  );
}

function Org({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width={26} height={16} rx={3} />
      <circle cx={x + 7} cy={y + 8} r={2} />
      <path d={`M${x + 12} ${y + 6.5}h9M${x + 12} ${y + 10}h6`} opacity={0.6} />
    </g>
  );
}

export function Diagram({ kind, variant }: { kind: Decision["diagram"]; variant: "passed" | "chosen" }) {
  if (kind === "tenancy") {
    return variant === "passed" ? (
      <Svg label="Each organization connected to its own separate database">
        {[18, 67, 116].map((x) => (
          <g key={x}>
            <Org x={x} y={8} />
            <path d={`M${x + 13} 24v18`} strokeDasharray="2 3" />
            <Db x={x + 2} y={48} />
          </g>
        ))}
      </Svg>
    ) : (
      <Svg label="Three organizations sharing one database, scoped per organization">
        {[18, 67, 116].map((x) => (
          <g key={x}>
            <Org x={x} y={8} />
            <path d={`M${x + 13} 24C${x + 13} 38 80 34 80 46`} />
          </g>
        ))}
        <Db x={62} y={50} w={36} h={28} bands={2} />
        <path d="M112 58l7-3 7 3v5c0 4-3 7-7 8.5-4-1.5-7-4.5-7-8.5z" />
        <path d="M116.5 63l2 2 3.5-3.5" />
      </Svg>
    );
  }

  if (kind === "billing") {
    return variant === "passed" ? (
      <Svg label="Billing state copied by hand on a schedule between Stripe and the app">
        <rect x={10} y={34} width={36} height={26} rx={4} />
        <path d="M18 44h20M18 50h12" opacity={0.6} />
        <rect x={114} y={34} width={36} height={26} rx={4} />
        <path d="M122 44h20M122 50h12" opacity={0.6} />
        <path d="M50 47h22M88 47h22" strokeDasharray="2 3" />
        <circle cx={80} cy={47} r={8} />
        <path d="M80 42.5V47l3 2" />
        <path d="M74 74h12" opacity={0.6} />
      </Svg>
    ) : (
      <Svg label="Stripe webhook events pass an idempotency check before updating subscription state">
        <rect x={6} y={34} width={32} height={26} rx={4} />
        <path d="M13 44h18M13 50h11" opacity={0.6} />
        <path d="M40 47h20" />
        <path d="m56 43 4 4-4 4" />
        <path d="M80 33l14 14-14 14-14-14z" />
        <circle cx={78} cy={47} r={2.5} />
        <path d="M80.5 47h5" />
        <path d="M96 47h20" />
        <path d="m112 43 4 4-4 4" />
        <rect x={120} y={34} width={34} height={26} rx={4} />
        <path d="m130 47 4 4 8-8" />
      </Svg>
    );
  }

  return variant === "passed" ? (
    <Svg label="Client repeatedly polling a REST API on an interval">
      <rect x={12} y={28} width={34} height={40} rx={4} />
      <path d="M19 38h20M19 44h14" opacity={0.6} />
      <rect x={114} y={28} width={34} height={40} rx={4} />
      <path d="M121 38h20M121 44h14" opacity={0.6} />
      {[34, 48, 62].map((y) => (
        <g key={y}>
          <path d={`M50 ${y}h58`} strokeDasharray="2 3" />
          <path d={`m104 ${y - 3} 4 3-4 3`} />
        </g>
      ))}
    </Svg>
  ) : (
    <Svg label="Client subscribed to a live reactive query that pushes updates">
      <rect x={12} y={28} width={34} height={40} rx={4} />
      <path d="M19 38h20M19 44h14" opacity={0.6} />
      <rect x={114} y={28} width={34} height={40} rx={4} />
      <path d="M121 38h20M121 44h14" opacity={0.6} />
      <path d="M50 48h60" />
      <circle cx={66} cy={48} r={2.25} fill="currentColor" className="motion-safe:animate-pulse" />
      <circle cx={80} cy={48} r={2.25} fill="currentColor" />
      <circle cx={94} cy={48} r={2.25} fill="currentColor" className="motion-safe:animate-pulse" />
      <path d="m54 44-4 4 4 4" />
    </Svg>
  );
}
