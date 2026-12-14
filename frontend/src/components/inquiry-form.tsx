"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useInquiryPrefill } from "@/components/inquiry-prefill";
import { buttonStyles } from "@/components/ui";

const label = "mb-[22px] block text-[1rem] font-semibold";
const control =
  "mt-2 block min-h-[52px] w-full rounded-control border-[1.5px] border-field bg-white px-3.5 py-3 text-[1.0625rem] leading-[1.4] font-normal text-ink placeholder:text-[#857b70] hover:border-navy aria-[invalid=true]:border-error";
const note = "font-normal text-bark";

/* Visual marker only: the inputs carry `required` for assistive technology. */
function Required() {
  return (
    <span aria-hidden="true" className="ml-0.5 text-error">
      *
    </span>
  );
}

function Select(props: React.ComponentProps<"select">) {
  return (
    <span className="relative mt-2 block">
      <select {...props} className={`${control} mt-0 appearance-none pr-11`} />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[18px] size-2 -translate-y-3/4 rotate-45 border-r-2 border-b-2 border-navy"
      />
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
        "Thanks for getting in touch. Your message has been received, and I’ll reply by email.",
      );
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Please try again or email me directly.",
      );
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
      className="rounded-panel bg-paper p-[clamp(20px,4vw,48px)]"
      onSubmit={submit}
    >
      <p className="mb-5 text-[0.9375rem] text-bark">
        Fields marked <span className="text-error">*</span> are required.
      </p>
      <div className="grid grid-cols-2 gap-x-5 phone:grid-cols-1">
        <label className={label}>
          Your name
          <Required />
          <input
            className={control}
            name="name"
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
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            {...errorProps("email")}
          />
          {fieldError("email")}
        </label>
      </div>
      <div className="grid grid-cols-2 gap-x-5 phone:grid-cols-1">
        <label className={label}>
          Business name
          <input
            className={control}
            name="business_name"
            autoComplete="organization"
            maxLength={160}
            {...errorProps("business_name")}
          />
          {fieldError("business_name")}
        </label>
        <label className={label}>
          Phone number
          <input
            className={control}
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            {...errorProps("phone")}
          />
          {fieldError("phone")}
        </label>
      </div>
      <label className={label}>
        What can I help with?
        <Required />
        <Select
          name="service"
          defaultValue={initialService}
          required
          {...errorProps("service")}
        >
          <option value="" disabled>
            Choose one
          </option>
          <option value="website">Business website</option>
          <option value="application">Custom business application</option>
          <option value="maintenance">Maintenance or improvements</option>
          <option value="unsure">I’d like your advice</option>
        </Select>
        {fieldError("service")}
      </label>
      <div className="grid grid-cols-2 gap-x-5 phone:grid-cols-1">
        <label className={label}>
          Budget range <span className={note}>(PHP)</span>
          <Select name="budget" defaultValue="" {...errorProps("budget")}>
            <option value="">Let’s discuss</option>
            <option value="under-25000">Under ₱25,000</option>
            <option value="25000-50000">₱25,000–₱50,000</option>
            <option value="50000-100000">₱50,000–₱100,000</option>
            <option value="over-100000">Over ₱100,000</option>
          </Select>
          {fieldError("budget")}
        </label>
        <label className={label}>
          When would you like to start?
          <Select name="timeline" defaultValue="" {...errorProps("timeline")}>
            <option value="">Let’s discuss</option>
            <option value="soon">As soon as practical</option>
            <option value="1-3-months">Within 1–3 months</option>
            <option value="exploring">I’m exploring options</option>
          </Select>
          {fieldError("timeline")}
        </label>
      </div>
      <label className={label}>
        What would you like to improve?
        <Required />
        <textarea
          className={`${control} min-h-[140px] resize-y`}
          name="message"
          rows={5}
          required
          minLength={20}
          maxLength={5000}
          placeholder="For example: we take catering orders through chat and sometimes lose track of them."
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
      <label className="mb-2 grid grid-cols-[28px_1fr] items-start gap-x-3 text-[1rem] leading-[1.6]">
        <input
          className="mt-[3px] size-[22px] accent-navy"
          name="consent"
          type="checkbox"
          value="yes"
          required
          {...errorProps("consent")}
        />
        <span>
          I agree to the{" "}
          <Link
            className="font-semibold text-navy underline decoration-marigold decoration-2 underline-offset-4"
            href="/privacy"
          >
            privacy notice
          </Link>{" "}
          and to being contacted about this inquiry.
          <Required />
        </span>
      </label>
      {fieldError("consent")}
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          className={buttonStyles.primary}
          type="submit"
          disabled={state === "sending"}
        >
          {state === "sending" ? "Sending your message…" : "Send my message"}
        </button>
        <p className="text-[0.9375rem] text-bark">
          Budget ranges only start the conversation. Your quote depends on the
          agreed scope.
        </p>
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
