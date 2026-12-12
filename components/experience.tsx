import { experiences } from "@/lib/content";
import { ExperiencePreview } from "./experience-preview";
import { SectionHeading } from "./section-heading";
import { TechList } from "./tech-pill";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-24 sm:py-32">
      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        <SectionHeading id="experience" title="Experience" />

        <ol className="relative mt-14">
          <span aria-hidden="true" className="absolute bottom-6 left-[5px] top-3 w-px bg-line-strong" />
          {experiences.map((job) => (
            <li key={`${job.company}-${job.role}`} data-reveal className="relative pb-16 pl-9 last:pb-0 sm:pl-12">
              <span
                aria-hidden="true"
                className={`absolute left-0 top-[0.55rem] size-[11px] rounded-full ${
                  job.current ? "bg-accent ring-4 ring-bg" : "border border-muted bg-bg ring-4 ring-bg"
                }`}
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="text-[1.375rem] font-semibold leading-snug tracking-[-0.01em] text-ink sm:text-[1.625rem]">
                  {job.role}, <span className="font-normal text-body">{job.company}</span>
                </h3>
                <p className="shrink-0 font-mono tabular text-[0.8125rem] text-muted">
                  {job.dates}
                </p>
              </div>
              <p className="mt-1.5 text-[0.8125rem] text-muted">{job.location}</p>

              <div className={`mt-6 grid gap-10 ${job.previews?.length ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : ""}`}>
                <div className="max-w-[44rem]">
                  <p className="text-[1.0625rem] leading-relaxed text-body sm:text-lg">{job.overview}</p>
                  {job.points.length > 0 && (
                    <ul className="mt-5 space-y-3">
                      {job.points.map((point) => (
                        <li key={point} className="relative pl-5 text-[0.9375rem] leading-relaxed text-body">
                          <span aria-hidden="true" className="absolute left-0 top-[0.7em] size-1 rounded-full bg-muted" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-6">
                    <TechList items={job.stack} brand />
                  </div>
                </div>
                {job.previews?.length ? <ExperiencePreview previews={job.previews} /> : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
