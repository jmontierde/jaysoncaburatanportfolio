import type { ComponentType } from "react";
import { site } from "@/lib/content";
import { CopyEmail, LocalTime } from "./contact-widgets";
import { ArrowUpRight, Clock, Download, GitHubIcon, LinkedInIcon } from "./icons";
import { SectionHeading } from "./section-heading";

type Row = { label: string; value: string; href: string; icon: ComponentType<{ size?: number }>; download?: boolean };

const rows: Row[] = [
  { label: "LinkedIn", value: "in/jayson-caburatan", href: site.linkedin, icon: LinkedInIcon },
  { label: "GitHub", value: "github.com/jmontierde", href: site.github, icon: GitHubIcon },
  { label: "Resume", value: "Download PDF", href: site.resume, icon: Download, download: true },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        <SectionHeading id="contact" title="Contact" />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7" data-reveal>
            <p className="max-w-[34rem] text-lg leading-relaxed text-body">
              Open to remote full-stack and AI engineering roles and contracts. The fastest way to reach me is email.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="font-display mt-6 block break-all text-[clamp(1.6rem,4.4vw,3.25rem)] leading-[1.05] normal-case tracking-[-0.01em] transition-colors duration-200 hover:text-accent-text sm:break-normal"
            >
              {site.email}
            </a>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-12 items-center rounded-full bg-accent px-7 text-[0.9375rem] font-semibold text-accent-ink transition-colors duration-200 hover:bg-accent-hover"
              >
                Email me
              </a>
              <CopyEmail email={site.email} />
            </div>
          </div>

          <div className="lg:col-span-5" data-reveal>
            <ul className="overflow-hidden rounded-[1.5rem] border border-line bg-surface shadow-[var(--shadow)]">
              {rows.map(({ label, value, href, icon: Icon, download }) => (
                <li key={label} className="border-b border-line">
                  <a
                    href={href}
                    {...(download ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
                    className="group flex items-center gap-4 px-5 py-4.5 transition-colors duration-200 hover:bg-surface-2 sm:px-6"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-body group-hover:text-ink">
                      <Icon size={15} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-muted">{label}</span>
                      <span className="block truncate text-[0.9375rem] text-ink">{value}</span>
                    </span>
                    {download ? (
                      <Download size={15} className="text-muted transition-transform duration-300 group-hover:translate-y-0.5" />
                    ) : (
                      <ArrowUpRight size={15} className="text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    )}
                  </a>
                </li>
              ))}
              <li className="flex gap-4 px-5 py-5 sm:px-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-body">
                  <Clock size={15} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted">Timezone</p>
                  <p className="text-[0.9375rem] text-ink">
                    PHT (UTC+8)
                    <LocalTime />
                  </p>
                  <p className="mt-2 text-[0.8125rem] leading-relaxed text-body">
                    Australian business hours overlap fully (AEST is 2 hours ahead). My mornings overlap US afternoons and evenings.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
