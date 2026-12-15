import type { CSSProperties } from "react";
import { skillGroups } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { TechMarquee } from "./tech-marquee";
import { brandColor, icons } from "./tech-pill";

const pad = (n: number) => String(n).padStart(2, "0");

function SkillPill({ name, large }: { name: string; large?: boolean }) {
  const icon = icons[name];
  const color = icon ? brandColor(icon.hex) : undefined;
  const tint = color ? ({ "--tint": color } as CSSProperties) : undefined;
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border border-line bg-surface text-ink transition-colors duration-200 hover:border-line-strong ${
        large ? "h-11 gap-2.5 pl-1.5 pr-4 text-[0.9375rem]" : "h-9 gap-2 pl-1 pr-3.5 text-[0.8125rem]"
      }`}
    >
      <span
        aria-hidden="true"
        style={tint}
        className={`grid shrink-0 place-items-center rounded-full border ${large ? "size-8" : "size-7"} ${
          color
            ? "border-[color-mix(in_srgb,var(--tint)_35%,transparent)] bg-[color-mix(in_srgb,var(--tint)_14%,transparent)]"
            : "border-line-strong bg-surface-2"
        }`}
      >
        {icon ? (
          <svg viewBox="0 0 24 24" fill={color ?? "currentColor"} className={large ? "size-4" : "size-3.5"}>
            <path d={icon.path} />
          </svg>
        ) : (
          <span className="text-[0.6875rem] font-semibold text-body">{name[0]}</span>
        )}
      </span>
      {name}
    </span>
  );
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line bg-band py-24 sm:py-32">
      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        <SectionHeading id="skills" title="Skills" />
      </div>
      <div data-reveal className="mt-10 sm:mt-14">
        <TechMarquee />
      </div>
      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.label} data-reveal className={group.featured ? "sm:col-span-2 lg:col-span-1 lg:row-span-3" : undefined}>
              <div className="flex items-baseline justify-between border-b border-line pb-3">
                <h3 className="text-[0.9375rem] font-semibold text-ink">{group.label}</h3>
                <span className="font-mono tabular text-xs text-muted">{pad(group.items.length)}</span>
              </div>
              <ul className={`mt-5 flex flex-wrap ${group.featured ? "gap-2.5" : "gap-2"}`}>
                {group.items.map((item) => (
                  <li key={item}>
                    <SkillPill name={item} large={group.featured} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
