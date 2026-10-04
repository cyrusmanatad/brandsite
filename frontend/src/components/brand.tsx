export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="inline-flex items-center gap-4 font-sans phone:gap-3">
      <span
        aria-hidden="true"
        className={`flex size-15 shrink-0 items-center justify-center rounded-[16px] phone:size-12 phone:rounded-[13px] ${inverse ? "bg-white text-[#0f172a]" : "bg-[#0f172a] text-white"}`}
      >
        <span className="pr-[0.06em] text-[1.875rem] font-extrabold leading-none tracking-[-0.075em] phone:text-[1.5rem]">
          cm<span className="text-[#3b82f6]">.</span>
        </span>
      </span>
      <span className="flex flex-col gap-1 whitespace-nowrap">
        <span
          className={`text-[1.125rem] font-semibold leading-[1.25] tracking-[-0.025em] phone:text-[0.9375rem] ${inverse ? "text-white" : "text-[#0f172a]"}`}
        >
          Cyrus Manatad
        </span>
        <span
          className={`text-[0.8125rem] font-normal leading-[1.4] tracking-normal phone:text-[0.6875rem] ${inverse ? "text-[#bac7de]" : "text-muted"}`}
        >
          Your Business, Online.
        </span>
      </span>
    </span>
  );
}
