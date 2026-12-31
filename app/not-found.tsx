import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="navsoul-page flex min-h-svh w-full p-3 font-sans text-neutral-950 sm:p-5 md:p-6">
      <main
        id="main-content"
        className="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-[1.75rem] bg-white px-6 py-16 text-center shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)] md:rounded-[2.25rem]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none select-none text-[clamp(6.5rem,24vw,15rem)] font-bold leading-none tracking-[-0.05em] text-black/[0.045]"
        >
          404
        </span>

        <div className="relative z-10 -mt-8 max-w-md sm:-mt-12">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
            Error 404
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
            Page not found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
            The page you are looking for does not exist or may have been moved.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
            >
              <ArrowLeft
                className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              Return home
            </Link>
            <Link
              href="/#work"
              className="group inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 transition-colors hover:border-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
            >
              View work
              <ArrowUpRight
                className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
