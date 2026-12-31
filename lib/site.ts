import type { Metadata } from "next";

// Single source of truth for canonical origin, SEO metadata, social URLs, and mailto links across all routes.
export const SITE = {
  name: "Nahilist",
  personName: "Himanshu Kumar",
  role: "AI/ML & Frontend Developer",
  description:
    "Explore Himanshu Kumar's AI/ML and frontend development portfolio, featuring selected projects, technical skills, project case studies, and contact details.",
  origin: "https://nahilist.vercel.app",
  email: "himanshukx64@gmail.com",
  github: "https://github.com/nahilist",
  linkedin: "https://linkedin.com/in/himanshux64",
  medium: "https://medium.com/@himanshux64",
  instagram: "https://instagram.com/himanshukx64",
} as const;

export const absoluteUrl = (path = "/") => new URL(path, SITE.origin).toString();

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  openGraphTitle?: string;
  openGraphDescription?: string;
  type?: "website" | "article" | "profile";
  image?: {
    url: string;
    width?: number;
    height?: number;
    alt: string;
  };
};

const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${SITE.personName}, ${SITE.role}`,
};

export function createPageMetadata({
  title,
  description,
  path,
  openGraphTitle,
  openGraphDescription,
  type = "website",
  image,
}: PageMetadataInput): Metadata {
  const socialTitle = openGraphTitle ?? `${title} | ${SITE.personName}`;
  const socialDescription = openGraphDescription ?? description;
  const ogImage = image ?? defaultOgImage;
  const twitterImage = image?.url ?? "/twitter-image";

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url: path,
      siteName: SITE.name,
      locale: "en_US",
      type,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [twitterImage],
    },
  };
}
