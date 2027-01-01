
import type { MetadataRoute } from "next";
import { client } from "@/lib/sanity/client";
import { SITE_URL as BASE_URL } from "@/lib/seo";

// Pick up newly published projects without a redeploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await client.fetch<
    {
      slug: string;
      _updatedAt: string;
    }[]
  >(
    `*[_type == "project" && defined(slug.current)] {
      "slug": slug.current,
      _updatedAt
    }`
  );

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/work`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/expertise`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const projectPages: MetadataRoute.Sitemap = projects.map(
    (project) => ({
      url: `${BASE_URL}/work/${project.slug}`,
      lastModified: project._updatedAt,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [...staticPages, ...projectPages];
}
