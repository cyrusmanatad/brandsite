"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";

// Public site key, inlined at build time. Without it the form has no widget.
export const turnstileSiteKey =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || null;

/** The hidden field Turnstile adds to the enclosing form. */
export const turnstileField = "cf-turnstile-response";

type RenderOptions = {
  sitekey: string;
  action: string;
  appearance: "interaction-only";
  size: "flexible";
  callback: () => void;
  "expired-callback": () => void;
  "error-callback": () => void;
};

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: RenderOptions) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

/**
 * Cloudflare Turnstile in managed mode. Most visitors never see it; it only
 * appears when Cloudflare needs the visitor to interact. Tokens are
 * single-use, so call the `reset` handle after every submission.
 */
export function Turnstile({
  onChange,
  resetRef,
}: {
  onChange: (ready: boolean) => void;
  resetRef: React.RefObject<(() => void) | null>;
}) {
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const change = useRef(onChange);

  useEffect(() => {
    change.current = onChange;
  }, [onChange]);

  function render() {
    const element = container.current;
    if (!element || !window.turnstile || !turnstileSiteKey || widget.current)
      return;
    widget.current = window.turnstile.render(element, {
      sitekey: turnstileSiteKey,
      action: "inquiry",
      appearance: "interaction-only",
      size: "flexible",
      callback: () => change.current(true),
      "expired-callback": () => change.current(false),
      "error-callback": () => change.current(false),
    });
  }

  useEffect(() => {
    resetRef.current = () => {
      if (!widget.current) return;
      change.current(false);
      window.turnstile?.reset(widget.current);
    };
    return () => {
      resetRef.current = null;
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = null;
    };
  }, [resetRef]);

  if (!turnstileSiteKey) return null;
  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={render}
      />
      <div ref={container} />
    </>
  );
}
