"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function HeroStage({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const inner = innerRef.current;
    if (!section || !inner) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    const update = () => {
      frame = 0;
      const height = section.offsetHeight;
      const pinStart = Math.max(0, height - window.innerHeight);
      section.style.top = `${-pinStart}px`;
      if (reduce.matches) {
        inner.style.transform = "";
        inner.style.opacity = "";
        return;
      }
      const span = Math.max(1, height - pinStart);
      const p = Math.min(1, Math.max(0, (window.scrollY - section.offsetTop - pinStart) / span));
      inner.style.transform = `scale(${1 - p * 0.06})`;
      inner.style.opacity = `${1 - p * 0.55}`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduce.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduce.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="top" ref={sectionRef} className="sticky top-0 z-0 border-b border-line">
      <div ref={innerRef} className="origin-[50%_0%] will-change-[transform,opacity]">
        {children}
      </div>
    </section>
  );
}
