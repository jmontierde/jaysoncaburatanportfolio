import { experiences } from "@/lib/content";
import { ExperiencePreview } from "./experience-preview";
import { SectionHeading } from "./section-heading";
import { TechList } from "./tech-pill";
import { TimelineTrack } from "./timeline-track";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-24 sm:py-32">
      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        <SectionHeading id="experience" title="Experience" />

        <div className="relative mt-14">
          <TimelineTrack />
          <ol>
            {experiences.map((job) => (
              <li key={`${job.company}-${job.role}`} data-reveal data-timeline-item className="group relative pb-16 pl-9 last:pb-0 sm:pl-12">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-[0.55rem] size-[11px] rounded-full ring-4 ring-bg transition-[background-color,border-color,transform] duration-500 ease-[var(--ease-out-expo)] group-data-[passed]:scale-110 ${
                    job.current ? "bg-accent" : "border border-muted bg-bg group-data-[passed]:border-ink group-data-[passed]:bg-ink"
                  }`}
                />
                <div className="grid gap-x-6 sm:grid-cols-[minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-[auto_auto_1fr] lg:gap-x-10">
                  <h3 className="text-[1.375rem] font-semibold leading-snug tracking-[-0.01em] text-ink sm:col-start-1 sm:row-start-1 sm:text-[1.625rem]">
                    {job.role}, <span className="font-normal text-body">{job.company}</span>
                  </h3>
                  <p
                    className={`mt-1 font-mono tabular text-[0.8125rem] text-muted sm:col-start-2 sm:row-start-1 sm:mt-0 sm:self-baseline sm:justify-self-end ${
                      job.previews?.length ? "lg:hidden" : ""
                    }`}
                  >
                    {job.dates}
                  </p>
                  <p className="mt-1.5 text-[0.8125rem] text-muted sm:col-start-1 sm:row-start-2">{job.location}</p>

                  <div className="mt-6 max-w-[44rem] sm:col-span-2 sm:row-start-3 lg:col-span-1 lg:col-start-1">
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
                  {job.previews?.length ? (
                    <div className="mt-10 sm:col-span-2 sm:row-start-4 lg:col-span-1 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0">
                      <p className="mb-4 hidden pt-2 text-right font-mono tabular text-[0.8125rem] text-muted lg:block">{job.dates}</p>
                      <ExperiencePreview previews={job.previews} />
                    </div>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
