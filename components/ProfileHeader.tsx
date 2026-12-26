import Link from "next/link";
import { SITE } from "@/lib/site";

const links = [
  ["Home", "/"],
  ["Projects", "/projects"],
  ["About", "/about"],
  ["Contact", "/#contact"],
] as const;

export function ProfileHeader() {
  return (
    <header className="border-b border-neutral-200 bg-[#f7f7f5]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link
          href="/"
          className="rounded-sm text-xl font-black tracking-[-0.05em] text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
          aria-label={`${SITE.personName} (${SITE.name}) home`}
        >
          Himanshu
        </Link>
        <nav aria-label="Primary navigation">
          <ul className="flex items-center gap-4 text-sm font-semibold text-neutral-800 sm:gap-7">
            {links.map(([label, href]) => (
              <li key={href}>
                <Link
                  className="rounded-sm py-1 underline-offset-4 hover:text-black hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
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
