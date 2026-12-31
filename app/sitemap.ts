import { MetadataRoute } from "next";
import { SideProjects } from "./data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.mariosouvily.com";

  const lastModified = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

  const projets: MetadataRoute.Sitemap = SideProjects.map((project) => ({
    url: `${baseUrl}/projets/${project.slug}/`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/Moi/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/jardin/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/chemin/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...projets,
  ];
}
