import { JsonLd } from "@/components/JsonLd";
import { HimuHome } from "@/components/HimuHome";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { SITE, absoluteUrl } from "@/lib/site";

export default function PortfolioPage() {
  const knowsAbout = Array.from(
    new Set(PORTFOLIO_DATA.skills.flatMap((group) => group.skills)),
  );
  const homeUrl = absoluteUrl("/");

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": `${homeUrl}#person`,
            name: SITE.personName,
            alternateName: SITE.name,
            url: homeUrl,
            image: absoluteUrl("/himanshu-profile-896w.webp"),
            jobTitle: SITE.role,
            email: `mailto:${SITE.email}`,
            knowsAbout,
            sameAs: [SITE.github, SITE.linkedin, SITE.medium, SITE.instagram],
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${homeUrl}#website`,
            url: homeUrl,
            name: SITE.name,
            description: SITE.description,
            inLanguage: "en",
            author: { "@id": `${homeUrl}#person` },
          },
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${homeUrl}#webpage`,
            url: homeUrl,
            name: `${SITE.personName} — Software Engineer | ${SITE.name}`,
            description: SITE.description,
            inLanguage: "en",
            isPartOf: { "@id": `${homeUrl}#website` },
            about: { "@id": `${homeUrl}#person` },
          },
        ]}
      />
      <HimuHome />
    </>
  );
}
