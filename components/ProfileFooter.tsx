import Link from "next/link";
import { SITE } from "@/lib/site";

export function ProfileFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-[#f7f7f5]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-sm text-neutral-700 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-8">
        <p>
          © {new Date().getFullYear()} {SITE.personName} · {SITE.name}
        </p>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 font-medium">
          <Link className="underline-offset-4 hover:text-black hover:underline" href="/">
            Home
          </Link>
          <Link className="underline-offset-4 hover:text-black hover:underline" href="/#work">
            Projects
          </Link>
          <Link className="underline-offset-4 hover:text-black hover:underline" href="/about">
            About
          </Link>
          <Link className="underline-offset-4 hover:text-black hover:underline" href="/#contact">
            Contact
          </Link>
          <a
            className="underline-offset-4 hover:text-black hover:underline"
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className="underline-offset-4 hover:text-black hover:underline"
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
