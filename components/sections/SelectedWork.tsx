
import { client } from "@/lib/sanity/client";
import { FEATURED_PROJECTS_QUERY } from "@/lib/sanity/queries";
import SelectedWorkStack from "./SelectedWorkStack";

export type Project = {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  coverImage: {
    _type: "image";
    asset: {
      _ref: string;
      _type: "reference";
    };
  };
  role?: string;
  stack?: string[];
  type?: string;
  industry?: string;
};

export default async function SelectedWork() {
  const projects: Project[] = await client.fetch(
    FEATURED_PROJECTS_QUERY,
    {},
    { next: { revalidate: 60 } }
  );

  return <SelectedWorkStack projects={projects} />;
}
