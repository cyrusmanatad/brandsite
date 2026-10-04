import Link from "next/link";
export default function NotFound() {
  return (
    <section className="mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)] pt-20 pb-16 tablet:pt-12 tablet:pb-10 [&>h1]:mb-[1.6rem] [&>h1]:max-w-[1050px] [&>h1]:text-[clamp(3rem,5.5vw,5.5rem)] tablet:[&>h1]:text-[clamp(2.8rem,8vw,4.5rem)]">
      <p className="mb-[1.3rem] text-[0.875rem] font-semibold tracking-[0.06em] text-accent">
        Page not found
      </p>
      <h1>
        Let’s get you
        <br />
        back on track.
      </h1>
      <p>The page you’re looking for isn’t here.</p>
      <Link
        href="/"
        className="inline-flex cursor-pointer items-center justify-center rounded-[5px] border px-6 py-[0.95rem] text-center text-[0.9375rem] font-semibold transition-colors duration-200 disabled:cursor-wait disabled:opacity-65 border-accent bg-accent text-white hover:border-[#1035b6] hover:bg-[#1035b6]"
      >
        Back to home
      </Link>
    </section>
  );
}
