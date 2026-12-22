"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useInquiryPrefill } from "@/components/inquiry-prefill";
import { Turnstile, turnstileSiteKey } from "@/components/turnstile";

const label = "block min-w-0 text-xs font-semibold text-[#162642]";
const control =
  "mt-1.5 block w-full rounded-xl border border-ink/50 bg-white px-4 py-3 text-base sm:text-sm font-normal text-[#262523] placeholder:text-bark focus:border-navy focus:outline-none forced-colors:focus:outline-solid forced-colors:focus:outline-2 focus:shadow-none focus:ring-1 focus:ring-navy aria-[invalid=true]:border-error";
const row = "mb-5 grid gap-4 sm:grid-cols-2";

/* Visual marker only: the inputs carry `required` for assistive technology. */
function Required() {
  return (
    <span aria-hidden="true" className="ml-0.5 text-error">
      *
    </span>
  );
}

export function InquiryForm({
  initialService = "",
}: {
  initialService?: string;
}) {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const prefill = useInquiryPrefill()?.prefill;
  const [verified, setVerified] = useState(false);
  const resetTurnstile = useRef<(() => void) | null>(null);

  // Picker and service links fill in the form without overwriting typed text.
  useEffect(() => {
    const form = formRef.current;
    if (!form || !prefill) return;
    const service = form.elements.namedItem("service") as HTMLSelectElement;
    const text = form.elements.namedItem("message") as HTMLTextAreaElement;
    service.value = prefill.service;
    if (prefill.message && !text.value.trim()) text.value = prefill.message;
    const name = form.elements.namedItem("name") as HTMLInputElement;
    window.setTimeout(() => name.focus({ preventScroll: true }), 400);
  }, [prefill]);

  useEffect(() => {
    if (message) statusRef.current?.focus();
  }, [message]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (turnstileSiteKey && !verified) {
      setState("error");
      setErrors({});
      setMessage(
        "The security check has not finished yet. Please wait a moment and send again, or email me directly if this keeps happening.",
      );
      return;
    }
    setState("sending");
    setErrors({});
    setMessage("");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      const result = await response.json();
      if (!response.ok) {
        setErrors(result.errors ?? {});
        throw new Error(
          result.message ??
            "Your inquiry could not be sent. Please try again or email me directly.",
        );
      }
      setState("success");
      setMessage(
        "Thank you for reaching out. Your inquiry has been received successfully.",
      );
      form.reset();
      window.dispatchEvent(new Event("inquiry:accepted"));
    } catch (error) {
      setState("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Please try again or email me directly.",
      );
    } finally {
      // Each Turnstile token works once, so request a new one.
      resetTurnstile.current?.();
    }
  }

  const errorId = (field: string) => `${uid}-${field}-error`;
  const fieldError = (field: string) =>
    errors[field] ? (
      <span
        className="mt-1.5 block text-[0.9375rem] font-medium text-error"
        id={errorId(field)}
      >
        {errors[field][0]}
      </span>
    ) : null;
  const errorProps = (field: string) => ({
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? errorId(field) : undefined,
  });

  return (
    <form
      ref={formRef}
      className="min-w-0 rounded-3xl bg-[#F6F2EA] p-5 text-sm text-ink shadow-2xl sm:p-9"
      onSubmit={submit}
    >
      <div className={row}>
        <label className={label}>
          Your name
          <Required />
          <input
            className={control}
            name="name"
            placeholder="Juan Dela Cruz"
            autoComplete="name"
            required
            maxLength={120}
            {...errorProps("name")}
          />
          {fieldError("name")}
        </label>
        <label className={label}>
          Email address
          <Required />
          <input
            className={control}
            name="email"
            placeholder="juan@business.com"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            {...errorProps("email")}
          />
          {fieldError("email")}
        </label>
      </div>
      <div className={row}>
        <label className={label}>
          Business name (optional)
          <input
            className={control}
            name="business_name"
            placeholder="e.g. Dela Cruz Catering"
            autoComplete="organization"
            maxLength={160}
            {...errorProps("business_name")}
          />
          {fieldError("business_name")}
        </label>
        <label className={label}>
          Phone number (optional)
          <input
            className={control}
            name="phone"
            placeholder="+63 9XX XXX XXXX"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            {...errorProps("phone")}
          />
          {fieldError("phone")}
        </label>
      </div>
      <div className={row}>
        <label className={label}>
          What can I help with?
          <Required />
          <select
            className={control}
            name="service"
            defaultValue={initialService}
            required
            {...errorProps("service")}
          >
            <option value="" disabled>
              Select a service
            </option>
            <option value="website">Business website</option>
            <option value="application">Custom business application</option>
            <option value="maintenance">Maintenance or improvements</option>
            <option value="unsure">I’d like your advice</option>
          </select>
          {fieldError("service")}
        </label>
        <label className={label}>
          Budget range (PHP, optional)
          <select
            className={control}
            name="budget"
            defaultValue=""
            {...errorProps("budget")}
          >
            <option value="">Let’s discuss</option>
            <option value="under-25000">Under ₱25,000</option>
            <option value="25000-50000">₱25,000–₱50,000</option>
            <option value="50000-100000">₱50,000–₱100,000</option>
            <option value="over-100000">Over ₱100,000</option>
          </select>
          {fieldError("budget")}
        </label>
      </div>
      <label className={`${label} mb-5`}>
        When would you like to start? (optional)
        <select
          className={control}
          name="timeline"
          defaultValue=""
          {...errorProps("timeline")}
        >
          <option value="">Let’s discuss</option>
          <option value="soon">As soon as practical</option>
          <option value="1-3-months">Within 1–3 months</option>
          <option value="exploring">I’m exploring options</option>
        </select>
        {fieldError("timeline")}
      </label>
      <label className={label}>
        Tell me about your project
        <Required />
        <textarea
          className={`${control} resize-y`}
          name="message"
          rows={4}
          required
          minLength={20}
          maxLength={5000}
          placeholder="What would you like to build or improve? Tell me about your goals, current challenges, or any features you have in mind."
          {...errorProps("message")}
        />
        {fieldError("message")}
      </label>
      <div
        className="absolute size-px overflow-hidden [clip-path:inset(50%)]"
        aria-hidden="true"
      >
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <Turnstile onChange={setVerified} resetRef={resetTurnstile} />
      <p className="my-4 text-xs leading-relaxed text-bark">
        Your budget helps me suggest a practical approach. The final cost
        depends on the agreed scope.
      </p>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <label className="flex cursor-pointer items-center gap-2 min-h-11 text-xs leading-normal text-bark">
            <input
              className="size-4 shrink-0 accent-navy focus-visible:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2"
              name="consent"
              type="checkbox"
              value="yes"
              required
              {...errorProps("consent")}
            />
            <span>
              I agree to the{" "}
              <Link
                className="font-semibold text-navy curved-underline"
                href="/privacy"
              >
                privacy notice
              </Link>{" "}
              and to being contacted about this inquiry.
              <Required />
            </span>
          </label>
          {fieldError("consent")}
        </div>
        <button
          className="shrink-0 cursor-pointer rounded-xl bg-[#162642] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#1F3459] disabled:cursor-progress disabled:opacity-70"
          type="submit"
          disabled={state === "sending"}
        >
          {state === "sending" ? "Sending…" : "Send project inquiry →"}
        </button>
      </div>
      {message && (
        <div
          ref={statusRef}
          role={state === "error" ? "alert" : "status"}
          className={`mt-6 rounded-control p-4 text-[1rem] font-medium ${state === "success" ? "bg-sage text-ink" : "border border-error/40 bg-[#fbecea] text-error"}`}
          tabIndex={-1}
        >
          {message}
        </div>
      )}
    </form>
  );
}
