import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ProfileShell } from "@/components/ProfileShell";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { projects } from "@/lib/projects";
import { SITE, absoluteUrl, createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description:
    "Selected AI/ML, frontend, and full-stack projects by Himanshu Kumar, including technical case studies, tech stacks, screenshots, and live demos.",
  path: "/projects",
  openGraphTitle: `Projects by ${SITE.personName} | ${SITE.name}`,
  openGraphDescription:
    "Explore AI/ML, Generative AI, frontend, and full-stack projects and case studies by Himanshu Kumar.",
});

export default function ProjectsPage() {
  const pageUrl = absoluteUrl("/projects");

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
                name: "Projects",
                item: pageUrl,
              },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${pageUrl}#collection`,
            url: pageUrl,
            name: `Projects by ${SITE.personName}`,
            description:
              "Selected AI/ML, frontend, and full-stack projects built by Himanshu Kumar.",
            isPartOf: { "@id": `${absoluteUrl("/")}#website` },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: projects.map((project, index) => ({
                "@type": "ListItem",
                position: index + 1,
                item: {
                  "@type": "CreativeWork",
                  name: project.title,
                  url: project.hasCaseStudy
                    ? absoluteUrl(`/projects/${project.id}`)
                    : project.verifiedLiveUrl,
                },
              })),
            },
          },
        ]}
      />
      <main id="main-content" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <header className="max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-600">
            Selected work · AI/ML · Frontend
          </p>
          <h1 className="mt-5 text-5xl font-black uppercase tracking-[-0.055em] sm:text-7xl">
            Project archive
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-neutral-700">
            Selected AI/ML, frontend, and full-stack projects by {SITE.personName}. Open
            any case study to review the problem solved, implemented features, and
            technology stack, or visit available live demos directly.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-neutral-800">
            <Link className="underline underline-offset-4 hover:text-black" href="/about">
              About &amp; technical skills →
            </Link>
            <Link className="underline underline-offset-4 hover:text-black" href="/#contact">
              Contact Himanshu →
            </Link>
          </div>
        </header>

        <section aria-label="Portfolio projects" className="mt-14 grid gap-7 md:grid-cols-2">
          {projects.map((project, index) => {
            const detailHref = project.hasCaseStudy ? `/projects/${project.id}` : null;
            const liveHref = project.verifiedLiveUrl;
            const media = (
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
                <ResponsivePicture
                  basePath={project.image.basePath}
                  widths={[400, 640, 800]}
                  fallbackWidth={800}
                  sizes="(min-width: 1152px) 530px, (min-width: 768px) 45vw, calc(100vw - 40px)"
                  width={800}
                  height={Math.round((project.image.height / project.image.width) * 800)}
                  alt={project.image.alt}
                  loading={index < 2 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : undefined}
                  pictureClassName="block h-full w-full"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            );

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-[2rem] border border-neutral-200 bg-white shadow-sm"
              >
                {liveHref || !detailHref ? (
                  <a
                    href={liveHref ?? project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
                  >
                    {media}
                  </a>
                ) : (
                  <Link
                    href={detailHref}
                    className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
                  >
                    {media}
                  </Link>
                )}

                <div className="flex flex-1 flex-col p-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-600">
                    {project.category}
                    {project.hasCaseStudy ? ` · ${project.badge}` : " · Live Web Showcase"}
                  </p>

                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-neutral-950">
                    {liveHref || !detailHref ? (
                      <a
                        href={liveHref ?? project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                      >
                        {project.title}
                      </a>
                    ) : (
                      <Link
                        href={detailHref}
                        className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                      >
                        {project.title}
                      </Link>
                    )}
                  </h2>

                  {project.hasCaseStudy ? (
                    <p className="mt-4 line-clamp-3 leading-relaxed text-neutral-700">
                      {project.whatIBuilt}
                    </p>
                  ) : (
                    <p className="mt-4 leading-relaxed text-neutral-700">
                      Live web deployment for {project.title}. Detailed project notes are
                      pending verification.
                    </p>
                  )}

                  <div className="mt-auto flex flex-wrap items-center gap-4 pt-6 text-sm font-bold">
                    {detailHref && (
                      <Link
                        href={detailHref}
                        className="underline decoration-neutral-400 underline-offset-4 hover:text-black hover:decoration-black"
                      >
                        Read case study →
                      </Link>
                    )}
                    {project.verifiedLiveUrl && (
                      <a
                        href={project.verifiedLiveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live demo for ${project.title}`}
                        className="text-neutral-700 underline decoration-neutral-300 underline-offset-4 hover:text-black hover:decoration-black"
                      >
                        Live demo <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {project.verifiedRepoUrl && (
                      <a
                        href={project.verifiedRepoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub repository for ${project.title}`}
                        className="text-neutral-700 underline decoration-neutral-300 underline-offset-4 hover:text-black hover:decoration-black"
                      >
                        GitHub <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </main>
    </ProfileShell>
  );
}
