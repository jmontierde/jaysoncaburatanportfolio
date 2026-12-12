"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Experience } from "@/lib/content";
import { ArrowUpRight } from "./icons";

type Previews = NonNullable<Experience["previews"]>;

export function ExperiencePreview({ previews }: { previews: Previews }) {
  const [active, setActive] = useState(0);
  const [near, setNear] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const current = previews[active];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="h-fit rounded-[1.25rem] border border-line bg-surface p-3 shadow-[var(--shadow)]">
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
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-body transition-colors duration-200 hover:text-ink aria-selected:bg-ink aria-selected:text-bg"
            >
              {p.label}
            </button>
          ))}
        </div>
      )}
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`}>
        <div className="relative aspect-video overflow-hidden rounded-xl border border-line bg-bg">
          <video
            key={active}
            src={near ? current.video : undefined}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label={`${current.label} product demo`}
            className="absolute inset-0 size-full motion-safe:animate-[rise_0.6s_var(--ease-out-expo)_both] object-cover object-top"
          />
        </div>
        <div className="mt-3 flex items-start justify-between gap-4 px-1 pb-1">
          <p className="text-[0.8125rem] leading-relaxed text-body">
            <span className="font-medium text-ink">{current.label}.</span> {current.description}
          </p>
          {current.url ? (
            <a
              href={current.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${current.label}`}
              className="inline-flex shrink-0 items-center gap-1 text-[0.8125rem] font-medium text-ink link-underline"
            >
              Visit
              <ArrowUpRight size={13} />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
