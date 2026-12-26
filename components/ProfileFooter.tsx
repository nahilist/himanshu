import Link from "next/link";
import { SITE } from "@/lib/site";

export function ProfileFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-[#f7f7f5]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-neutral-700 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {SITE.personName} · {SITE.name}
        </p>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-5 font-medium">
          <Link className="underline-offset-4 hover:text-black hover:underline" href="/">
            Home
          </Link>
          <Link className="underline-offset-4 hover:text-black hover:underline" href="/projects">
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
