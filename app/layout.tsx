import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";
import { EdgePortfolioBot } from "@/components/EdgePortfolioBot";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

const portfolioTitle = `${SITE.personName} — Software Engineer | ${SITE.name}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.origin),
  title: {
    default: portfolioTitle,
    template: `%s | ${SITE.personName}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.personName, url: SITE.github }],
  creator: SITE.personName,
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/hk-icon.png", sizes: "512x512", type: "image/png" }],
    apple: [{ url: "/hk-apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  ...(googleSiteVerification
    ? { verification: { google: googleSiteVerification } }
    : {}),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: portfolioTitle,
    description: SITE.description,
    url: "/",
    siteName: SITE.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${SITE.personName}, ${SITE.role}`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioTitle,
    description: SITE.description,
    images: ["/twitter-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} min-h-full antialiased`}
    >
      <body className="min-h-full w-full bg-white font-sans text-neutral-900">
        {children}
        <EdgePortfolioBot />
        <Analytics />
      </body>
    </html>
  );
}
