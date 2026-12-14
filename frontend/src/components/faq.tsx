import { faqs } from "@/lib/content";

/* Native details/summary: works without JavaScript and is keyboard friendly. */
export function Faq() {
  return (
    <div>
      {faqs.map((faq) => (
        <details
          key={faq.question}
          className="group border-t border-sage-line last:border-b"
        >
          <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-6 py-5 max-sm:min-h-16 max-sm:py-4 font-display text-[1.3rem] leading-[1.3] phone:text-[1.18rem] [&::-webkit-details-marker]:hidden">
            <span className="group-hover:underline group-hover:decoration-navy group-hover:decoration-[1.5px] group-hover:underline-offset-[5px]">
              {faq.question}
            </span>
            <span
              aria-hidden="true"
              className="relative size-9 flex-none rounded-full bg-paper group-open:bg-navy before:absolute before:top-[17px] before:left-[11px] before:h-0.5 before:w-3.5 before:bg-navy group-open:before:bg-white after:absolute after:top-[17px] after:left-[11px] after:h-0.5 after:w-3.5 after:rotate-90 after:bg-navy after:transition-transform group-open:after:rotate-0 group-open:after:bg-white"
            />
          </summary>
          <p className="max-w-[40em] pr-[60px] pb-[26px] phone:pr-0">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
