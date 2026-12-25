import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ProfileShell } from "@/components/ProfileShell";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { SITE, absoluteUrl, createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "About Himanshu Kumar (Nahilist): AI/ML education, technical skills across Python, PyTorch, Next.js, and FastAPI, and project background.",
  path: "/about",
  openGraphTitle: `About ${SITE.personName} | ${SITE.name}`,
  openGraphDescription: `Meet ${SITE.personName}, the AI/ML and frontend developer behind ${SITE.name}.`,
  type: "profile",
});

const faqs = [
  {
    question: "Who is Himanshu Kumar?",
    answer:
      "Himanshu Kumar is an AI/ML student and frontend developer in India who publishes his software and AI engineering work under the portfolio name Nahilist.",
  },
  {
    question: "What does Nahilist build?",
    answer:
      "Interactive frontend web applications, Generative AI and RAG tools, computer vision demos, and full-stack interfaces showcased in this portfolio.",
  },
  {
    question: "Which technologies does Himanshu Kumar work with?",
    answer:
      "His portfolio lists Python, TensorFlow, PyTorch, Scikit-learn, LangChain, RAG, React, Next.js, TypeScript, Tailwind CSS, FastAPI, Django, Docker, MongoDB, SQLite, and Supabase.",
  },
  {
    question: "How can I view his projects or get in touch?",
    answerText:
      "Explore project case studies on the Projects page, inspect public repositories on GitHub, or send an inquiry via the Contact page or email.",
  },
] as const;

export default function AboutPage() {
  const { about, skills, experienceEducation } = PORTFOLIO_DATA;
  const pageUrl = absoluteUrl("/about");
  const educationPeriod = experienceEducation.find((item) => item.type === "education")?.period;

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
      <main id="main-content" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <header className="max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-600">
            About · {SITE.name}
          </p>
          <h1 className="mt-5 text-5xl font-black tracking-[-0.055em] sm:text-7xl">
            {SITE.personName} — {SITE.role}
          </h1>
          <p className="mt-8 max-w-3xl text-xl leading-relaxed text-neutral-700">
            {SITE.personName} is the developer behind {SITE.name}. He studies Artificial
            Intelligence and Machine Learning and builds AI-focused tools and responsive web
            experiences with Python, React, Next.js, and related technologies.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-neutral-800">
            <Link className="underline underline-offset-4 hover:text-black" href="/projects">
              Browse project case studies →
            </Link>
            <Link className="underline underline-offset-4 hover:text-black" href="/contact">
              Get in touch →
            </Link>
          </div>
        </header>

        <section
          aria-labelledby="background"
          className="mt-20 grid gap-8 border-t border-neutral-300 pt-10 lg:grid-cols-[1fr_2fr]"
        >
          <h2 id="background" className="text-2xl font-bold text-neutral-950">
            Background
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-neutral-700">
            {about.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              <strong>Education:</strong> {about.degree}, {about.college}
              {educationPeriod ? ` (${educationPeriod})` : ""}.
            </p>
          </div>
        </section>

        <section aria-labelledby="skills" className="mt-20">
          <h2 id="skills" className="text-3xl font-black tracking-tight text-neutral-950">
            Technical skills
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <article
                key={group.title}
                className="rounded-3xl border border-neutral-200 bg-white p-6"
              >
                <h3 className="text-xl font-bold text-neutral-950">{group.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                  {group.description}
                </p>
                <p className="mt-5 font-mono text-xs leading-relaxed text-neutral-600">
                  {group.skills.join(" · ")}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="questions"
          className="mt-20 border-t border-neutral-300 pt-12"
        >
          <h2 id="questions" className="text-3xl font-black tracking-tight text-neutral-950">
            Quick answers
          </h2>
          <dl className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <dt className="text-lg font-bold text-neutral-950">{faqs[0].question}</dt>
              <dd className="mt-2 leading-relaxed text-neutral-700">{faqs[0].answer}</dd>
            </div>
            <div>
              <dt className="text-lg font-bold text-neutral-950">{faqs[1].question}</dt>
              <dd className="mt-2 leading-relaxed text-neutral-700">{faqs[1].answer}</dd>
            </div>
            <div>
              <dt className="text-lg font-bold text-neutral-950">{faqs[2].question}</dt>
              <dd className="mt-2 leading-relaxed text-neutral-700">{faqs[2].answer}</dd>
            </div>
            <div>
              <dt className="text-lg font-bold text-neutral-950">{faqs[3].question}</dt>
              <dd className="mt-2 leading-relaxed text-neutral-700">
                Browse the{" "}
                <Link className="font-semibold underline underline-offset-4" href="/projects">
                  project case studies
                </Link>
                , inspect his{" "}
                <a
                  className="font-semibold underline underline-offset-4"
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub profile
                </a>
                , or reach out via the{" "}
                <Link className="font-semibold underline underline-offset-4" href="/contact">
                  contact page
                </Link>
                .
              </dd>
            </div>
          </dl>
        </section>
      </main>
    </ProfileShell>
  );
}
