
import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/layout/Preloader";
import CustomCursor from "@/components/layout/CustomCursor";

import "./globals.css";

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
  title: "Srivatsa. — Software Engineer & Product Builder",
  description:
    "Portfolio of Srivatsa Bhat — software engineer, developer and product builder.",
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
