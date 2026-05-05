import type { Metadata } from "next";
import { Inter, JetBrains_Mono, IBM_Plex_Serif } from "next/font/google";
import "./globals.css";
import MainLayout from "@/components/MainLayout";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const serif = IBM_Plex_Serif({
  variable: "--font-serif",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shishir Dwivedi | AI & ML Engineer",
  description: "Hybrid portfolio of an AI Engineer-Researcher",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${serif.variable} scroll-smooth antialiased scroll-pt-12`}
    >
      <body className="bg-grid text-slate-900 font-sans min-h-screen">
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}
