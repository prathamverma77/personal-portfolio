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

const THEME_INIT_SCRIPT = `
  (function() {
    try {
      var saved = localStorage.getItem('theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (saved === 'dark' || (!saved && prefersDark)) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {}
  })();
`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pratham Verma — Full Stack Developer",
    template: "%s | Pratham Verma",
  },
  description:
    "Full Stack Developer building production-ready web applications, scalable REST APIs, and deterministic AI systems with Next.js, TypeScript, Node.js, and FastAPI.",
  keywords: [
    "Pratham Verma",
    "Full Stack Developer",
    "Next.js",
    "TypeScript",
    "React",
    "Node.js",
    "FastAPI",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: "Pratham Verma", url: SITE_URL }],
  creator: "Pratham Verma",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Pratham Verma — Portfolio",
    title: "Pratham Verma — Full Stack Developer",
    description:
      "Full Stack Developer building production-ready web applications, scalable REST APIs, and deterministic AI systems with Next.js, TypeScript, Node.js, and FastAPI.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pratham Verma — Full Stack Developer",
    description:
      "Full Stack Developer building production-ready web applications, scalable REST APIs, and deterministic AI systems with Next.js, TypeScript, Node.js, and FastAPI.",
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
      </head>
      <body className="min-h-full flex flex-col relative bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--foreground)] selection:text-[var(--background)]">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
