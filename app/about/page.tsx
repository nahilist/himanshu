import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ProfileShell } from "@/components/ProfileShell";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { SITE, absoluteUrl, createPageMetadata } from "@/lib/site";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-editorial-serif",
});

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "About Himanshu Kumar (Nahilist): AI/ML undergraduate, frontend developer, engineering philosophy, education, and technical capabilities.",
  path: "/about",
  openGraphTitle: `About ${SITE.personName} | ${SITE.name}`,
  openGraphDescription: `Meet ${SITE.personName}, the AI/ML student and frontend developer behind ${SITE.name}.`,
  type: "profile",
});

const principles = [
  {
    index: "01",
    title: "Grounded",
    emphasis: "Intelligence",
    description:
      "Approaching machine learning, computer vision, and retrieval-augmented systems with empirical discipline — focusing on accuracy, interpretability, and dependability over novelty.",
  },
  {
    index: "02",
    title: "Restraint",
    emphasis: "In Interface",
    description:
      "Treating the browser as a craft medium. Every layout, typographic hierarchy, and transition is shaped for clarity, responsiveness, accessibility, and calm under real-world use.",
  },
  {
    index: "03",
    title: "End-To-End",
    emphasis: "Ownership",
    description:
      "Bridging data pipelines, Python APIs, and modern React and Next.js interfaces so technical decisions stay cohesive from model inference all the way to the user's screen.",
  },
] as const;

const journeyEntries = [
  {
    period: "2022 — 2026",
    organization: "Sanskriti University, Mathura, India",
    role: "B.Tech in Artificial Intelligence & Machine Learning",
    status: "Final Year",
    summary:
      "Focused academic foundation across Deep Learning, Natural Language Processing, Computer Vision, Data Structures & Algorithms, Operating Systems, and Distributed Computing.",
  },
  {
    period: "2023 — Present",
    organization: "Open Source & Independent Engineering",
    role: "AI/ML & Full-Stack Developer",
    status: "25+ Repositories",
    summary:
      "Designing and shipping Generative AI architectures, RAG pipelines, neural network experiments, and high-craft Next.js web applications while continuously refining systems fundamentals.",
  },
  {
    period: "2024",
    organization: "University AI Hackathon Team",
    role: "Lead Frontend & ML Contributor",
    status: "Finalist Rank",
    summary:
      "Spearheaded interface architecture and integrated FastAPI model-serving inference pipelines into responsive client experiences under 36-hour sprint constraints.",
  },
] as const;

const faqs = [
  {
    question: "Who is Himanshu Kumar?",
    answer:
      "Himanshu Kumar is an Artificial Intelligence & Machine Learning undergraduate and frontend developer in India who publishes his engineering work under the identity Nahilist.",
  },
  {
    question: "What does Nahilist focus on?",
    answer:
      "He works at the intersection of machine learning, Generative AI, retrieval-augmented architectures, and modern frontend engineering — combining analytical rigor with thoughtful interface craft.",
  },
  {
    question: "Which technologies does Himanshu Kumar work with?",
    answer:
      "His core toolkit includes Python, TensorFlow, PyTorch, Scikit-learn, LangChain, RAG, React, Next.js, TypeScript, Tailwind CSS, FastAPI, Django, Docker, MongoDB, SQLite, and Supabase.",
  },
  {
    question: "How can I connect with Himanshu Kumar?",
    answerText:
      "You can reach him directly via email, connect through his GitHub and LinkedIn profiles, or send a note through the Contact page.",
  },
] as const;

