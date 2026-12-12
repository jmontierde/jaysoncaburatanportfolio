import type { CSSProperties } from "react";
import Image from "next/image";
import { experiences, site } from "@/lib/content";
import { ArrowDownRight, GitHubIcon, LinkedInIcon, Mail } from "./icons";

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

const current = experiences.find((e) => e.current);

const socials = [
  { href: site.github, label: "GitHub", icon: GitHubIcon, external: true },
  { href: site.linkedin, label: "LinkedIn", icon: LinkedInIcon, external: true },
  { href: `mailto:${site.email}`, label: "Email", icon: Mail, external: false },
];

export function Hero() {
  return (
    <section id="top" className="relative border-b border-line">
      <div className="mx-auto grid max-w-[76rem] items-center gap-12 px-5 pb-16 pt-32 sm:px-8 sm:pt-36 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-40">
        <div className="lg:col-span-8">
          <h1 className="font-display rise text-[clamp(3rem,5.6vw,5.25rem)] leading-[0.92]" style={stagger(0)}>
            <span className="block">Full-Stack</span>
            <span className="block lg:whitespace-nowrap">Software Engineer</span>
          </h1>

          <p className="rise mt-7 max-w-[30rem] text-[1.0625rem] leading-relaxed text-body sm:text-lg" style={stagger(1)}>
            {site.intro}
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={stagger(2)}>
            <a
              href="#contact"
              className="inline-flex h-12 items-center rounded-full bg-accent px-7 text-[0.9375rem] font-semibold text-accent-ink transition-[background-color,transform] duration-200 hover:bg-accent-hover active:scale-[0.98]"
            >
              Contact me
            </a>
            <a href="#work" className="group inline-flex items-center gap-2 text-[0.9375rem] font-medium text-ink">
              Selected work
              <ArrowDownRight size={15} className="transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a href={site.resume} download className="link-underline text-[0.9375rem] text-ink">
              Download Resume
            </a>
          </div>

          <div className="rise mt-12 flex flex-wrap items-center gap-x-6 gap-y-4" style={stagger(3)}>
            {current && (
              <p className="text-[0.8125rem] text-muted">
                Now: <span className="text-body">{current.role}</span>, {current.company}
              </p>
            )}
            <ul className="flex items-center gap-2.5">
              {socials.map(({ href, label, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="grid size-11 place-items-center rounded-full border border-line text-body transition-colors duration-200 hover:border-line-strong hover:text-ink"
                  >
                    <Icon size={15} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rise lg:col-span-4" style={stagger(2)}>
          <figure className="relative mx-auto aspect-[1/1.04] w-full max-w-[24rem] overflow-hidden rounded-[1.75rem] border border-line bg-[radial-gradient(120%_90%_at_50%_20%,#efe6d3_0%,#d8c9ab_70%,#c9b892_100%)] shadow-[var(--shadow)] lg:ml-auto lg:mr-0">
            <Image
              src={site.portrait}
              alt={`Portrait of ${site.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 384px, 90vw"
              className="object-cover object-[50%_20%] mix-blend-multiply"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
