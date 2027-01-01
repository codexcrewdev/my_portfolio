
import type { Metadata } from "next";

import JsonLd from "@/components/JsonLd";
import Hero from "@/components/sections/Hero";
import SelectedWork from "@/components/sections/SelectedWork";
import PointOfView from "@/components/sections/PointOfView";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
import Contact from "@/components/sections/Contact";
import { SITE_URL, sharedOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Web Developer in Udupi & Mangalore | Srivatsa Bhat",
  description:
    "Looking for a web developer in Udupi or Mangalore? I'm Srivatsa Bhat, a Software Engineer building modern websites, Next.js applications and SaaS products for businesses and ambitious ideas.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    ...sharedOpenGraph,
    title: "Srivatsa Bhat | Web Developer",
    description:
      "Software Engineer and Web Developer creating modern websites, web applications and digital products in Udupi, Mangalore and beyond.",
    url: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Srivatsa Bhat",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Srivatsa Bhat",
      alternateName: "Srivatsa J Bhat",
      url: SITE_URL,
      image: `${SITE_URL}/images/srivatsa.webp`,
      jobTitle: "Software Engineer & Web Developer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Udupi",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      sameAs: [
        "https://www.linkedin.com/in/srivatsajbhat",
        "https://github.com/Srivatsajbhat",
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Hero />
      <SelectedWork />
      <PointOfView />
      <Services />
      <About />
      <Process />
      <Contact />
    </>
  );
}
