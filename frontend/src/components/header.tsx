"use client";

import Link from "next/link";
import { Brand } from "@/components/brand";
import { buttonStyles, container } from "@/components/ui";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [floating, setFloating] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const measure = () =>
      setHeaderHeight(header.getBoundingClientRect().height);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    let previousY = Math.max(0, window.scrollY);
    let frame = 0;

    const update = () => {
      frame = 0;
      const maxY = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const currentY = Math.min(maxY, Math.max(0, window.scrollY));

      if (currentY <= 8) {
        setFloating(false);
        setVisible(true);
      } else if (open || headerRef.current?.querySelector(":focus-visible")) {
        setFloating(true);
        setVisible(true);
      } else if (Math.abs(currentY - previousY) >= 6) {
        const scrollingUp = currentY < previousY;
        setFloating(scrollingUp || currentY > headerHeight);
        setVisible(scrollingUp || currentY <= headerHeight);
      } else {
        return;
      }

      previousY = currentY;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    if (previousY <= 8) {
      setFloating(false);
      setVisible(true);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname, open, headerHeight]);

  // On the homepage the inquiry form is on the page itself.
  const contactHref = pathname === "/" ? "#contact" : "/contact";

  const headerClass = [
    "z-20 border-b bg-oat/[0.97]",
    floating ? "border-line" : "border-transparent",
    floating ? "fixed inset-x-0 top-0" : "relative",
    floating && !visible && "invisible pointer-events-none -translate-y-full",
    floating &&
      visible &&
      "visible pointer-events-auto translate-y-0 transition-transform duration-280 ease-[ease]",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className=""
      style={headerHeight ? { height: headerHeight } : undefined}
    >
      <header
        ref={headerRef}
        className={headerClass}
        inert={floating && !visible}
      >
        <div
          className={`${container} flex min-h-[84px] items-center justify-between gap-6 phone:min-h-[72px] phone:gap-3`}
        >
          <Link
            href="/"
            className="inline-flex shrink-0 items-center"
            aria-label="Cyrus Manatad home"
            onClick={() => setOpen(false)}
          >
            <Brand />
          </Link>
          <nav
            className="flex items-center gap-[30px] compact:gap-5 tablet:hidden"
            aria-label="Main navigation"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b-2 border-transparent px-0.5 py-2.5 font-medium hover:border-marigold aria-[current=page]:border-navy"
                aria-current={
                  pathname.startsWith(link.href) ? "page" : undefined
                }
              >
                {link.label}
              </Link>
            ))}
            <Link className={buttonStyles.small} href={contactHref}>
              Let’s talk
            </Link>
          </nav>
          <button
            className="hidden min-h-12 shrink-0 cursor-pointer items-center gap-3 rounded-control border-[1.5px] border-line bg-transparent px-4 font-semibold tablet:inline-flex phone:gap-2.5 phone:px-3"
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
            className="absolute top-full grid w-full gap-1 border-b border-line bg-oat px-[var(--gutter)] pt-2 pb-7"
            aria-label="Mobile navigation"
            onKeyDown={(event) => {
              if (event.key === "Escape") setOpen(false);
            }}
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex min-h-[52px] items-center border-b border-line font-display text-[1.5rem]"
                aria-current={
                  pathname.startsWith(link.href) ? "page" : undefined
                }
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={contactHref}
              className={`${buttonStyles.primary} mt-[18px]`}
              onClick={() => setOpen(false)}
            >
              Let’s talk
            </Link>
          </nav>
        )}
      </header>
    </div>
  );
}