export default function AboutPage() {
  const { about, skills } = PORTFOLIO_DATA;
  const pageUrl = absoluteUrl("/about");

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
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": `${pageUrl}#faq`,
            mainEntity: [
              {
                "@type": "Question",
                name: faqs[0].question,
                acceptedAnswer: { "@type": "Answer", text: faqs[0].answer },
              },
              {
                "@type": "Question",
                name: faqs[1].question,
                acceptedAnswer: { "@type": "Answer", text: faqs[1].answer },
              },
              {
                "@type": "Question",
                name: faqs[2].question,
                acceptedAnswer: { "@type": "Answer", text: faqs[2].answer },
              },
              {
                "@type": "Question",
                name: faqs[3].question,
                acceptedAnswer: { "@type": "Answer", text: faqs[3].answerText },
              },
            ],
          },
        ]}
      />

      <main
        id="main-content"
        className={`${instrumentSerif.variable} bg-[#f5f4f0] text-[#1c1c1a]`}
      >
        {/* Editorial Hero Statement */}
        <section
          aria-labelledby="about-statement"
          className="mx-auto flex min-h-[calc(100svh-5.25rem)] max-w-5xl flex-col items-center justify-center px-5 py-20 text-center sm:px-8 sm:py-28"
        >
          <h1
            id="about-statement"
            className="max-w-5xl font-[family-name:var(--font-editorial-serif)] text-[clamp(2.35rem,5.5vw,4.75rem)] font-normal leading-[0.98] tracking-[-0.03em] text-[#1f1f1d]"
          >
            I <em className="italic">focus</em> on engineering systems{" "}
            <br className="hidden sm:inline" />
            where intelligence meets human <em className="italic">craft</em>
          </h1>

          <p className="mt-14 max-w-[38rem] text-[11px] font-medium uppercase leading-[1.9] tracking-[0.06em] text-[#272724] sm:mt-20 sm:text-xs">
            HIMANSHU KUMAR — KNOWN AS NAHILIST — IS AN AI/ML STUDENT AND FRONTEND
            DEVELOPER BASED IN INDIA. PURSUING A B.TECH IN ARTIFICIAL INTELLIGENCE AND
            MACHINE LEARNING AT SANSKRITI UNIVERSITY, MATHURA, HE WORKS AT THE
            INTERSECTION OF DEEP LEARNING, GENERATIVE AI, AND MODERN INTERFACE
            ENGINEERING — SHAPING COMPLEX IDEAS INTO FAST, RELIABLE, AND HUMAN-CENTERED
            SOFTWARE WITH CARE AND INTENTIONALITY.
          </p>
        </section>

        {/* Full Narrative Story */}
        <section
          aria-labelledby="story-heading"
          className="mx-auto max-w-6xl border-t border-neutral-300/80 px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div className="flex flex-col justify-between gap-10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
                  01 · Story &amp; Philosophy
                </p>
                <h2
                  id="story-heading"
                  className="mt-4 font-[family-name:var(--font-editorial-serif)] text-4xl font-normal leading-[1.03] tracking-[-0.025em] text-[#1c1c1a] sm:text-5xl"
                >
                  A mind for logic,
                  <br />
                  an eye for <em className="italic">form</em>
                </h2>
              </div>

              <dl className="divide-y divide-neutral-300/80 border-y border-neutral-300/80 text-xs uppercase tracking-[0.08em]">
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-neutral-500">Name</dt>
                  <dd className="font-medium text-neutral-900">{SITE.personName}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-neutral-500">Identity</dt>
                  <dd className="font-medium text-neutral-900">{SITE.name}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-neutral-500">Focus</dt>
                  <dd className="font-medium text-neutral-900">{SITE.role}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-neutral-500">Education</dt>
                  <dd className="text-right font-medium text-neutral-900">
                    B.Tech AI &amp; ML · 2022 — 2026
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-neutral-500">Institution</dt>
                  <dd className="text-right font-medium text-neutral-900">
                    {about.college}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-6 text-base leading-[1.85] text-neutral-700 sm:text-[17px]">
              <p>
                I am {SITE.personName}, known online as{" "}
                <strong className="font-semibold text-neutral-950">{SITE.name}</strong>{" "}
                — an Artificial Intelligence and Machine Learning undergraduate and
                frontend developer in India. From early on, I have been drawn to two
                questions that rarely receive equal attention: how can software reason
                with genuine intelligence, and how can people experience that capability
                without friction?
              </p>
              <p>
                In practice, intelligence without usability remains locked inside
                notebooks, while visual polish without substance fades quickly. Studying{" "}
                {about.degree} at {about.college} grounded me in mathematics, deep
                learning, computer vision, and natural language processing. Building for
                the modern web taught me the other half of the equation: that typography,
                responsiveness, accessibility, and subtle motion decide whether software
                actually serves the person in front of the screen.
              </p>
              <p>
                Whether I am training neural models in PyTorch and TensorFlow, designing
                retrieval-augmented generation and agentic workflows with LangChain,
                structuring asynchronous APIs in FastAPI and Django, or refining
                interfaces with React, Next.js, and TypeScript, I aim for the same
                standard — strip away unnecessary complexity, respect the fundamentals,
                and write code that feels calm, fast, and intentional.
              </p>
              <p>
                Working across independent research and collaborative engineering sprints
                has shaped how I think about software as a whole. Rather than staying
                confined to a single layer, I enjoy tracing a problem from raw data and
                model inference all the way to its final pixel and interaction in the
                browser.
              </p>
            </div>
          </div>
        </section>

        {/* Craft & Approach */}
        <section
          aria-labelledby="principles-heading"
          className="mx-auto max-w-6xl border-t border-neutral-300/80 px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
              02 · Approach
            </p>
            <h2
              id="principles-heading"
              className="mt-4 font-[family-name:var(--font-editorial-serif)] text-4xl font-normal leading-[1.05] tracking-[-0.025em] text-[#1c1c1a] sm:text-5xl"
            >
              Guided by three quiet <em className="italic">principles</em>
            </h2>
          </div>

          <div className="mt-14 grid divide-y divide-neutral-300/80 border-y border-neutral-300/80 md:grid-cols-3 md:divide-x md:divide-y-0">
            {principles.map((item) => (
              <article
                key={item.index}
                className="py-8 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                  {item.index}
                </p>
                <h3 className="mt-4 font-[family-name:var(--font-editorial-serif)] text-3xl font-normal tracking-[-0.02em] text-[#1c1c1a]">
                  {item.title} <em className="italic">{item.emphasis}</em>
                </h3>
                <p className="mt-4 text-sm leading-[1.8] text-neutral-700 sm:text-[15px]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Education & Journey */}
        <section
          aria-labelledby="background-heading"
          className="mx-auto max-w-6xl border-t border-neutral-300/80 px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
              03 · Education &amp; Journey
            </p>
            <h2
              id="background-heading"
              className="mt-4 font-[family-name:var(--font-editorial-serif)] text-4xl font-normal leading-[1.05] tracking-[-0.025em] text-[#1c1c1a] sm:text-5xl"
            >
              Foundations built through <em className="italic">practice</em>
            </h2>
          </div>

          <div className="mt-14 divide-y divide-neutral-300/80 border-y border-neutral-300/80">
            {journeyEntries.map((entry) => (
              <article
                key={`${entry.period}-${entry.organization}`}
                className="grid gap-4 py-8 sm:py-10 lg:grid-cols-[14rem_1fr_auto] lg:items-baseline lg:gap-10"
              >
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-500">
                  {entry.period}
                </p>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-neutral-950 sm:text-2xl">
                    {entry.organization}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-neutral-600">
                    {entry.role}
                  </p>
                  <p className="mt-4 max-w-2xl text-sm leading-[1.8] text-neutral-700 sm:text-[15px]">
                    {entry.summary}
                  </p>
                </div>
                <span className="inline-flex w-fit rounded-full border border-neutral-300 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-700">
                  {entry.status}
                </span>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Capabilities */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="mx-auto max-w-6xl border-t border-neutral-300/80 px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
              04 · Capabilities &amp; Toolkit
            </p>
            <h2
              id="skills-heading"
              className="mt-4 font-[family-name:var(--font-editorial-serif)] text-4xl font-normal leading-[1.05] tracking-[-0.025em] text-[#1c1c1a] sm:text-5xl"
            >
              The stack behind the <em className="italic">craft</em>
            </h2>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-neutral-300/80 bg-neutral-300/80 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <article
                key={group.title}
                className="flex flex-col justify-between bg-[#f5f4f0] p-7 sm:p-8"
              >
                <div>
                  <h3 className="font-[family-name:var(--font-editorial-serif)] text-3xl font-normal tracking-[-0.015em] text-[#1c1c1a]">
                    {group.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.75] text-neutral-700">
                    {group.description}
                  </p>
                </div>
                <p className="mt-6 font-mono text-[11px] uppercase leading-relaxed tracking-[0.1em] text-neutral-600">
                  {group.skills.join(" · ")}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Quick Answers */}
        <section
          aria-labelledby="questions-heading"
          className="mx-auto max-w-6xl border-t border-neutral-300/80 px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
              05 · In Brief
            </p>
            <h2
              id="questions-heading"
              className="mt-4 font-[family-name:var(--font-editorial-serif)] text-4xl font-normal leading-[1.05] tracking-[-0.025em] text-[#1c1c1a] sm:text-5xl"
            >
              Quick <em className="italic">answers</em>
            </h2>
          </div>

          <dl className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
            <div>
              <dt className="text-base font-semibold tracking-tight text-neutral-950">
                {faqs[0].question}
              </dt>
              <dd className="mt-2.5 text-sm leading-[1.8] text-neutral-700 sm:text-[15px]">
                {faqs[0].answer}
              </dd>
            </div>
            <div>
              <dt className="text-base font-semibold tracking-tight text-neutral-950">
                {faqs[1].question}
              </dt>
              <dd className="mt-2.5 text-sm leading-[1.8] text-neutral-700 sm:text-[15px]">
                {faqs[1].answer}
              </dd>
            </div>
            <div>
              <dt className="text-base font-semibold tracking-tight text-neutral-950">
                {faqs[2].question}
              </dt>
              <dd className="mt-2.5 text-sm leading-[1.8] text-neutral-700 sm:text-[15px]">
                {faqs[2].answer}
              </dd>
            </div>
            <div>
              <dt className="text-base font-semibold tracking-tight text-neutral-950">
                {faqs[3].question}
              </dt>
              <dd className="mt-2.5 text-sm leading-[1.8] text-neutral-700 sm:text-[15px]">
                Reach out directly via{" "}
                <a
                  className="font-semibold text-neutral-950 underline decoration-neutral-400 underline-offset-4 hover:decoration-neutral-950"
                  href={`mailto:${SITE.email}`}
                >
                  email
                </a>
                , connect on{" "}
                <a
                  className="font-semibold text-neutral-950 underline decoration-neutral-400 underline-offset-4 hover:decoration-neutral-950"
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>{" "}
                and{" "}
                <a
                  className="font-semibold text-neutral-950 underline decoration-neutral-400 underline-offset-4 hover:decoration-neutral-950"
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                , or send a message from the{" "}
                <Link
                  className="font-semibold text-neutral-950 underline decoration-neutral-400 underline-offset-4 hover:decoration-neutral-950"
                  href="/contact"
                >
                  contact page
                </Link>
                .
              </dd>
            </div>
          </dl>
        </section>

        {/* Closing Editorial Invitation */}
        <section
          aria-labelledby="about-closing"
          className="mx-auto max-w-5xl border-t border-neutral-300/80 px-5 py-24 text-center sm:px-8 sm:py-32"
        >
          <h2
            id="about-closing"
            className="font-[family-name:var(--font-editorial-serif)] text-[clamp(2.25rem,5vw,4.25rem)] font-normal leading-[1.02] tracking-[-0.025em] text-[#1c1c1a]"
          >
            Always open to thoughtful <em className="italic">conversations</em>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-[11px] font-medium uppercase leading-[1.85] tracking-[0.08em] text-neutral-600 sm:text-xs">
            AVAILABLE FOR AI/ML ROLES, FRONTEND ENGINEERING, INTERNSHIPS, AND
            TECHNICAL COLLABORATION.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-neutral-950 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
            >
              Get in touch
            </Link>
            <a
              href={`mailto:${SITE.email}`}
              className="rounded-full border border-neutral-300 bg-white/80 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-900 transition-colors hover:border-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
            >
              Email
            </a>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-neutral-300 bg-white/80 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-900 transition-colors hover:border-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
            >
              GitHub ↗
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-neutral-300 bg-white/80 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-900 transition-colors hover:border-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
            >
              LinkedIn ↗
            </a>
          </div>
        </section>
      </main>
    </ProfileShell>
  );
}
