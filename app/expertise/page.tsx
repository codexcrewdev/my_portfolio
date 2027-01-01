
import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/seo";
import ServicesPage from "@/components/services/ServicesPage";

export const metadata: Metadata = {
  title: { absolute: "Srivatsa J Bhat | Web Development Services" },
  description:
    "Explore web development services by Srivatsa Bhat, including custom website development, landing pages, SaaS products, e-commerce platforms, booking systems and product UI design in Udupi, Mangalore and across Karnataka.",

  alternates: {
    canonical: "/expertise",
  },

  openGraph: {
    ...sharedOpenGraph,
    title: "Web Development Services | Srivatsa Bhat",
    description:
      "Custom websites, SaaS products, e-commerce platforms and digital experiences built with Next.js, React and TypeScript. Based in Karnataka.",
    url: "/expertise",
  },
};

export default function Page() {
  return <ServicesPage />;
}
