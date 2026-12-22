"use client";

import Link from "next/link";
import { Brand } from "@/components/brand";
import { buttonStyles, container } from "@/components/ui";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "Selected work" },
  { href: "/#process", label: "Process" },
  { href: "/#tools", label: "Tools" },
];

export function Header() {
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(width > 800px)");
    const close = () => setOpen(false);
    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  const contactHref = pathname === "/" ? "#contact" : "/contact";

  return (
    <header
      className="sticky top-0 z-20 border-b border-ink/10 bg-oat/90 backdrop-blur-md"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          setOpen(false);
      }}
    >
      <div
        className={`${container} flex min-h-20 items-center justify-between gap-6 phone:min-h-[72px] phone:gap-3`}
      >
        <Link
          href="/"
          className="inline-flex min-h-11 shrink-0 items-center"
          aria-label="Cyrus Manatad home"
          onClick={() => setOpen(false)}
        >
          <Brand />
        </Link>
        <nav
          className="flex items-center gap-8 text-sm font-medium text-[#5C5852] compact:gap-5 tablet:hidden"
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center border-b-2 border-transparent transition-colors hover:text-[#162642]"
            >
              {link.label}
            </Link>
          ))}
          <Link className={buttonStyles.small} href={contactHref}>
            Let’s talk
          </Link>
        </nav>
        <button
          ref={toggle}
          className="hidden min-h-12 shrink-0 cursor-pointer items-center gap-3 rounded-control border-[1.5px] border-line bg-transparent px-4 text-sm font-semibold text-[#162642] tablet:inline-flex phone:gap-2.5 phone:px-3"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
          <span
            aria-hidden="true"
            className={`relative h-0.5 w-[18px] transition-colors before:absolute before:-top-1.5 before:left-0 before:h-0.5 before:w-[18px] before:bg-current before:transition-transform after:absolute after:top-1.5 after:left-0 after:h-0.5 after:w-[18px] after:bg-current after:transition-transform ${open ? "bg-transparent before:translate-y-1.5 before:rotate-45 after:-translate-y-1.5 after:-rotate-45" : "bg-current"}`}
          />
        </button>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          className="absolute top-full grid max-h-[calc(100dvh-86px)] overflow-y-auto w-full gap-1 border-b border-line bg-oat px-[var(--gutter)] pt-2 pb-7 text-sm font-medium"
          aria-label="Mobile navigation"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex min-h-[52px] items-center border-b border-line hover:text-[#162642]"

              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={contactHref}
            className={`${buttonStyles.small} mt-[18px]`}
            onClick={() => setOpen(false)}
          >
            Let’s talk
          </Link>
        </nav>
      )}
    </header>
  );
}
