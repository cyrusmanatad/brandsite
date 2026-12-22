import { tagline } from "@/lib/content";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3.5 font-sans phone:gap-2.5">
      <span
        aria-hidden="true"
        className={`relative inline-flex shrink-0 items-center justify-center leading-none ${inverse ? "size-12 rounded-[14px] bg-white pr-1.5 text-[1.45rem] font-extrabold tracking-[-0.08em] text-navy" : "size-10 rounded-xl bg-navy text-lg font-bold tracking-tight text-white"}`}
      >
        cm
        {inverse ? (
          <span className="absolute right-2 bottom-[13px] size-1.5 rounded-[1px] bg-marigold" />
        ) : (
          <span className="text-[#D99B26]">.</span>
        )}
      </span>
      <span className="grid leading-[1.2]">
        <span
          className={`font-semibold ${inverse ? "text-[1.0625rem] text-white" : "text-base leading-tight tracking-tight text-[#162642]"}`}
        >
          Cyrus Manatad
        </span>
        <span
          className={`max-[420px]:hidden ${inverse ? "text-[0.875rem] text-[#bfb8ad]" : "text-xs text-[#5C5852]"}`}
        >
          {tagline}
        </span>
      </span>
    </span>
  );
}
