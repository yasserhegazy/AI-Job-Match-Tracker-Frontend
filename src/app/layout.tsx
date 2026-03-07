import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppProvider } from "@/core/providers/app-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jobmatchai.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "JobMatchAI — AI-Powered Career Copilot for Tech Professionals",
    template: "%s | JobMatchAI",
  },
  description:
    "Analyze job descriptions, get explainable match scores, generate tailored ATS-friendly resumes, and track every application — all powered by AI.",
  keywords: [
    "AI job matching",
    "resume builder",
    "ATS resume",
    "job tracker",
    "cover letter generator",
    "career tool",
    "tech jobs",
  ],
  openGraph: {
    type: "website",
    siteName: "JobMatchAI",
    title: "JobMatchAI — AI-Powered Career Copilot",
    description:
      "Analyze job descriptions, get match scores, generate tailored ATS-friendly resumes, and track your applications.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "JobMatchAI — AI-Powered Career Copilot",
    description:
      "Analyze job descriptions, get match scores, and generate tailored resumes — all powered by AI.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "JobMatchAI",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description:
    "AI-powered career copilot that analyzes job descriptions, generates tailored resumes, and tracks applications for tech job seekers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background font-sans antialiased`}
      >
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
