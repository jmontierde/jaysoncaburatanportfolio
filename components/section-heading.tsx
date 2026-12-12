import type { ReactNode } from "react";

export function SectionHeading({ id, title, aside }: { id: string; title: string; aside?: ReactNode }) {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <h2 id={`${id}-title`} className="font-display text-[clamp(2.5rem,5.2vw,4rem)] leading-[0.95]">
          {title}
        </h2>
        {aside}
      </div>
      <div aria-hidden="true" className="relative mt-5 h-px bg-line">
        <span className="absolute inset-y-0 left-0 w-[min(24rem,36%)] bg-line-strong" />
      </div>
    </div>
  );
}
