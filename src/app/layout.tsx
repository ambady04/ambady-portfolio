import type { Metadata } from "next";
import { Dela_Gothic_One, Space_Mono } from "next/font/google";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const display = Dela_Gothic_One({
  variable: "--font-dela",
  weight: "400",
  subsets: ["latin"],
});

const mono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const { name, fullName, siteUrl, image, socialLinks, skills } = portfolioData;
const title = `${fullName} (${name}) | Full Stack Developer`;
const description = `${fullName} (${name}) is a Full Stack Developer from Kerala, India, building backend and frontend applications with Python, Django, FastAPI, React and Next.js.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: `${fullName} Portfolio`,
  authors: [{ name: fullName, url: siteUrl }],
  creator: fullName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: fullName,
    title,
    description,
    locale: "en_IN",
    firstName: "Ambady",
    lastName: "Mattathil",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    icon: "/favicon-red.svg",
  },
};

// Structured data that tells search engines which person this site is about.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  mainEntity: {
    "@type": "Person",
    name: fullName,
    alternateName: [name, "Ambady"],
    url: siteUrl,
    image: new URL(image, siteUrl).href,
    jobTitle: "Full Stack Developer",
    description,
    worksFor: { "@type": "Organization", name: "AlgoBiz Innovations LLP" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Changanacherry",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    knowsAbout: Object.values(skills).flat(),
    sameAs: [socialLinks.linkedin, socialLinks.github],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${display.variable} ${mono.variable} antialiased`}>
        <script
          type="application/ld+json"
          // Escape "<" so the JSON can never close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
