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
  const nextProject =
    caseStudyProjects[(currentIndex + 1) % caseStudyProjects.length];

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
      sizes="(min-width: 1024px) 540px, calc(100vw - 48px)"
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
    <div className="himu-page flex min-h-svh w-full flex-col p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] font-sans text-neutral-950 sm:p-5 md:p-6">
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

      <div className="flex flex-1 flex-col overflow-hidden rounded-[1.75rem] bg-white px-4 py-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)] sm:px-8 sm:py-7 md:rounded-[2.25rem] md:px-10 md:py-8">
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between">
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

          <main id="main-content" className="my-auto py-6 lg:py-8">
            <article className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-x-12 lg:gap-y-5">
              <h1 className="text-2xl font-semibold tracking-tight text-neutral-950 sm:text-4xl lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:text-[2.35rem] lg:leading-[1.12]">
                {project.title}
              </h1>

              <figure className="overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-black/5 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:self-center">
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

              <div className="space-y-5 lg:col-span-6 lg:col-start-1 lg:row-start-2">
                <section aria-labelledby="implementation-heading">
                  <h2
                    id="implementation-heading"
                    className="text-base font-semibold tracking-tight text-neutral-950"
                  >
                    Implementation
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
                    {project.whatIBuilt}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-neutral-700">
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

                <section aria-labelledby="problem-heading">
                  <h2
                    id="problem-heading"
                    className="text-base font-semibold tracking-tight text-neutral-950"
                  >
                    Problem
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
                    {project.problemStatement}
                  </p>
                </section>

                <section aria-labelledby="stack-heading">
                  <h2
                    id="stack-heading"
                    className="text-base font-semibold tracking-tight text-neutral-950"
                  >
                    Tech Stack
                  </h2>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-full border border-black/10 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-700"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </article>
          </main>

          <nav
            aria-label="Project navigation"
            className="flex justify-center border-t border-black/10 pt-5 sm:pt-6"
          >
            <Link
              href={`/projects/${nextProject.id}`}
              aria-label={`Next project: ${nextProject.title}`}
              className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
            >
              <span>Next</span>
              <ArrowRight
                className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}
