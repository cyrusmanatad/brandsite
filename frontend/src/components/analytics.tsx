"use client";

import Link from "next/link";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { buttonStyles } from "@/components/ui";
import { analyticsId as id, cloudflareToken } from "@/lib/analytics";

// A choice for one provider does not opt the visitor into another.
const key = cloudflareToken
  ? id
    ? "analytics-choice-ga-cf"
    : "analytics-choice-cf"
  : "analytics-choice";
let tabChoice: string | undefined;

function readChoice() {
  if (tabChoice) return tabChoice;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener(key, refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener(key, refresh);
  };
}

declare global {
  interface Window {
    dataLayer?: IArguments[];
    [flag: `ga-disable-${string}`]: boolean;
  }
}

// Google’s command queue expects the arguments object.
const gtag: (...args: unknown[]) => void = function () {
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
};

export function Analytics({
  paths,
  className,
}: {
  paths: string[];
  className: string;
}) {
  const path = usePathname();
  const choice = useSyncExternalStore(subscribe, readChoice, () => undefined);
  const [editing, setEditing] = useState(false);
  const previous = useRef("");
  const hadConsent = useRef(false);
  const enabled = choice === "allow" && paths.includes(path);
  const open = editing || choice === null;

  useEffect(() => {
    if (!id) return;
    window[`ga-disable-${id}`] = !enabled;
    if (!enabled) {
      previous.current = "";
      return;
    }
    const url = window.location.origin + path;
    if (previous.current !== url) {
      const page = { page_location: url, page_referrer: previous.current };
      if (!previous.current) {
        gtag("js", new Date());
        gtag("config", id, {
          send_page_view: false,
          allow_google_signals: false,
          allow_ad_personalization_signals: false,
          ...page,
        });
      }
      gtag("event", "page_view", page);
      previous.current = url;
    }
    const lead = () => gtag("event", "generate_lead", { page_location: url });
    window.addEventListener("inquiry:accepted", lead);
    return () => window.removeEventListener("inquiry:accepted", lead);
  }, [enabled, path]);

  useEffect(() => {
    // Reload only on withdrawal to remove Cloudflare’s navigation listeners.
    if (cloudflareToken && hadConsent.current && choice !== "allow") {
      window.location.reload();
    }
    hadConsent.current = choice === "allow";
  }, [choice]);

  function choose(value: "allow" | "decline") {
    try {
      localStorage.setItem(key, value);
      tabChoice = undefined;
    } catch {
      tabChoice = value;
    }
    window.dispatchEvent(new Event(key));
    setEditing(false);
  }

  return (
    <>
      {enabled && id && (
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
          referrerPolicy="origin"
        />
      )}
      {enabled && cloudflareToken && (
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={JSON.stringify({ token: cloudflareToken })}
          referrerPolicy="origin"
        />
      )}
      <button
        type="button"
        className={`cursor-pointer ${className}`}
        aria-expanded={open}
        onClick={() => setEditing(!editing)}
      >
        Analytics settings
      </button>
      {open && (
        <aside
          aria-label="Analytics preferences"
          className="fixed right-4 bottom-4 left-4 z-40 max-h-[85dvh] overflow-auto rounded-panel border border-white/20 bg-navy p-5 text-sm text-white shadow-lg sm:left-auto sm:max-w-md"
        >
          <p className="mb-2 font-semibold text-base">Allow analytics?</p>
          <p>
            {id &&
              "Google Analytics uses cookies to count visits and successful inquiries. "}
            {cloudflareToken &&
              "Cloudflare Web Analytics measures visits and page speed. "}
            Your form answers stay out of analytics.{" "}
            <Link className="curved-underline" href="/privacy">
              Privacy notice
            </Link>
          </p>
          {choice === "allow" && cloudflareToken && (
            <p className="mt-2">
              Declining reloads this page. Save any draft first.
            </p>
          )}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              className={buttonStyles.outlineOnDark}
              onClick={() => choose("decline")}
            >
              Decline
            </button>
            <button
              type="button"
              className={buttonStyles.outlineOnDark}
              onClick={() => choose("allow")}
            >
              Allow
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
