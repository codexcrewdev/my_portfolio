
import type { Metadata } from "next";
import { client } from "@/lib/sanity/client";
import { ALL_PROJECTS_QUERY } from "@/lib/sanity/queries";
import WorkPageClient, {
  type WorkProject,
} from "@/components/work/WorkPageClient";
// import WorkPageCTA from "@/components/work/WorkPageCTA";

export const metadata: Metadata = {
  title: "Selected Work | Srivatsa Bhat",
  description:
    "A collection of websites, digital products and applications designed and built by Srivatsa Bhat.",
};

export const revalidate = 60;

export default async function WorkPage() {
  let projects: WorkProject[] = [];

  try {
    projects = await client.fetch<WorkProject[]>(
      ALL_PROJECTS_QUERY
    );
  } catch (error) {
    console.error("Failed to fetch projects from Sanity:", error);
  }

  return (
    <>
      <WorkPageClient projects={projects} />
      {/* <WorkPageCTA /> */}
    </>
  );
}
