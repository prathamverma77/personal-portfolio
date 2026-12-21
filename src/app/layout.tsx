import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "@/components/layout/LayoutWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pratham-portfolio-sooty.vercel.app";

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Pratham Verma",
  url: SITE_URL,
  jobTitle: "Software Engineer — Full Stack",
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Delhi",
    addressCountry: "IN",
  },
  sameAs: [
    "https://github.com/prathamverma77",
    "https://www.linkedin.com/in/prathamverma77/",
    "https://x.com/Pratham39423901",
  ],
};

const THEME_INIT_SCRIPT = `
  (function() {
    try {
      var saved = localStorage.getItem('theme');
      if (saved === 'light') {
        document.documentElement.classList.remove('dark');
      } else {
        document.documentElement.classList.add('dark');
      }
    } catch (e) {
      document.documentElement.classList.add('dark');
    }
  })();
`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pratham Verma | Software Engineer — Full Stack",
    template: "%s | Pratham Verma",
  },
  description:
    "Pratham Verma is a Software Engineer specializing in full-stack development, backend engineering, real-time applications, and database-driven systems using Next.js, TypeScript, Node.js, and FastAPI.",
  keywords: [
    "Pratham Verma",
    "Software Engineer",
    "Full-Stack Development",
    "Backend Engineering",
    "Next.js",
    "TypeScript",
    "Node.js",
    "FastAPI",
    "PostgreSQL",
    "Redis",
  ],
  authors: [{ name: "Pratham Verma", url: SITE_URL }],
  creator: "Pratham Verma",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Pratham Verma — Portfolio",
    title: "Pratham Verma — Software Engineer",
    description:
      "Explore my professional experience, software engineering projects, and technical expertise in full-stack development, backend architecture, and real-time systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pratham Verma — Software Engineer",
    description:
      "Explore my professional experience, software engineering projects, and technical expertise in full-stack development, backend architecture, and real-time systems.",
    creator: "@Pratham39423901",
  },
  robots: {
    index: true,
    follow: true,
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body className="min-h-full flex flex-col relative bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--foreground)] selection:text-[var(--background)]">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
