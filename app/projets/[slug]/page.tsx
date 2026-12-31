import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SideProjects, projectBySlug } from "@/app/data/projects";
import { ProjectDetail } from "@/components/projets/ProjectDetail";

/* Export statique : une page HTML par projet, aucune autre valeur de slug acceptée */
export const dynamicParams = false;

export function generateStaticParams() {
  return SideProjects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = projectBySlug(params.slug);
  if (!project) return {};
  return {
    title: `${project.title} - Mario Souvily-grieco | Projet`,
    description: project.description,
    alternates: {
      canonical: `/projets/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — ${project.tagline}`,
      description: project.description,
      images: [{ url: project.image, alt: `Aperçu de ${project.title}` }],
    },
  };
}

export default function ProjetPage({ params }: { params: { slug: string } }) {
  const project = projectBySlug(params.slug);
  if (!project) notFound();
  return <ProjectDetail project={project} />;
}
