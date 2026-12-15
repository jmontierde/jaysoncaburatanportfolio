"use client";

import { useState, useSyncExternalStore } from "react";
import { Check } from "./icons";

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Manila",
  hour: "numeric",
  minute: "2-digit",
});

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
}

export function LocalTime({ bare = false }: { bare?: boolean }) {
  const time = useSyncExternalStore(
    subscribe,
    () => formatter.format(Date.now()),
    () => null,
  );
  if (!time) return null;
  if (bare) return <span className="font-mono tabular">{time}</span>;
  return <span className="font-mono tabular text-ink"> · {time} now</span>;
}

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 text-[0.9375rem] font-medium text-ink transition-colors duration-200 hover:border-ink"
    >
      {copied ? (
        <>
          <Check size={15} className="text-accent-text" />
          Copied
        </>
      ) : (
        "Copy email"
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </button>
  );
}
