
import type { Metadata, Viewport } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/layout/Preloader";
import CustomCursor from "@/components/layout/CustomCursor";

import "./globals.css";

const SITE_URL = "https://www.srivatsajbhat.me";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Srivatsa Bhat | Web Developer",
    template: "%s | Srivatsa Bhat",
  },

  description:
    "Srivatsa Bhat is a Software Engineer and Web Developer in Udupi, Karnataka, building modern websites, web applications and SaaS products with Next.js, React and TypeScript. Available for projects in Udupi, Mangalore and beyond.",

  applicationName: "Srivatsa Bhat Portfolio",

  authors: [
    {
      name: "Srivatsa Bhat",
      url: SITE_URL,
    },
  ],

  creator: "Srivatsa Bhat",
  publisher: "Srivatsa Bhat",

  alternates: {
    canonical: "/",
  },

  keywords: [
    "Srivatsa Bhat",
    "Web Developer in Udupi",
    "Website Developer in Udupi",
    "Freelance Web Developer in Udupi",
    "Web Developer in Mangalore",
    "Web Developer in Mangaluru",
    "Software Engineer in Karnataka",
    "Next.js Developer",
    "React Developer",
    "Full Stack Developer",
    "Web Application Development",
    "SaaS Development",
    "Frontend Developer",
    "TypeScript Developer",
  ],

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Srivatsa Bhat",
    title: "Srivatsa Bhat | Software Engineer & Web Developer",
    description:
      "Explore the portfolio of Srivatsa Bhat — building modern websites, digital products and web applications in Udupi, Mangalore and beyond.",
    images: [
      {
        url: "/images/srivatsa.webp",
        width: 1200,
        height: 630,
        alt: "Srivatsa Bhat — Software Engineer and Web Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Srivatsa Bhat | Software Engineer & Web Developer",
    description:
      "Software Engineer and Web Developer building modern digital experiences with Next.js, React and TypeScript.",
    images: ["/images/srivatsa.webp"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f1f0ea",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
        <Preloader />
        <CustomCursor />
        <Navbar />

        <main id="top">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
