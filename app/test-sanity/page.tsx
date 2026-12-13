
import { client } from "@/lib/sanity/client";
import { ALL_PROJECTS_QUERY } from "@/lib/sanity/queries";

export default async function TestSanityPage() {
  const projects = await client.fetch(ALL_PROJECTS_QUERY);

  return (
    <main style={{ padding: "40px" }}>
      <h1>Sanity Connection Test</h1>
      <p>Projects found: {projects.length}</p>

      {projects.map((project: { _id: string; title: string }) => (
        <p key={project._id}>{project.title}</p>
      ))}
    </main>
  );
}
