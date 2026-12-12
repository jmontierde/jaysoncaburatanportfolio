"use client";

import { useEffect, useRef } from "react";

const TOP = 12;
const BOTTOM = 24;

export function TimelineTrack() {
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fill = fillRef.current;
    const root = fill?.parentElement;
    if (!fill || !root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-timeline-item]"));

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const max = rect.height - TOP - BOTTOM;
      const reach = Math.min(max, Math.max(0, window.innerHeight * 0.55 - rect.top - TOP));
      fill.style.height = `${reach}px`;
      for (const item of items) {
        const dot = item.offsetTop + 9 - TOP;
        item.toggleAttribute("data-passed", reach >= dot);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <span aria-hidden="true" className="absolute bottom-6 left-[5px] top-3 w-px bg-line-strong" />
      <span ref={fillRef} aria-hidden="true" className="absolute left-[5px] top-3 h-0 w-px bg-ink" />
    </>
  );
}
