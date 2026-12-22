import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Project } from "@/components/Marketing/Project";
import { getProject, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return pageMetadata({
    title: p.title,
    description: p.summary,
    path: `/work/${slug}`,
    image: p.image,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <Project project={project} />;
}
