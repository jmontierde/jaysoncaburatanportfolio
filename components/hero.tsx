import type { CSSProperties } from "react";
import Image from "next/image";
import { experiences, site } from "@/lib/content";
import { LocalTime } from "./contact-widgets";
import { HeroObject } from "./hero-object";
import { HeroStage } from "./hero-stage";
import { ArrowDownRight, ArrowUpRight } from "./icons";

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

const current = experiences.find((e) => e.current);

const links = [
  { href: site.github, label: "GitHub", external: true },
  { href: site.linkedin, label: "LinkedIn", external: true },
  { href: `mailto:${site.email}`, label: "Email", external: false },
];

export function Hero() {
  return (
    <HeroStage>
      <div className="mx-auto max-w-[76rem] px-5 pb-12 pt-28 sm:px-8 sm:pt-32 lg:pb-12 lg:pt-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <h1 className="font-display text-[clamp(2.75rem,10vw,6rem)] leading-[0.9]">
              <span className="line-mask">
                <span style={stagger(0)}>Full-Stack</span>
              </span>
              <span className="line-mask">
                <span style={stagger(1)} className="sm:whitespace-nowrap">
                  <span className="mr-[0.18em] font-serif text-[1.08em] font-normal normal-case italic tracking-[-0.02em] text-accent-text [font-stretch:100%]">
                    Software
                  </span>
                  Engineer
                </span>
              </span>
            </h1>

            <p className="rise mt-8 max-w-[31rem] text-[1.0625rem] leading-relaxed text-body sm:text-lg" style={stagger(3)}>
              {site.intro}
            </p>

            <div className="rise mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={stagger(4)}>
              <a
                href="#contact"
                className="inline-flex h-12 items-center rounded-full bg-accent px-7 text-[0.9375rem] font-semibold text-accent-ink transition-[background-color,transform] duration-200 hover:bg-accent-hover active:scale-[0.98]"
              >
                Contact me
              </a>
              <a href="#work" className="group inline-flex items-center gap-2 text-[0.9375rem] font-medium text-ink">
                Selected work
                <ArrowDownRight
                  size={15}
                  className="transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>
              <a href={site.resume} download className="link-underline text-[0.9375rem] text-ink">
                Download Resume
              </a>
            </div>
          </div>

          <div className="flex items-end justify-between gap-4 lg:col-span-4 lg:items-start lg:justify-end lg:gap-0">
            <HeroObject className="rise size-[11rem] shrink-0 [--gap:3.2rem] sm:size-[13rem] sm:[--gap:3.8rem] lg:-mr-3 lg:mt-4 lg:size-[12.5rem] lg:[--gap:3.6rem]" />
            <figure className="w-[9.5rem] shrink-0 sm:w-[11rem] lg:w-[12.5rem]">
              <div className="unveil relative aspect-[4/5] overflow-hidden rounded-[1.25rem] border border-line bg-[radial-gradient(120%_90%_at_50%_20%,#efe6d3_0%,#d8c9ab_70%,#c9b892_100%)] shadow-[var(--shadow)]">
                <Image
                  src={site.portrait}
                  alt={`Portrait of ${site.name}`}
                  fill
                  priority
                  sizes="200px"
                  className="object-cover object-[50%_18%] mix-blend-multiply"
                />
              </div>
              <figcaption className="rise mt-2.5 text-xs leading-snug text-muted" style={stagger(5)}>
                <span className="block text-body">{site.name}</span>
                {site.location}, UTC+8
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="rise mt-12 lg:mt-14" style={stagger(6)}>
          <div aria-hidden="true" className="relative h-px bg-line">
            <span className="absolute inset-y-0 left-0 w-[min(24rem,36%)] bg-line-strong" />
          </div>
          <dl className="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-10">
            {current && (
              <div>
                <dt className="text-xs text-muted">Now</dt>
                <dd className="mt-2 text-[0.9375rem] leading-snug text-ink">
                  {current.role}, <span className="text-body">{current.company}</span>
                </dd>
              </div>
            )}
            <div>
              <dt className="text-xs text-muted">Local time</dt>
              <dd className="mt-2 text-[0.9375rem] leading-snug text-ink">
                <LocalTime bare /> <span className="text-body">PHT, overlapping US and AU hours</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Elsewhere</dt>
              <dd className="mt-2">
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem]">
                  {links.map(({ href, label, external }) => (
                    <li key={label}>
                      <a
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group inline-flex items-center gap-1 text-ink"
                      >
                        <span className="link-underline">{label}</span>
                        <ArrowUpRight
                          size={13}
                          className="text-muted transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </HeroStage>
  );
}
