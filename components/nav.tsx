"use client";

import { useEffect, useState } from "react";
import { navItems, site } from "@/lib/content";
import { Close, Menu, Moon, Sun } from "./icons";
import { LogoMark } from "./logo-mark";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-14 max-w-[76rem] items-center justify-between gap-4 rounded-full border border-line bg-[var(--nav)] pl-5 pr-2 shadow-[var(--shadow)] backdrop-blur-xl sm:h-[3.75rem] sm:pl-6"
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display text-[0.95rem] tracking-[0.01em] sm:text-base"
          onClick={() => setOpen(false)}
        >
          <LogoMark className="size-6 shrink-0 sm:size-7" />
          {site.name}
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className="rounded-full px-3.5 py-2 text-[0.8125rem] text-body transition-colors duration-200 hover:text-ink aria-[current]:text-ink"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Switch color theme"
            className="grid size-10 place-items-center rounded-full border border-line text-body transition-colors duration-200 hover:border-line-strong hover:text-ink"
          >
            <Moon className="theme-icon-moon" size={15} />
            <Sun className="theme-icon-sun" size={15} />
          </button>
          <a
            href="#contact"
            className="hidden h-10 items-center rounded-full bg-accent px-5 text-[0.8125rem] font-semibold text-accent-ink transition-colors duration-200 hover:bg-accent-hover sm:inline-flex"
          >
            Contact me
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-full border border-line text-ink lg:hidden"
          >
            {open ? <Close size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="mx-auto mt-2 max-w-[76rem] rounded-3xl border border-line bg-[var(--nav)] p-2 shadow-[var(--shadow)] backdrop-blur-xl lg:hidden"
      >
        <ul>
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-2xl"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="mt-1 flex h-12 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-ink sm:hidden"
        >
          Contact me
        </a>
      </div>
    </header>
  );
}
