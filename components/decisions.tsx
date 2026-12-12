import type { CSSProperties } from "react";
import { decisions } from "@/lib/content";
import { Diagram } from "./diagrams";
import { Check } from "./icons";
import { SectionHeading } from "./section-heading";
import { TechList } from "./tech-pill";

export function Decisions() {
  return (
    <section id="decisions" aria-labelledby="decisions-title" className="border-y border-line bg-band py-24 sm:py-32">
      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        <SectionHeading
          id="decisions"
          title="Engineering Decisions"
          aside={<p className="max-w-[22rem] text-sm leading-relaxed text-muted">Trade-offs I made on shipped projects, and why the chosen path won.</p>}
        />

        <ol className="mt-12 lg:pb-[8vh]">
          {decisions.map((d, i) => (
            <li
              key={`${d.project}-${d.diagram}`}
              data-reveal
              style={{ "--stack": i } as CSSProperties}
              className="mb-6 lg:sticky lg:top-[calc(6.5rem+var(--stack)*3.25rem)] lg:mb-[14vh] lg:last:mb-0"
            >
              <article className="rounded-[1.5rem] border border-line bg-surface p-5 shadow-[var(--shadow-stack),var(--shadow)] sm:p-8">
                <div className="grid gap-8 lg:grid-cols-[1.08fr_1fr] lg:gap-12">
                  <div>
                    <h3 className="font-display text-[clamp(1.6rem,2.8vw,2.25rem)] leading-[1.02]">
                      {d.passed} <span className="text-vs">vs</span> {d.chosen}
                    </h3>
                    <div className="mt-6 grid grid-cols-2 gap-3">
                      <div className="rounded-xl border border-line p-3.5 text-muted sm:p-4">
                        <Diagram kind={d.diagram} variant="passed" />
                        <p className="mt-3 text-sm leading-snug text-body">{d.passed}</p>
                        <p className="mt-1 text-xs text-muted">Passed over</p>
                      </div>
                      <div className="rounded-xl border border-line-strong bg-surface-2 p-3.5 text-ink sm:p-4">
                        <Diagram kind={d.diagram} variant="chosen" />
                        <p className="mt-3 text-sm font-medium leading-snug text-ink">{d.chosen}</p>
                        <p className="mt-1 inline-flex items-center gap-1 text-xs text-body">
                          <Check size={12} />
                          Chosen
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="lg:pt-1">
                    <p className="text-[0.9375rem] leading-relaxed text-muted">
                      <span className="font-medium text-body">{d.project}</span>, {d.context}
                    </p>
                    <p className="mt-4 max-w-[34rem] text-[0.9375rem] leading-relaxed text-ink/90">{d.explanation}</p>
                    <div className="mt-6">
                      <TechList items={d.pills} />
                    </div>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
