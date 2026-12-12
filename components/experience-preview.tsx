"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { Experience } from "@/lib/content";

type Previews = NonNullable<Experience["previews"]>;

export function ExperiencePreview({ previews }: { previews: Previews }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const current = previews[active];

  return (
    <div className="rounded-[1.25rem] border border-line bg-surface p-3 shadow-[var(--shadow)]">
      {previews.length > 1 && (
        <div role="tablist" aria-label="Product previews" className="mb-3 inline-flex rounded-full border border-line p-1">
          {previews.map((p, i) => (
            <button
              key={p.label}
              role="tab"
              type="button"
              id={`${id}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${id}-panel`}
              onClick={() => setActive(i)}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-body transition-colors aria-selected:bg-ink aria-selected:text-bg"
            >
              {p.label}
            </button>
          ))}
        </div>
      )}
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-bg">
          <Image src={current.shot.src} alt={current.shot.alt} fill sizes="(min-width: 1024px) 400px, 90vw" className="object-cover object-top" />
        </div>
        <p className="mt-3 px-1 pb-1 text-[0.8125rem] leading-relaxed text-body">{current.caption}</p>
      </div>
    </div>
  );
}
