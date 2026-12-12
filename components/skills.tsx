import { skillGroups } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { TechPill } from "./tech-pill";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line bg-band py-24 sm:py-32">
      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        <SectionHeading id="skills" title="Skills" />
        <dl className="mt-6">
          {skillGroups.map((group) => (
            <div key={group.label} data-reveal className="grid gap-4 border-b border-line py-8 last:border-b-0 lg:grid-cols-[16rem_1fr] lg:gap-10">
              <dt className="font-display text-xl leading-tight sm:text-2xl">{group.label}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <TechPill name={item} size="md" />
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
