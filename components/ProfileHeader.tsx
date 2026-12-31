import Link from "next/link";
import { SITE } from "@/lib/site";

const links = [
  ["Home", "/"],
  ["Projects", "/#work"],
  ["About", "/about"],
  ["Contact", "/#contact"],
] as const;

export function ProfileHeader() {
  return (
    <header className="border-b border-neutral-200 bg-[#f7f7f5]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3.5 sm:px-8 sm:py-5">
        <Link
          href="/"
          className="shrink-0 rounded-sm text-lg font-black tracking-[-0.05em] text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950 sm:text-xl"
          aria-label={`${SITE.personName} (${SITE.name}) home`}
        >
          Himanshu
        </Link>
        <nav aria-label="Primary navigation">
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-neutral-800 sm:gap-7 sm:text-sm">
            {links.map(([label, href]) => (
              <li key={href}>
                <Link
                  className="inline-flex rounded-sm py-1.5 underline-offset-4 hover:text-black hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
                  href={href}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
