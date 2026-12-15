import type { CSSProperties } from "react";
import { brandColor, icons } from "./tech-pill";

const primary = ["Next.js", "React", "TypeScript", "Node.js", "Supabase", "Convex", "PostgreSQL", "React Query", "Tailwind CSS", "Stripe"];

const secondary = [
  "Expo",
  "Redux",
  "shadcn/ui",
  "Material UI",
  "Clerk Auth",
  "MongoDB",
  "Express",
  "Vitest",
  "Python",
  "JavaScript",
  "Mapbox",
  "Claude Code",
  "Cursor",
  "Git",
  "Vercel",
  "Figma",
];

function Row({ items, variant }: { items: string[]; variant: "primary" | "secondary" }) {
  const isPrimary = variant === "primary";
  const item = isPrimary
    ? "gap-3 text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold tracking-[-0.02em] text-ink"
    : "gap-2.5 font-serif text-[clamp(1.25rem,2.2vw,1.75rem)] italic text-muted";
  const iconSize = isPrimary ? "size-[0.8em]" : "size-[0.75em] opacity-80";
  const gap = isPrimary ? "gap-12 pr-12 sm:gap-16 sm:pr-16" : "gap-10 pr-10 sm:gap-12 sm:pr-12";

  const list = (hidden: boolean) => (
    <ul className={`flex shrink-0 items-center ${gap}`} aria-hidden={hidden || undefined} aria-label={hidden ? undefined : "Tools I work with"}>
      {items.map((name) => {
        const icon = icons[name];
        const color = icon ? brandColor(icon.hex) : undefined;
        return (
          <li key={name} className={`flex items-center whitespace-nowrap leading-none ${item}`}>
            {icon && (
              <svg viewBox="0 0 24 24" fill={color ?? "currentColor"} aria-hidden="true" className={`shrink-0 ${iconSize}`}>
                <path d={icon.path} />
              </svg>
            )}
            {name}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="marquee overflow-hidden">
      <div
        className="marquee-track flex w-max"
        data-reverse={isPrimary ? undefined : ""}
        style={{ "--marquee-duration": isPrimary ? "45s" : "55s" } as CSSProperties}
      >
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}

export function TechMarquee() {
  return (
    <div className="flex flex-col gap-6 py-4 sm:gap-8">
      <Row items={primary} variant="primary" />
      <Row items={secondary} variant="secondary" />
    </div>
  );
}
