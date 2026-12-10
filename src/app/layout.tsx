import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { certifications } from "@/data/journey";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import "./globals.css";

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk.woff2",
  weight: "400 700",
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "400 700",
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  weight: "400 600",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.headline}`,
  description: profile.pitch,
  metadataBase: new URL(profile.siteUrl),
  icons: {
    icon: "/icon.svg",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${profile.name} | ${profile.headline}`,
    description: profile.pitch,
    type: "website",
    url: profile.siteUrl,
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${profile.headline}`,
    description: profile.pitch,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.headline,
  description: profile.pitch,
  url: profile.siteUrl,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Parul University",
  },
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: skillGroups.flatMap((group) => group.items),
  hasCredential: certifications.map((cert) => ({
    "@type": "EducationalOccupationalCredential",
    name: cert.title,
    recognizedBy: {
      "@type": "Organization",
      name: cert.issuer,
    },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <div aria-hidden="true" className="starfield-fallback" />
        {children}
      </body>
    </html>
  );
}
