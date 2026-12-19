import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { portfolioConfig } from "@/config/portfolio";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/animations/CustomCursor";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolioConfig.site.url),
  title: "Adithya N H – Software Developer & AI/ML Engineer",
  description:
    "Portfolio of Adithya N H, a software developer and AI/ML student at REVA University, exploring machine learning, computer vision, and full-stack development.",
  openGraph: {
    title: "Adithya N H – Software Developer & AI/ML Engineer",
    description: "Portfolio of Adithya N H featuring AI/ML and full-stack projects.",
    type: "website",
    url: portfolioConfig.site.url,
    siteName: "Adithya N H Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adithya N H – Software Developer & AI/ML Engineer",
    description: "Portfolio of Adithya N H featuring AI/ML and full-stack projects.",
  },
  alternates: { canonical: portfolioConfig.site.url },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-black focus:p-3">Skip to content</a>
        <Navigation />
        <CustomCursor />
        <main id="main-content" className="relative z-10 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
