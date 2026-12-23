import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { coreSkills, profile, projects, skills } from "@/lib/data";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const siteUrl = "https://abdumajidov.uz";
const title = `${profile.name} — ${profile.role}`;
const description =
  "Ismoil Abdumajidov is a full-stack software engineer from Uzbekistan specialising in React, Next.js, Vue.js, TypeScript and Laravel. Builder of the DGSTAY hotel admin platform, HRtail, Quvna and Navbatda.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s — ${profile.name}` },
  description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    "Ismoil Abdumajidov",
    "Abdumajidov",
    "Software Engineer",
    "Full-Stack Developer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "Vue.js Developer",
    "Laravel Developer",
    "TypeScript",
    "Uzbekistan",
    "Namangan",
    "dasturchi",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: siteUrl,
    siteName: profile.name,
    title,
    description,
    locale: "en_US",
    firstName: profile.firstName,
    lastName: profile.lastName,
    username: "IsmoilAbdumajidov",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      givenName: profile.firstName,
      familyName: profile.lastName,
      jobTitle: profile.role,
      description,
      url: siteUrl,
      email: `mailto:${profile.email}`,
      telephone: profile.phone.replace(/\s/g, ""),
      address: { "@type": "PostalAddress", addressLocality: "Namangan", addressCountry: "UZ" },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Namangan Engineering-Construction Institute",
      },
      knowsAbout: [...coreSkills, ...skills].map((s) => s.name),
      knowsLanguage: ["uz", "en"],
      sameAs: profile.socials.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: profile.name,
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: siteUrl,
      name: title,
      mainEntity: { "@id": `${siteUrl}/#person` },
      hasPart: projects.map((p) => ({
        "@type": "CreativeWork",
        name: p.title,
        description: p.description,
        ...(p.url ? { url: p.url } : {}),
        creator: { "@id": `${siteUrl}/#person` },
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}>
      <body className="grain font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
