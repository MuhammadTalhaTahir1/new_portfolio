import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { personalInfo } from "@/data/portfolio";

const inter = Inter({ subsets: ["latin"], display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://muhammadtalhatahir.dev";
const siteName = "Muhammad Talha Tahir — React Native Developer";
const siteDescription =
  "Senior React Native developer with 6+ live apps on the App Store & Google Play. Specialising in fintech wallets, AI-powered tools, real-time chat, and cross-platform mobile.";

export const viewport: Viewport = {
  themeColor: "#0A0A0F",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: "%s | Muhammad Talha Tahir",
  },
  description: siteDescription,
  applicationName: "Muhammad Talha Tahir Portfolio",
  authors: [{ name: "Muhammad Talha Tahir", url: siteUrl }],
  creator: "Muhammad Talha Tahir",
  publisher: "Muhammad Talha Tahir",
  keywords: [
    "Muhammad Talha Tahir",
    "React Native Developer",
    "React Native",
    "Expo",
    "iOS Developer",
    "Android Developer",
    "Mobile Developer",
    "Cross-Platform",
    "Fintech",
    "AI Mobile Apps",
    "TypeScript",
    "Stripe",
    "RevenueCat",
    "Upwork",
    "Hire React Native Developer",
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Muhammad Talha Tahir",
    title: siteName,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    creator: "@MuhammadTalhaTahir1",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalInfo.name,
    url: siteUrl,
    image: `${siteUrl}/talha.jpg`,
    jobTitle: personalInfo.role,
    email: `mailto:${personalInfo.email}`,
    sameAs: [personalInfo.github, personalInfo.linkedin],
    knowsAbout: [
      "React Native",
      "TypeScript",
      "iOS Development",
      "Android Development",
      "Fintech",
      "AI Mobile Apps",
      "Stripe",
      "RevenueCat",
      "Socket.IO",
      "GraphQL",
    ],
    description: siteDescription,
  };

  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased selection:bg-primary/30 selection:text-primary`}>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
