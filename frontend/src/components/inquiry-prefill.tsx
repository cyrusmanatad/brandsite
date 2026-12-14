"use client";

import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ServiceValue } from "@/lib/content";

export type Prefill = {
  service: ServiceValue;
  message?: string;
  /* Changes on every request so the form reacts to repeated clicks. */
  nonce: number;
};

type PrefillContextValue = {
  prefill: Prefill | null;
  request: (service: ServiceValue, message?: string) => void;
};

const PrefillContext = createContext<PrefillContextValue | null>(null);

/* Wraps the homepage so the picker and service panels can fill in the form. */
export function InquiryPrefillProvider({ children }: { children: ReactNode }) {
  const [prefill, setPrefill] = useState<Prefill | null>(null);
  const request = useCallback((service: ServiceValue, message?: string) => {
    setPrefill({ service, message, nonce: Date.now() });
  }, []);
  const value = useMemo(() => ({ prefill, request }), [prefill, request]);
  return (
    <PrefillContext.Provider value={value}>{children}</PrefillContext.Provider>
  );
}

export function useInquiryPrefill() {
  return useContext(PrefillContext);
}

/*
 * On the homepage (inside the provider, with enabled) it jumps to #contact and
 * fills in the form. Elsewhere it links to /contact with the service selected.
 */
export function PrefillLink({
  service,
  message,
  enabled = true,
  className,
  children,
}: {
  service: ServiceValue;
  message?: string;
  enabled?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const context = useInquiryPrefill();
  if (!context || !enabled) {
    return (
      <Link href={`/contact?service=${service}`} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href="#contact"
      className={className}
      onClick={() => context.request(service, message)}
    >
      {children}
    </a>
  );
}
