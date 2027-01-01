
import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/seo";

import { client } from "@/lib/sanity/client";
import { ALL_PROJECTS_QUERY } from "@/lib/sanity/queries";

import WorkPageClient, {
  type WorkProject,
} from "@/components/work/WorkPageClient";

export const metadata: Metadata = {
  title: { absolute: "Web Development Projects | Portfolio of Srivatsa Bhat" },

  description:
    "Explore websites, web applications, SaaS products and e-commerce projects designed and developed by Srivatsa Bhat, a Web Developer in Udupi and Mangalore, Karnataka.",

  alternates: {
    canonical: "/work",
  },

  openGraph: {
    ...sharedOpenGraph,
    title: "Selected Web Development Projects | Srivatsa Bhat",
    description:
      "Explore selected websites, digital products and web applications built by Srivatsa Bhat using Next.js, React and TypeScript.",
    url: "/work",
  },
};

export const revalidate = 60;

export default async function WorkPage() {
  // Let errors throw: Next.js then keeps serving the last good page instead
  // of caching an empty project list.
  const projects = await client.fetch<WorkProject[]>(
    ALL_PROJECTS_QUERY
  );

  return <WorkPageClient projects={projects} />;
}
