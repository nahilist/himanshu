import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { SITE, absoluteUrl, createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "About Himanshu Kumar (Nahilist): AI/ML undergraduate, frontend developer, engineering philosophy, education, and technical capabilities.",
  path: "/about",
  openGraphTitle: `About ${SITE.personName} | ${SITE.name}`,
  openGraphDescription: `Meet ${SITE.personName}, the AI/ML student and frontend developer behind ${SITE.name}.`,
  type: "profile",
});

export default function AboutPage() {
  const pageUrl = absoluteUrl("/about");

  return (
    <div className="min-h-screen bg-[#f5f4f0] font-sans text-[#1c1c1a]">
      <a
        href="#main-content"
        className="sr-only z-[100] rounded bg-neutral-950 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>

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
                name: "About",
                item: pageUrl,
              },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            "@id": `${pageUrl}#profile`,
            url: pageUrl,
            name: `About ${SITE.personName}`,
            mainEntity: { "@id": `${absoluteUrl("/")}#person` },
            isPartOf: { "@id": `${absoluteUrl("/")}#website` },
          },
        ]}
      />

      {/* Header height (4rem / 4.5rem) must stay synced with the hero's calc(100svh - ...) so the page fits one screen. */}
      <header className="mx-auto flex h-16 w-full max-w-6xl items-end px-5 pb-1 sm:h-[4.5rem] sm:px-8">
        <Link
          href="/"
          aria-label="Go back to home"
          className="group inline-flex items-center gap-2 rounded-full border border-neutral-300/90 bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-900 backdrop-blur-sm transition-colors hover:border-neutral-950 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
        >
          <ArrowLeft
            className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          Back
        </Link>
      </header>

      <main id="main-content">
        <section
          aria-labelledby="about-statement"
          className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-5xl flex-col items-center justify-center px-5 py-8 text-center sm:min-h-[calc(100svh-4.5rem)] sm:px-8 sm:py-10"
        >
          <h1
            id="about-statement"
            className="max-w-5xl text-[clamp(2.25rem,5.2vw,4.5rem)] font-normal leading-[1.04] tracking-[-0.03em] text-[#1f1f1d]"
          >
            I <em className="italic">focus</em> on engineering systems{" "}
            <br className="hidden sm:inline" />
            where intelligence meets human <em className="italic">craft</em>
          </h1>

          <p className="mt-8 max-w-[38rem] text-[11px] font-medium uppercase leading-[1.85] tracking-[0.06em] text-[#272724] sm:mt-10 sm:text-xs">
            HIMANSHU KUMAR — KNOWN AS NAHILIST — IS AN AI/ML STUDENT AND FRONTEND
            DEVELOPER BASED IN INDIA. PURSUING A B.TECH IN ARTIFICIAL INTELLIGENCE AND
            MACHINE LEARNING AT SANSKRITI UNIVERSITY, MATHURA, HE WORKS AT THE
            INTERSECTION OF DEEP LEARNING, GENERATIVE AI, AND MODERN INTERFACE
            ENGINEERING — SHAPING COMPLEX IDEAS INTO FAST, RELIABLE, AND HUMAN-CENTERED
            SOFTWARE WITH CARE AND INTENTIONALITY.
          </p>
        </section>
      </main>
    </div>
  );
}
