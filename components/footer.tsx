import { site } from "@/lib/content";
import { ArrowUpRight } from "./icons";
import { LogoMark } from "./logo-mark";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[76rem] flex-col gap-4 px-5 py-10 text-[0.8125rem] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="flex items-center">
          <LogoMark className="mr-2.5 size-5 shrink-0" />
          <span className="font-display text-sm text-ink">{site.name}</span>
          <span className="mx-2">·</span>
          {site.title}
        </p>
        <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-ink">
          Back to top
          <ArrowUpRight size={13} className="-rotate-45" />
        </a>
      </div>
    </footer>
  );
}
