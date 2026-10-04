"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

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
        "Thanks for getting in touch. Your project inquiry has been received.",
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

  const fieldError = (field: string) =>
    errors[field] ? (
      <span
        className="mt-2 block text-[0.875rem] font-normal text-[#a42136]"
        id={`${field}-error`}
      >
        {errors[field][0]}
      </span>
    ) : null;
  const errorProps = (field: string) => ({
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });
  return (
    <form
      className="rounded-[7px] border border-line bg-wash p-8 phone:p-5"
      onSubmit={submit}
    >
      <div className="grid grid-cols-2 gap-4 phone:grid-cols-1 phone:gap-0">
        <label className="mb-[1.3rem] block text-[0.875rem] font-semibold">
          Your name
          <input
            className="mt-2 block min-h-12 w-full rounded border border-[#bcc7d8] bg-white p-3 text-[1rem] text-ink placeholder:text-[#64728a]"
            name="name"
            autoComplete="name"
            required
            maxLength={120}
            {...errorProps("name")}
          />
          {fieldError("name")}
        </label>
        <label className="mb-[1.3rem] block text-[0.875rem] font-semibold">
          Email address
          <input
            className="mt-2 block min-h-12 w-full rounded border border-[#bcc7d8] bg-white p-3 text-[1rem] text-ink placeholder:text-[#64728a]"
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
      <div className="grid grid-cols-2 gap-4 phone:grid-cols-1 phone:gap-0">
        <label className="mb-[1.3rem] block text-[0.875rem] font-semibold">
          Business name{" "}
          <span className="text-[0.8125rem] font-normal text-muted">
            (optional)
          </span>
          <input
            className="mt-2 block min-h-12 w-full rounded border border-[#bcc7d8] bg-white p-3 text-[1rem] text-ink placeholder:text-[#64728a]"
            name="business_name"
            autoComplete="organization"
            maxLength={160}
            {...errorProps("business_name")}
          />
          {fieldError("business_name")}
        </label>
        <label className="mb-[1.3rem] block text-[0.875rem] font-semibold">
          Phone number{" "}
          <span className="text-[0.8125rem] font-normal text-muted">
            (optional)
          </span>
          <input
            className="mt-2 block min-h-12 w-full rounded border border-[#bcc7d8] bg-white p-3 text-[1rem] text-ink placeholder:text-[#64728a]"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            {...errorProps("phone")}
          />
          {fieldError("phone")}
        </label>
      </div>
      <label className="mb-[1.3rem] block text-[0.875rem] font-semibold">
        What can I help with?
        <select
          className="mt-2 block min-h-12 w-full rounded border border-[#bcc7d8] bg-white p-3 text-[1rem] text-ink placeholder:text-[#64728a]"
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
      <div className="grid grid-cols-2 gap-4 phone:grid-cols-1 phone:gap-0">
        <label className="mb-[1.3rem] block text-[0.875rem] font-semibold">
          Budget range{" "}
          <span className="text-[0.8125rem] font-normal text-muted">
            (optional, PHP)
          </span>
          <select
            className="mt-2 block min-h-12 w-full rounded border border-[#bcc7d8] bg-white p-3 text-[1rem] text-ink placeholder:text-[#64728a]"
            name="budget"
            defaultValue=""
          >
            <option value="">Let’s discuss</option>
            <option value="under-25000">Under ₱25,000</option>
            <option value="25000-50000">₱25,000–₱50,000</option>
            <option value="50000-100000">₱50,000–₱100,000</option>
            <option value="over-100000">Over ₱100,000</option>
          </select>
          {fieldError("budget")}
        </label>
        <label className="mb-[1.3rem] block text-[0.875rem] font-semibold">
          When would you like to start?{" "}
          <span className="text-[0.8125rem] font-normal text-muted">
            (optional)
          </span>
          <select
            className="mt-2 block min-h-12 w-full rounded border border-[#bcc7d8] bg-white p-3 text-[1rem] text-ink placeholder:text-[#64728a]"
            name="timeline"
            defaultValue=""
          >
            <option value="">Let’s discuss</option>
            <option value="soon">As soon as practical</option>
            <option value="1-3-months">Within 1–3 months</option>
            <option value="exploring">I’m exploring options</option>
          </select>
          {fieldError("timeline")}
        </label>
      </div>
      <label className="mb-[1.3rem] block text-[0.875rem] font-semibold">
        Tell me about your project
        <textarea
          className="mt-2 block min-h-12 w-full rounded border border-[#bcc7d8] bg-white p-3 text-[1rem] text-ink placeholder:text-[#64728a] resize-y"
          name="message"
          rows={5}
          required
          minLength={20}
          maxLength={5000}
          placeholder="What does your business do, and what would you like to improve?"
          {...errorProps("message")}
        />
        {fieldError("message")}
      </label>
      <div
        className="absolute size-px overflow-hidden [clip-path:inset(50%)]"
        aria-hidden="true"
      >
        <label className="mb-[1.3rem] block text-[0.875rem] font-semibold">
          Website
          <input
            className="mt-2 block min-h-12 w-full rounded border border-[#bcc7d8] bg-white p-3 text-[1rem] text-ink placeholder:text-[#64728a]"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>
      <label className="mb-[1.3rem] flex items-start gap-[0.65rem] text-[0.875rem] leading-[1.6] font-normal [&_a]:text-accent [&_a]:underline">
        <input
          className="mt-[3px] size-[18px] shrink-0 accent-accent"
          name="consent"
          type="checkbox"
          value="yes"
          required
          {...errorProps("consent")}
        />
        <span>
          I agree to the <Link href="/privacy">privacy notice</Link> and to
          being contacted about this inquiry.
        </span>
      </label>
      {fieldError("consent")}
      <button
        className="inline-flex cursor-pointer items-center justify-center rounded-[5px] border px-6 py-[0.95rem] text-center text-[0.9375rem] font-semibold transition-colors duration-200 disabled:cursor-wait disabled:opacity-65 border-accent bg-accent text-white hover:border-[#1035b6] hover:bg-[#1035b6]"
        type="submit"
        disabled={state === "sending"}
      >
        {state === "sending" ? "Sending your inquiry…" : "Send project inquiry"}
      </button>
      <p className="mt-4 mb-0 text-[0.8125rem] tablet:text-justify">
        These budget ranges help start the conversation. Your quote will depend
        on the agreed scope.
      </p>
      {message && (
        <div
          role={state === "error" ? "alert" : "status"}
          className={`mt-6 rounded border p-4 text-[0.9375rem] ${state === "success" ? "border-[#9ccab2] bg-[#e5f5ed] text-[#175f39]" : "border-[#e2a7af] bg-[#fff0f1] text-[#91253b]"}`}
          tabIndex={-1}
        >
          {message}
        </div>
      )}
    </form>
  );
}
