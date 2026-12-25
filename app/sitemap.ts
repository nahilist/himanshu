import type { MetadataRoute } from "next";
import { caseStudyProjects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const coreRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "monthly" as const },
    { path: "/projects", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.7, changeFrequency: "monthly" as const },
  ];

  const projectRoutes = caseStudyProjects.map((project) => ({
    url: absoluteUrl(`/projects/${project.id}`),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    ...coreRoutes.map(({ path, priority, changeFrequency }) => ({
      url: absoluteUrl(path),
      changeFrequency,
      priority,
    })),
    ...projectRoutes,
  ];
}
