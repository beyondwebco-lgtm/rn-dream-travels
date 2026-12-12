import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { businessConfig } from "@/data/business";
import {
  getPublishedNavLinks,
  getVerificationStatus,
} from "@/lib/verification";
import { getLocalBusinessJsonLd } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(businessConfig.siteUrl),
  title: {
    default: `${businessConfig.name} | Travels in Bengaluru & Passenger Transportation`,
    template: `%s | ${businessConfig.name}`,
  },
  description: businessConfig.hero.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navLinks = getPublishedNavLinks();
  const status = getVerificationStatus();
  const localBusinessSchema = getLocalBusinessJsonLd();

  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <head>
        <link
          rel="preload"
          as="image"
          href={businessConfig.hero.slides[0].src}
          type="image/webp"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-[#111827]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <MotionProvider>
          <Navbar
            navLinks={navLinks}
            hasPhone={status.hasPhone}
            hasWhatsapp={status.hasWhatsapp}
          />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingActions
            hasPhone={status.hasPhone}
            hasWhatsapp={status.hasWhatsapp}
          />
        </MotionProvider>
      </body>
    </html>
  );
}
