import {
  siClaude,
  siClerk,
  siConvex,
  siCss,
  siCursor,
  siExpo,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMapbox,
  siMongodb,
  siMui,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siReactquery,
  siRedux,
  siSap,
  siSequelize,
  siShadcnui,
  siStripe,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVitest,
  type SimpleIcon,
} from "simple-icons";

export const icons: Record<string, SimpleIcon> = {
  "Next.js": siNextdotjs,
  React: siReact,
  "React Native": siReact,
  "React Native (Expo)": siExpo,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Python: siPython,
  Convex: siConvex,
  "Clerk Auth": siClerk,
  "Clerk Organizations": siClerk,
  "Tailwind CSS": siTailwindcss,
  Stripe: siStripe,
  Vitest: siVitest,
  Redux: siRedux,
  Supabase: siSupabase,
  PostgreSQL: siPostgresql,
  "Node.js": siNodedotjs,
  Express: siExpress,
  Expo: siExpo,
  Mapbox: siMapbox,
  MongoDB: siMongodb,
  "shadcn/ui": siShadcnui,
  "Material UI": siMui,
  "React Query": siReactquery,
  HTML: siHtml5,
  CSS: siCss,
  "Claude Code": siClaude,
  Cursor: siCursor,
  "SAP ABAP": siSap,
  MySQL: siMysql,
  Sequelize: siSequelize,
  Git: siGit,
  GitHub: siGithub,
  Vercel: siVercel,
  Figma: siFigma,
};

export function brandColor(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.06 || luminance > 0.8 ? undefined : `#${hex}`;
}

export function TechPill({ name, size = "sm", brand = false }: { name: string; size?: "sm" | "md"; brand?: boolean }) {
  const icon = icons[name];
  const pad = size === "md" ? "h-9 px-3.5 text-[0.8125rem] gap-2" : "h-7 px-2.5 text-xs gap-1.5";
  const color = brand && icon ? brandColor(icon.hex) : undefined;
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border border-line bg-surface-2/60 text-body ${pad}`}
    >
      {icon && (
        <svg
          viewBox="0 0 24 24"
          width={size === "md" ? 13 : 11}
          height={size === "md" ? 13 : 11}
          fill={color ?? "currentColor"}
          aria-hidden="true"
          className="shrink-0 text-muted"
        >
          <path d={icon.path} />
        </svg>
      )}
      {name}
    </span>
  );
}

export function TechList({ items, size, brand }: { items: readonly string[]; size?: "sm" | "md"; brand?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
      {items.map((item) => (
        <li key={item}>
          <TechPill name={item} size={size} brand={brand} />
        </li>
      ))}
    </ul>
  );
}
