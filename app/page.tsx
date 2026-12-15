
import type { Metadata } from "next";

import Hero from "@/components/sections/Hero";
import SelectedWork from "@/components/sections/SelectedWork";
import PointOfView from "@/components/sections/PointOfView";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Web Developer in Udupi & Mangalore | Srivatsa Bhat",
  description:
    "Looking for a web developer in Udupi or Mangalore? I'm Srivatsa Bhat, a Software Engineer building modern websites, Next.js applications and SaaS products for businesses and ambitious ideas.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Srivatsa Bhat | Web Developer",
    description:
      "Software Engineer and Web Developer creating modern websites, web applications and digital products in Udupi, Mangalore and beyond.",
    url: "/",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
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
