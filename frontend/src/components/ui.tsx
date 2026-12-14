import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/* Shared Concept C primitives. Class strings are complete and static for Tailwind. */

export const container = "mx-auto w-[min(100%_-_2*var(--gutter),1200px)]";

const buttonBase =
  "inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-control border-2 px-[26px] text-center text-[1.0625rem] font-semibold leading-[1.2] no-underline transition-colors duration-200 disabled:cursor-progress disabled:opacity-70";

export const buttonStyles = {
  primary: `${buttonBase} border-transparent bg-navy text-white hover:bg-navy-hover`,
  outline: `${buttonBase} border-navy bg-transparent text-navy hover:bg-navy hover:text-white`,
  outlineOnDark: `${buttonBase} border-white bg-transparent text-white hover:bg-white hover:text-navy`,
  small:
    "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-control border-2 border-transparent bg-navy px-5 text-[1rem] font-semibold leading-[1.2] text-white transition-colors duration-200 hover:bg-navy-hover",
};

export const textLink =
  "font-semibold text-navy underline decoration-marigold decoration-2 underline-offset-4 hover:decoration-navy";

/* A quiet text action with the marigold underline, sized as a touch target. */
export const quietAction =
  "inline-flex min-h-11 items-center font-semibold text-navy underline decoration-marigold decoration-2 underline-offset-[6px] hover:decoration-navy";

export function Container({
  className = "",
  children,
  ...props
}: ComponentProps<"div">) {
  return (
    <div className={`${container} ${className}`} {...props}>
      {children}
    </div>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & {
  variant?: keyof typeof buttonStyles;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`${buttonStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}

/* Two-column section heading used across the site. */
export function SectionHead({
  id,
  title,
  children,
  className = "",
}: {
  id: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mb-[clamp(24px,5vw,64px)] grid grid-cols-2 items-end gap-x-16 gap-y-3 tablet:grid-cols-1 ${className}`}
    >
      <h2 id={id}>{title}</h2>
      {children && <div className="max-w-[36em] text-bark">{children}</div>}
    </div>
  );
}

export function ExternalLabel() {
  return <span className="sr-only"> (opens in a new tab)</span>;
}
