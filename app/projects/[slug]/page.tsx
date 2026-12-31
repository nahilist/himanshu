import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ProfileShell } from "@/components/ProfileShell";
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
      <main id="main-content">
        <article className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-neutral-600">
            <Link className="underline underline-offset-4 hover:text-black" href="/">
              Home
            </Link>{" "}
            <span aria-hidden="true">/</span>{" "}
            <Link
              className="underline underline-offset-4 hover:text-black"
              href="/#work"
            >
              Projects
            </Link>{" "}
            <span aria-hidden="true">/</span>{" "}
            <span aria-current="page" className="font-medium text-neutral-900">
              {project.title}
            </span>
          </nav>

          <header className="mt-10 max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-600">
              {project.category} · {project.badge}
            </p>
            <h1 className="mt-5 text-4xl font-black tracking-[-0.045em] sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-7 text-xl leading-relaxed text-neutral-700">
              {project.whatIBuilt}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.verifiedLiveUrl && (
                <a
                  href={project.verifiedLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-neutral-950 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
                >
                  Open live demo <span aria-hidden="true">↗</span>
                </a>
              )}
              {project.verifiedRepoUrl && (
                <a
                  href={project.verifiedRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-bold text-neutral-900 transition-colors hover:border-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
                >
                  View source repository <span aria-hidden="true">↗</span>
                </a>
              )}
              <Link
                href="/#contact"
                className="rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-bold text-neutral-900 transition-colors hover:border-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
              >
                Discuss this project
              </Link>
            </div>

            {project.liveNote && (
              <p className="mt-4 text-sm text-neutral-600">{project.liveNote}</p>
            )}
          </header>

          <figure className="mt-14 overflow-hidden rounded-[2rem] border border-neutral-200 bg-white p-2 shadow-sm">
            <ResponsivePicture
              basePath={project.image.basePath}
              widths={[400, 640, 800, 1200]}
              fallbackWidth={1200}
              sizes="(min-width: 1152px) 1072px, calc(100vw - 56px)"
              width={project.image.width}
              height={project.image.height}
              alt={project.image.alt}
              loading="eager"
              fetchPriority="high"
              pictureClassName="block w-full"
              className="h-auto w-full rounded-[1.55rem]"
            />
            <figcaption className="px-4 py-3 text-sm text-neutral-600">
              {project.image.caption}
            </figcaption>
          </figure>

          <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_2fr]">
            <aside className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-neutral-950">
                  Technologies used
                </h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-full border border-neutral-300 bg-white px-3.5 py-1.5 text-sm font-medium text-neutral-800"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-neutral-200 bg-white p-6">
                <h2 className="text-lg font-bold text-neutral-950">
                  Project summary
                </h2>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-wider text-neutral-600">
                      Author
                    </dt>
                    <dd className="mt-0.5 font-medium text-neutral-900">
                      <Link className="underline underline-offset-4" href="/about">
                        {SITE.personName} ({SITE.name})
                      </Link>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-wider text-neutral-600">
                      Category
                    </dt>
                    <dd className="mt-0.5 font-medium text-neutral-900">
                      {project.category}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-wider text-neutral-600">
                      Focus area
                    </dt>
                    <dd className="mt-0.5 font-medium text-neutral-900">
                      {project.badge}
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>

            <div className="space-y-12">
              <section aria-labelledby="problem">
                <h2
                  id="problem"
                  className="text-3xl font-black tracking-tight text-neutral-950"
                >
                  Purpose and problem solved
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-neutral-700">
                  {project.problemStatement}
                </p>
              </section>

              <section aria-labelledby="contribution">
                <h2
                  id="contribution"
                  className="text-3xl font-black tracking-tight text-neutral-950"
                >
                  Implementation and contribution
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-neutral-700">
                  {project.whatIBuilt}
                </p>
                <p className="mt-4 text-base leading-relaxed text-neutral-600">
                  Built and documented as part of {SITE.personName}&apos;s {SITE.name}{" "}
                  portfolio using {project.technologies.join(", ")}.
                </p>
              </section>

              <section aria-labelledby="features">
                <h2
                  id="features"
                  className="text-3xl font-black tracking-tight text-neutral-950"
                >
                  Key features
                </h2>
                <ul className="mt-5 space-y-3 text-lg text-neutral-700">
                  {project.keyFeatures.map((feature) => (
                    <li className="flex gap-3" key={feature}>
                      <span aria-hidden="true" className="font-bold text-neutral-900">
                        —
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          <nav
            aria-label="Project navigation"
            className="mt-20 flex flex-col gap-4 border-t border-neutral-300 pt-10 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              {previousProject ? (
                <Link
                  href={`/projects/${previousProject.id}`}
                  className="inline-flex flex-col rounded-2xl border border-neutral-200 bg-white px-5 py-3 text-sm transition-colors hover:border-neutral-900"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-neutral-600">
                    ← Previous project
                  </span>
                  <span className="mt-1 font-bold text-neutral-950">
                    {previousProject.title}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/#work"
                  className="text-sm font-bold underline underline-offset-4 hover:text-black"
                >
                  ← Back to all projects
                </Link>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/#work"
                className="text-sm font-semibold text-neutral-700 underline underline-offset-4 hover:text-black"
              >
                All projects
              </Link>
              {nextProject && (
                <Link
                  href={`/projects/${nextProject.id}`}
                  className="inline-flex flex-col rounded-2xl border border-neutral-200 bg-white px-5 py-3 text-right text-sm transition-colors hover:border-neutral-900"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-neutral-600">
                    Next project →
                  </span>
                  <span className="mt-1 font-bold text-neutral-950">
                    {nextProject.title}
                  </span>
                </Link>
              )}
            </div>
          </nav>
        </article>
      </main>
    </ProfileShell>
  );
}
