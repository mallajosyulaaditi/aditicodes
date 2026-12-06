import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Hanken_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Cursor } from "@/components/ui/Cursor";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { Contact } from "@/components/sections/Contact";
import { Aurora } from "@/components/ui/Aurora";
import { HeroCanvas } from "@/components/scene/HeroCanvas";
import { ChapterPager } from "@/components/ui/ChapterPager";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Computer Vision, AI & Software`,
    template: `%s | ${site.name}`,
  },
  description: site.metaDescription,
  keywords: [
    "Aditi Mallajosyula",
    "computer vision",
    "deep learning",
    "medical imaging",
    "diabetic foot ulcer",
    "KMIT",
    "portfolio",
    "Hyderabad",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    title: site.name,
    description: site.metaDescription,
    siteName: site.name,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.metaDescription },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fbf8f4",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${hanken.variable} ${geistMono.variable}`}>
      {/* browser extensions (e.g. Grammarly) add attributes to <body> before React loads */}
      <body suppressHydrationWarning>
        <Aurora />
        <HeroCanvas />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SmoothScroll />
          <ChapterPager />
          <Nav />
          <main id="main">{children}</main>
          <Contact />
          <Footer />
          <Cursor />
        </MotionProvider>
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
