"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from "react";
import { ChevronLeft, ChevronRight } from "./icons";

const PIN_QUERY = "(min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)";

function subscribePin(onChange: () => void) {
  const mq = window.matchMedia(PIN_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function usePinned() {
  return useSyncExternalStore(
    subscribePin,
    () => window.matchMedia(PIN_QUERY).matches,
    () => false,
  );
}

type RailState = {
  sectionRef: RefObject<HTMLElement | null>;
  trackRef: RefObject<HTMLUListElement | null>;
  distance: RefObject<number>;
  pinned: boolean;
  index: number;
  setIndex: (i: number) => void;
};

const RailContext = createContext<RailState | null>(null);

function useRail() {
  const ctx = useContext(RailContext);
  if (!ctx) throw new Error("Rail components must be inside <RailSection>");
  return ctx;
}

function items(el: HTMLElement) {
  return Array.from(el.querySelectorAll<HTMLElement>("[data-rail-item]"));
}

export function RailSection({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const distance = useRef(0);
  const [index, setIndex] = useState(0);
  const pinned = usePinned();

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!pinned || !section || !track) return;

    let frame = 0;
    const measure = () => {
      const last = items(track).at(-1);
      const end = last ? last.offsetLeft + last.offsetWidth + parseFloat(getComputedStyle(track).paddingRight) : 0;
      distance.current = Math.max(0, end - track.clientWidth);
      section.style.height = `${window.innerHeight + distance.current}px`;
    };
    const update = () => {
      frame = 0;
      const d = distance.current;
      const progress = d > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / d)) : 0;
      track.style.transform = `translate3d(${-progress * d}px,0,0)`;
      setIndex(Math.round(progress * (items(track).length - 1)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frame);
      section.style.height = "";
      track.style.transform = "";
    };
  }, [pinned]);

  return (
    <RailContext.Provider value={{ sectionRef, trackRef, distance, pinned, index, setIndex }}>
      <section id="work" ref={sectionRef} aria-labelledby="work-title" className={`relative z-10 rounded-t-[2rem] border-t border-line bg-bg shadow-[0_-32px_64px_-32px_rgb(0_0_0/0.45)] sm:rounded-t-[2.5rem] ${pinned ? "" : "py-24 sm:py-32"}`}>
        <div className={pinned ? "sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-20" : undefined}>
          {heading}
          {children}
        </div>
      </section>
    </RailContext.Provider>
  );
}

export function WorkRailControls({ total }: { total: number }) {
  const { sectionRef, trackRef, distance, pinned, index } = useRail();
  const pad = (n: number) => String(n).padStart(2, "0");

  const go = (dir: 1 | -1) => {
    const next = Math.min(Math.max(index + dir, 0), total - 1);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (pinned) {
      const section = sectionRef.current;
      if (!section) return;
      const top = section.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + (next / (total - 1)) * distance.current, behavior });
      return;
    }
    const track = trackRef.current;
    const target = track ? items(track)[next] : undefined;
    target?.scrollIntoView({ inline: "start", block: "nearest", behavior });
  };

  const btn =
    "grid size-10 place-items-center rounded-full border border-line text-ink transition-colors duration-200 hover:border-line-strong disabled:cursor-not-allowed disabled:opacity-35";

  return (
    <div className="flex items-center gap-4">
      <p className="font-mono tabular text-xs text-muted" aria-live="polite">
        <span className="text-ink">{pad(index + 1)}</span> / {pad(total)}
      </p>
      <div className="flex gap-2">
        <button type="button" className={btn} onClick={() => go(-1)} disabled={index === 0} aria-label="Previous project">
          <ChevronLeft size={16} />
        </button>
        <button type="button" className={btn} onClick={() => go(1)} disabled={index === total - 1} aria-label="Next project">
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

export function WorkRail({ children }: { children: ReactNode }) {
  const { trackRef, pinned, setIndex } = useRail();

  useEffect(() => {
    const el = trackRef.current;
    if (!el || pinned) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const list = items(el);
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) return setIndex(list.length - 1);
      const start = el.getBoundingClientRect().left + parseFloat(getComputedStyle(el).scrollPaddingLeft || "0");
      let best = 0;
      let bestDist = Infinity;
      list.forEach((item, i) => {
        const d = Math.abs(item.getBoundingClientRect().left - start);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setIndex(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [trackRef, pinned, setIndex]);

  return (
    <ul
      ref={trackRef}
      aria-label="Projects"
      className={`relative mt-10 flex gap-4 px-[var(--rail-gutter)] pb-4 [--rail-gutter:1.25rem] [scroll-padding-inline:var(--rail-gutter)] sm:gap-5 sm:[--rail-gutter:max(2rem,calc((100vw-76rem)/2+2rem))] ${
        pinned ? "will-change-transform" : "no-scrollbar snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
      }`}
    >
      {children}
    </ul>
  );
}
