import { Suspense } from "react";
import { LoadingCat } from "@/components/loading-cat";
import { PROJECTS } from "@/lib/data";
import { NEW_SLUG } from "@/lib/new-project";
import { ProjectView } from "./project-view";

export function generateStaticParams() {
  return [...PROJECTS.map((p) => ({ slug: p.slug })), { slug: NEW_SLUG }];
}

type Params = Promise<{ slug: string }>;

export default function ProjectPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<LoadingCat label="Loading the project" />}>
      <Project params={params} />
    </Suspense>
  );
}

async function Project({ params }: { params: Params }) {
  const { slug } = await params;
  return <ProjectView slug={slug} />;
}
