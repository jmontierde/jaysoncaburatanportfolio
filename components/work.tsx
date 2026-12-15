import Image from "next/image";
import { projects, type Project } from "@/lib/content";
import { ArrowUpRight, GitHubIcon, Globe } from "./icons";
import { LazyVideo } from "./lazy-video";
import { SectionHeading } from "./section-heading";
import { TechList } from "./tech-pill";
import { RailSection, WorkRail, WorkRailControls } from "./work-rail";

function Preview({ project }: { project: Project }) {
  const p = project.preview;
  const frame =
    "relative mt-7 aspect-[16/10] overflow-hidden lg:aspect-[16/8.5] rounded-2xl border border-line bg-bg";

  if (p.layout === "phones") {
    return (
      <div className={frame}>
        <div className="absolute inset-x-0 bottom-0 top-6 flex items-start justify-center gap-[4%] px-6">
          {p.phones.map((shot, i) => (
            <div
              key={shot.src}
              className={`relative aspect-[471/1024] w-[26%] overflow-hidden rounded-[1.1rem] border border-line-strong shadow-[var(--shadow)] transition-transform duration-700 ease-[var(--ease-out-expo)] ${
                i === 1 ? "group-hover:-translate-y-2" : "translate-y-6 group-hover:translate-y-4"
              }`}
            >
              <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 1024px) 160px, 24vw" className="object-cover object-top" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (p.layout === "desktop" && p.video) {
    return (
      <div className="relative mt-7 aspect-video overflow-hidden rounded-2xl border border-line bg-bg">
        <LazyVideo
          src={p.video}
          poster={p.main.src}
          label={`${project.title} product demo`}
          className="absolute inset-0 size-full object-contain"
        />
      </div>
    );
  }

  return (
    <div className={frame}>
      <div className="absolute inset-x-6 bottom-0 top-6 overflow-hidden rounded-t-xl border border-b-0 border-line-strong transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1.5">
        <Image
          src={p.main.src}
          alt={p.main.alt}
          fill
          sizes="(min-width: 1024px) 560px, 86vw"
          className="object-cover object-top"
        />
      </div>
      {p.layout === "combo" && (
        <div className="absolute bottom-[-18%] right-5 aspect-[1400/3043] w-[22%] overflow-hidden rounded-[1rem] border border-line-strong shadow-[var(--shadow)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-3">
          <Image src={p.phone.src} alt={p.phone.alt} fill sizes="140px" className="object-cover object-top" />
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const pill =
    "inline-flex h-9 items-center gap-1.5 rounded-full border border-line-strong px-3.5 text-[0.8125rem] font-medium text-ink transition-colors duration-200 hover:border-ink";
  return (
    <article
      aria-labelledby={`${project.slug}-name`}
      className="group flex h-full flex-col rounded-[1.5rem] border border-line bg-surface p-5 shadow-[var(--shadow)] transition-colors duration-300 hover:border-line-strong sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3.5">
          <span
            aria-hidden="true"
            className="font-display grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-xl"
          >
            {project.title[0]}
          </span>
          <div className="min-w-0">
            <h3 id={`${project.slug}-name`} className="font-display text-[1.75rem] leading-none sm:text-[2rem]">
              {project.title}
            </h3>
          </div>
        </div>
        {(project.liveUrl || project.repoUrl) && (
          <div className="flex gap-2">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={pill} aria-label={`${project.title} live site`}>
                <Globe size={13} />
                Live
                <ArrowUpRight size={13} />
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={pill} aria-label={`${project.title} on GitHub`}>
                <GitHubIcon size={13} />
                GitHub
                <ArrowUpRight size={13} />
              </a>
            )}
          </div>
        )}
      </div>

      <p className="mt-5 text-xs leading-relaxed text-muted">{[project.tagline, ...project.domains].join(", ")}</p>
      <p className="mt-3 max-w-[38rem] text-[0.9375rem] leading-relaxed text-body">{project.description}</p>
      <div className="mt-5">
        <TechList items={project.stack} />
      </div>
      <div className="mt-auto">
        <Preview project={project} />
      </div>
    </article>
  );
}

export function Work() {
  return (
    <RailSection
      heading={
        <div className="mx-auto w-full max-w-[76rem] px-5 sm:px-8">
          <SectionHeading id="work" title="Selected Work" aside={<WorkRailControls total={projects.length} />} />
        </div>
      }
    >
      <WorkRail>
        {projects.map((project) => (
          <li key={project.slug} data-rail-item className="w-[88vw] shrink-0 snap-start sm:w-[34rem] lg:w-[38rem]">
            <ProjectCard project={project} />
          </li>
        ))}
      </WorkRail>
    </RailSection>
  );
}
