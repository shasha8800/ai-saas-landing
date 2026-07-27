import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import AnimatedCursor from "./components/AnimatedCursor";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Nexus AI — Intelligent Workflow Automation",
  description:
    "Nexus AI helps teams automate complex workflows, generate insights, and ship products 10x faster with the power of artificial intelligence.",
  keywords: [
    "AI automation",
    "workflow automation",
    "productivity",
    "machine learning",
    "SaaS",
    "analytics",
  ],
  authors: [{ name: "Nexus AI" }],
  openGraph: {
    title: "Nexus AI — Intelligent Workflow Automation",
    description:
      "Automate complex workflows and ship products 10x faster with AI-powered insights.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexus AI — Intelligent Workflow Automation",
    description:
      "Automate complex workflows and ship products 10x faster with AI-powered insights.",
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://nexus-ai.vercel.app"),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Nexus AI",
  description: "Intelligent workflow automation platform powered by AI.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-background text-foreground">
        <ScrollProgress />
        <Navbar />
        <AnimatedCursor />
        <main>{children}</main>
        <BackToTop />
      </body>
    </html>
  );
}
