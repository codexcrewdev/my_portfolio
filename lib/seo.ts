import type { Metadata } from "next";

export const SITE_URL = "https://www.srivatsajbhat.me";

// Next.js replaces `openGraph` as a whole when a page defines its own, so
// every page spreads these shared fields back in.
export const sharedOpenGraph = {
  type: "website",
  locale: "en_IN",
  siteName: "Srivatsa Bhat",
  images: [
    {
      url: "/images/srivatsa.webp",
      width: 1254,
      height: 1254,
      alt: "Srivatsa Bhat — Software Engineer and Web Developer",
    },
  ],
} satisfies Metadata["openGraph"];
