import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/constants/portfolio-content";
import { SITE } from "@/constants/site";
import {
  ProjectBodySection,
  ProjectGallerySection,
  ProjectHeaderSection,
  ProjectMoreSection,
} from "@/sections/project/header/ProjectHeaderSection";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: `Project — ${SITE.name}` };
  return {
    title: `${project.title} — ${SITE.name}`,
    description: project.excerpt,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  if (!PROJECTS.some((p) => p.slug === slug)) notFound();

  return (
    <div className="relative">
      <ProjectHeaderSection slug={slug} />
      <ProjectBodySection slug={slug} />
      <ProjectGallerySection slug={slug} />
      <ProjectMoreSection slug={slug} />
    </div>
  );
}
