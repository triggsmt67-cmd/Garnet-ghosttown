"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { canMeasure, visitorEvent } from "@/lib/analytics";

const key = "garnet-analytics";
type Choice = "allow" | "decline";
let started = false;

function start(id: string) {
  const browser = window as Window & { dataLayer?: unknown[] };
  const queue = browser.dataLayer ??= [];
  function tag(...args: unknown[]) {
    // Google expects an Arguments object on the data layer.
    // eslint-disable-next-line prefer-rest-params
    if (args.length) queue.push(arguments);
  }
  if (!started) {
    started = true;
    tag("consent", "default", { analytics_storage: "granted", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied" });
    tag("js", new Date());
    tag("config", id, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.appendChild(script);
  }
  function track(event: MouseEvent) {
    const link = event.target instanceof Element && event.target.closest("a[href]");
    if (!(link instanceof HTMLAnchorElement)) return;
    let url: URL;
    try { url = new URL(link.href); } catch { return; }
    const name = url && visitorEvent(url, location.origin);
    if (name) tag("event", name);
  }
  document.addEventListener("click", track, true);
  return () => document.removeEventListener("click", track, true);
}

function disable(id: string) {
  Reflect.set(window, "ga-disable-" + id, true);
  for (const cookie of ["_ga", "_ga_" + id.slice(2)]) {
    document.cookie = cookie + "=; Max-Age=0; Path=/; Domain=garnetghosttown.org";
  }
  location.reload();
}

export function Analytics({ id }: { id: string }) {
  const [choice, setChoice] = useState<Choice | "ask" | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!canMeasure(id, location.origin)) return;
    function sync() {
      try {
        const saved = localStorage.getItem(key);
        if (started && saved !== "allow") return disable(id);
        setChoice(saved === "allow" || saved === "decline" ? saved : "ask");
      } catch { /* Leave tracking off when storage is unavailable. */ }
    }
    window.addEventListener("storage", sync);
    sync();
    return () => window.removeEventListener("storage", sync);
  }, [id]);
  useEffect(() => {
    if (choice === "allow") return start(id);
  }, [choice, id]);

  function choose(next: Choice) {
    try { localStorage.setItem(key, next); } catch { /* Session only. */ }
    setOpen(false);
    setChoice(next);
    if (next === "decline" && started) {
      disable(id);
    }
  }
  if (!choice) return null;
  return <>
    <button type="button" className="text-sm underline underline-offset-4" onClick={() => setOpen(true)}>Analytics preferences</button>
    {(open || choice === "ask") && createPortal(
      <aside aria-label="Analytics preferences" className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-xl rounded-lg border border-stone-300 bg-[#faf7ee] p-5 text-base text-[#24352b] shadow-xl">
        <p>May we use Google Analytics cookies to see which pages and trip planning links visitors use? You can change your choice in the footer.</p>
        <div className="mt-3 flex gap-3">
          {(["allow", "decline"] as const).map(value =>
            <button type="button" key={value} className="min-h-11 rounded border px-4 font-semibold hover:bg-stone-200" onClick={() => choose(value)}>
              {value === "allow" ? "Allow analytics" : "Decline"}
            </button>)}
        </div>
      </aside>, document.body)}
  </>;
}
