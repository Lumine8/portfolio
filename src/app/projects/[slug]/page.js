import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import ProjectClient from "./ProjectClient";

export default async function ProjectPage({ params }) {
  const { slug } = await params;

  const project = projects.find((p) => p.slug === slug);
  if (!project) return notFound();

  return <ProjectClient project={project} />;
}
