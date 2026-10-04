"use client";

import Link from "next/link";
import { Brand } from "@/components/brand";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Selected work" },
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

  const headerClass = [
    "z-20 border-b border-line bg-white",
    floating ? "fixed inset-x-0 top-0" : "relative",
    floating && !visible && "invisible pointer-events-none -translate-y-full",
    floating &&
      visible &&
      "visible pointer-events-auto translate-y-0 shadow-[0_4px_20px_#10203a0a] transition-transform duration-180 ease-[ease]",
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
        <div className="mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)] flex min-h-[104px] items-center justify-between gap-8 tablet:min-h-[84px] phone:gap-3">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center"
            aria-label="Cyrus Manatad home"
            onClick={() => setOpen(false)}
          >
            <Brand />
          </Link>
          <nav
            className="flex items-center gap-8 text-[0.9375rem] compact:gap-[1.2rem] tablet:hidden"
            aria-label="Main navigation"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-accent aria-[current=page]:text-accent"
                aria-current={
                  pathname.startsWith(link.href) ? "page" : undefined
                }
              >
                {link.label}
              </Link>
            ))}
            <Link
              className="inline-flex cursor-pointer items-center justify-center rounded-[5px] border px-[1.15rem] py-[0.65rem] text-center text-[0.9375rem] font-semibold transition-colors duration-200 disabled:cursor-wait disabled:opacity-65 border-accent bg-accent text-white hover:border-[#1035b6] hover:bg-[#1035b6]"
              href="/contact"
            >
              Let’s talk
            </Link>
          </nav>
          <button
            className="hidden cursor-pointer items-center gap-3 rounded border border-line bg-transparent px-[0.8rem] py-2 text-[0.875rem] tablet:flex [&>span]:text-[1.3rem] [&>span]:leading-none"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
            <span aria-hidden="true">{open ? "×" : "+"}</span>
          </button>
        </div>
        {open && (
          <nav
            id="mobile-nav"
            className="absolute top-full w-full border-b border-line bg-white px-5 pt-4 pb-8 shadow-[0_15px_20px_#10203a0a] [&>a]:block [&>a]:border-b [&>a]:border-line [&>a]:py-4 [&>a]:text-[1.3rem]"
            aria-label="Mobile navigation"
            onKeyDown={(event) => {
              if (event.key === "Escape") setOpen(false);
            }}
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)}>
              Let’s talk
            </Link>
          </nav>
        )}
      </header>
    </div>
  );
}
