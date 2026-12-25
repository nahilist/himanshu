import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ProfileShell } from "@/components/ProfileShell";
import { SITE, absoluteUrl, createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact Himanshu Kumar about AI/ML, frontend development, internships, and project collaboration.",
  path: "/contact",
  openGraphTitle: `Contact ${SITE.personName} | ${SITE.name}`,
  openGraphDescription: `Email ${SITE.personName} or connect through his verified portfolio profiles.`,
});

export default function ContactPage() {
  const pageUrl = absoluteUrl("/contact");

  return (
    <ProfileShell>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: absoluteUrl("/"),
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Contact",
                item: pageUrl,
              },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "@id": `${pageUrl}#contact`,
            url: pageUrl,
            name: `Contact ${SITE.personName}`,
            isPartOf: { "@id": `${absoluteUrl("/")}#website` },
            about: { "@id": `${absoluteUrl("/")}#person` },
          },
        ]}
      />
      <main
        id="main-content"
        className="mx-auto flex min-h-[70vh] max-w-6xl items-center px-5 py-16 sm:px-8"
      >
        <div className="w-full rounded-[2rem] border border-neutral-200 bg-white p-8 shadow-sm sm:p-14">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-600">
            Contact · Available for opportunities
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-black tracking-[-0.055em] sm:text-7xl">
            Start a conversation with Himanshu.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-neutral-700">
            For AI/ML work, frontend projects, internships, or collaboration, email{" "}
            {SITE.personName} directly. You can also review his{" "}
            <Link className="font-semibold underline underline-offset-4" href="/projects">
              selected projects
            </Link>{" "}
            and{" "}
            <Link className="font-semibold underline underline-offset-4" href="/about">
              technical background
            </Link>{" "}
            first.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              className="rounded-full bg-neutral-950 px-6 py-3 font-bold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
              href={`mailto:${SITE.email}`}
            >
              Email {SITE.email}
            </a>
            <a
              className="rounded-full border border-neutral-300 px-6 py-3 font-bold text-neutral-900 transition-colors hover:border-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
              href={SITE.github}
              rel="noopener noreferrer"
              target="_blank"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a
              className="rounded-full border border-neutral-300 px-6 py-3 font-bold text-neutral-900 transition-colors hover:border-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
              href={SITE.linkedin}
              rel="noopener noreferrer"
              target="_blank"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a
              className="rounded-full border border-neutral-300 px-6 py-3 font-bold text-neutral-900 transition-colors hover:border-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
              href={SITE.medium}
              rel="noopener noreferrer"
              target="_blank"
            >
              Medium <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </main>
    </ProfileShell>
  );
}
