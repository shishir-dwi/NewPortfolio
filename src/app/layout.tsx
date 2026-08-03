import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data";
import { ActiveSectionProvider } from "@/components/nav/ActiveSectionProvider";
import SmoothScrollProvider from "@/components/motion/SmoothScrollProvider";
import SidebarNav from "@/components/nav/SidebarNav";
import MobileNav from "@/components/nav/MobileNav";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  weight: ["500", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shishir Dwivedi — AI & Machine Learning Engineer",
  description:
    "AI Engineer with 2.5 years of experience building production LLM systems — agentic architectures (LangGraph), RAG pipelines, and fine-tuned models. 2 published papers. New Delhi, India.",
  keywords: ["AI Engineer", "Machine Learning", "LLM", "LangGraph", "RAG", "New Delhi"],
  openGraph: {
    title: "Shishir Dwivedi — AI & Machine Learning Engineer",
    description:
      "AI Engineer building production LLM systems — agentic architectures, RAG pipelines, and fine-tuned models.",
    type: "profile",
    url: "/",
  },
  twitter: { card: "summary" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.title,
  email: `mailto:${PROFILE.email}`,
  address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressCountry: "IN" },
  sameAs: [PROFILE.linkedin, PROFILE.github],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-grid-dark min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SmoothScrollProvider>
          <ActiveSectionProvider>
            <SidebarNav />
            <MobileNav />
            {/* Plain-flow main: pinned sections need no transformed/overflow ancestors */}
            <main className="pt-12 lg:ml-72 lg:pt-0">{children}</main>
          </ActiveSectionProvider>
        </SmoothScrollProvider>
        <div className="scanlines" aria-hidden="true" />
      </body>
    </html>
  );
}
