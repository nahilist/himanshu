import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";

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

export const metadata: Metadata = {
  metadataBase: new URL(SITE.origin),
  title: {
    default: `${SITE.personName} | ${SITE.role} | ${SITE.name}`,
    template: `%s | ${SITE.personName}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.personName, url: SITE.github }],
  creator: SITE.personName,
  alternates: { canonical: "/" },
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
    title: `${SITE.personName} | ${SITE.role} | ${SITE.name}`,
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
    title: `${SITE.personName} | ${SITE.role} | ${SITE.name}`,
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
        <Analytics />
      </body>
    </html>
  );
}
