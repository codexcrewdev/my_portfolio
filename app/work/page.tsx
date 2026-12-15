
import type { Metadata } from "next";

import { client } from "@/lib/sanity/client";
import { ALL_PROJECTS_QUERY } from "@/lib/sanity/queries";

import WorkPageClient, {
  type WorkProject,
} from "@/components/work/WorkPageClient";

export const metadata: Metadata = {
  title: "Web Development Projects | Portfolio of Srivatsa Bhat",

  description:
    "Explore websites, web applications, SaaS products and e-commerce projects designed and developed by Srivatsa Bhat, a Web Developer in Udupi and Mangalore, Karnataka.",

  alternates: {
    canonical: "/work",
  },

  openGraph: {
    title: "Selected Web Development Projects | Srivatsa Bhat",
    description:
      "Explore selected websites, digital products and web applications built by Srivatsa Bhat using Next.js, React and TypeScript.",
    url: "/work",
    type: "website",
  },
};

export const revalidate = 60;

export default async function WorkPage() {
  let projects: WorkProject[] = [];

  try {
    projects = await client.fetch<WorkProject[]>(
      ALL_PROJECTS_QUERY
    );
  } catch (error) {
    console.error(
      "Failed to fetch projects from Sanity:",
      error
    );
  }

  return <WorkPageClient projects={projects} />;
}
