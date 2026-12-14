import { tagline } from "@/lib/content";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3.5 font-sans phone:gap-2.5">
      <span
        aria-hidden="true"
        className={`relative inline-grid size-12 shrink-0 place-items-center rounded-[14px] pr-1.5 text-[1.45rem] leading-none font-extrabold tracking-[-0.08em] ${inverse ? "bg-white text-navy" : "bg-navy text-white"}`}
      >
        cm
        <span className="absolute right-2 bottom-[13px] size-1.5 rounded-[1px] bg-marigold" />
      </span>
      <span className="grid leading-[1.2]">
        <span
          className={`text-[1.0625rem] font-semibold ${inverse ? "text-white" : "text-ink"}`}
        >
          Cyrus Manatad
        </span>
        <span
          className={`text-[0.875rem] max-[420px]:hidden ${inverse ? "text-[#bfb8ad]" : "text-bark"}`}
        >
          {tagline}
        </span>
      </span>
    </span>
  );
}
