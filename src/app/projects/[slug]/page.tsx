import { PROJECTS } from "@/lib/data";
import { NEW_SLUG } from "@/lib/new-project";
import { ProjectView } from "./project-view";

export function generateStaticParams() {
  return [...PROJECTS.map((p) => ({ slug: p.slug })), { slug: NEW_SLUG }];
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProjectView slug={slug} />;
}
