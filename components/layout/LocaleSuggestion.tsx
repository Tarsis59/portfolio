"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

const COOKIE = "locale-dismissed=1";
const noop = () => () => {};
const prefersEnglish = () =>
  (navigator.languages?.[0] ?? navigator.language ?? "").toLowerCase().startsWith("en") &&
  !document.cookie.includes(COOKIE);

export function LocaleSuggestion({ text, dismiss }: { text: string; dismiss: string }) {
  const eligible = useSyncExternalStore(noop, prefersEnglish, () => false);
  const [closed, setClosed] = useState(false);

  if (!eligible || closed || !text) return null;

  const close = () => {
    document.cookie = `${COOKIE}; path=/; max-age=31536000; samesite=lax`;
    setClosed(true);
  };

  return (
    <div
      role="status"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-md items-center justify-between gap-3 rounded-xl border border-border bg-bg-2/95 px-4 py-3 text-sm shadow-[0_12px_40px_-12px_rgb(0_0_0/0.6)] backdrop-blur"
    >
      <Link href="/en" hrefLang="en" lang="en" className="underline decoration-accent-2 underline-offset-4 hover:text-glow">
        {text}
      </Link>
      <button type="button" onClick={close} className="shrink-0 rounded-md px-2 py-1 text-muted hover:text-text">
        {dismiss}
      </button>
    </div>
  );
}
