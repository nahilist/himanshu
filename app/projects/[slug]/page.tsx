import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { caseStudyProjects, getCaseStudyProject } from "@/lib/projects";
import { SITE, absoluteUrl, createPageMetadata } from "@/lib/site";

// Unknown slugs 404 because only caseStudyProjects (hasCaseStudy: true) are pre-rendered via generateStaticParams.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudyProjects.map((project) => ({ slug: project.id }));
}

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudyProject(slug);
  if (!project) return {};

  const fullDescription = `${project.title} (${project.category}): ${project.whatIBuilt}`;
  const description =
    fullDescription.length > 158
      ? `${fullDescription.slice(0, 155).replace(/\s+\S*$/, "")}…`
      : fullDescription;

  return createPageMetadata({
    title: project.title,
    description,
    path: `/projects/${project.id}`,
    openGraphTitle: `${project.title} — ${SITE.personName}`,
    openGraphDescription: description,
    type: "article",
    image: {
      url: project.image.src,
      width: project.image.width,
      height: project.image.height,
      alt: project.image.alt,
    },
  });
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getCaseStudyProject(slug);
  if (!project) notFound();

  const currentIndex = caseStudyProjects.findIndex((item) => item.id === project.id);
  const previousProject =
    currentIndex > 0 ? caseStudyProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < caseStudyProjects.length - 1
      ? caseStudyProjects[currentIndex + 1]
      : null;

  const pageUrl = absoluteUrl(`/projects/${project.id}`);

  const projectEntity: Record<string, unknown> = project.verifiedRepoUrl
    ? {
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        "@id": `${pageUrl}#project`,
        name: project.title,
        description: project.whatIBuilt,
        url: pageUrl,
        image: absoluteUrl(project.image.src),
        author: { "@id": `${absoluteUrl("/")}#person` },
        programmingLanguage: project.technologies,
        codeRepository: project.verifiedRepoUrl,
        keywords: project.technologies.join(", "),
        ...(project.verifiedLiveUrl ? { sameAs: project.verifiedLiveUrl } : {}),
      }
    : {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        "@id": `${pageUrl}#project`,
        name: project.title,
        description: project.whatIBuilt,
        url: pageUrl,
        image: absoluteUrl(project.image.src),
        author: { "@id": `${absoluteUrl("/")}#person` },
        keywords: project.technologies.join(", "),
        ...(project.verifiedLiveUrl ? { sameAs: project.verifiedLiveUrl } : {}),
      };

  const previewImage = (
    <ResponsivePicture
      basePath={project.image.basePath}
      widths={[400, 640, 800, 1200]}
      fallbackWidth={1200}
      sizes="(min-width: 768px) 672px, calc(100vw - 48px)"
      width={project.image.width}
      height={project.image.height}
      alt={project.image.alt}
      loading="eager"
      fetchPriority="high"
      pictureClassName="block w-full"
      className={
        project.verifiedLiveUrl
          ? "h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          : "h-auto w-full object-cover"
      }
    />
  );

  return (
    <div className="himu-page min-h-svh w-full p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] font-sans text-neutral-950 sm:p-5 md:p-6">
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-full bg-neutral-950 px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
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
                name: "Projects",
                item: absoluteUrl("/#work"),
              },
              {
                "@type": "ListItem",
                position: 3,
                name: project.title,
                item: pageUrl,
              },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${pageUrl}#webpage`,
            url: pageUrl,
            name: `${project.title} | ${SITE.personName}`,
            description: project.whatIBuilt,
            isPartOf: { "@id": `${absoluteUrl("/")}#website` },
            mainEntity: { "@id": `${pageUrl}#project` },
          },
          projectEntity,
        ]}
      />

      <div className="overflow-hidden rounded-[1.75rem] bg-white px-4 py-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)] sm:px-8 sm:py-8 md:rounded-[2.25rem] md:px-10 md:py-10">
        <div className="mx-auto max-w-5xl">
          <header className="flex items-center justify-between gap-4">
            <Link
              href="/#work"
              aria-label="Back to selected work"
              className="group inline-flex min-h-[40px] items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-900 transition-colors hover:border-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
            >
              <ArrowLeft
                className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              Back
            </Link>

            <span className="text-xs font-medium text-neutral-500">
              {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(caseStudyProjects.length).padStart(2, "0")}
            </span>
          </header>

          <main id="main-content">
            <article>
              <div className="mt-7 sm:mt-10">
                <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
                  {project.title}
                </h1>

                {project.verifiedRepoUrl && (
                  <div className="mt-5 sm:mt-6">
                    <a
                      href={project.verifiedRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 transition-colors hover:border-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950 sm:w-auto"
                    >
                      GitHub
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </div>
                )}

                {project.liveNote && (
                  <p className="mt-3 text-xs leading-relaxed text-neutral-500 sm:text-sm">
                    {project.liveNote}
                  </p>
                )}
              </div>

              <figure className="mt-7 max-w-2xl overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-black/5 sm:mt-8">
                {project.verifiedLiveUrl ? (
                  <a
                    href={project.verifiedLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open live demo for ${project.title}`}
                    className="group relative block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
                  >
                    {previewImage}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/10"
                    >
                      <span className="flex size-12 scale-100 items-center justify-center rounded-full bg-white/95 text-neutral-900 opacity-95 shadow-lg transition-all group-focus-visible:scale-100 group-focus-visible:opacity-100 md:size-14 md:scale-50 md:opacity-0 md:group-hover:scale-100 md:group-hover:opacity-100">
                        <ArrowUpRight className="size-5" />
                      </span>
                    </span>
                  </a>
                ) : (
                  previewImage
                )}
              </figure>

            <div className="mt-8 grid gap-8 sm:mt-12 md:grid-cols-[1.6fr_1fr] md:gap-12">
              <section aria-labelledby="implementation-heading">
                <h2
                  id="implementation-heading"
                  className="text-lg font-semibold tracking-tight text-neutral-950 sm:text-xl"
                >
                  Implementation
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base">
                  {project.whatIBuilt}
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-neutral-700 sm:mt-5 sm:space-y-2.5 sm:text-base">
                  {project.keyFeatures.map((feature) => (
                    <li className="flex gap-2.5" key={feature}>
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-neutral-900"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <aside className="space-y-6">
                <section aria-labelledby="problem-heading">
                  <h2
                    id="problem-heading"
                    className="text-lg font-semibold tracking-tight text-neutral-950 sm:text-xl"
                  >
                    Problem
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base">
                    {project.problemStatement}
                  </p>
                </section>

                <section aria-labelledby="stack-heading">
                  <h2
                    id="stack-heading"
                    className="text-lg font-semibold tracking-tight text-neutral-950 sm:text-xl"
                  >
                    Tech Stack
                  </h2>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-full border border-black/10 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-800 sm:text-sm"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                </section>
              </aside>
            </div>
            </article>
          </main>

          <nav
            aria-label="Project navigation"
            className="mt-10 flex flex-col gap-3 border-t border-black/10 pt-6 sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:pt-8"
          >
            {previousProject ? (
              <Link
                href={`/projects/${previousProject.id}`}
                className="group inline-flex min-h-[44px] items-center justify-between gap-3 rounded-full border border-black/10 px-4 py-2.5 text-sm font-medium text-neutral-800 transition-colors hover:border-black hover:text-black sm:max-w-[48%] sm:justify-start"
              >
                <ArrowLeft
                  className="size-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span className="truncate">{previousProject.title}</span>
              </Link>
            ) : (
              <span className="hidden sm:block" />
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.id}`}
                className="group inline-flex min-h-[44px] items-center justify-between gap-3 rounded-full border border-black/10 px-4 py-2.5 text-sm font-medium text-neutral-800 transition-colors hover:border-black hover:text-black sm:max-w-[48%] sm:justify-end"
              >
                <span className="truncate">{nextProject.title}</span>
                <ArrowRight
                  className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            )}
          </nav>
        </div>
      </div>
    </div>
  );
}
