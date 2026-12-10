import { Suspense } from "react";
import { notFound } from "next/navigation";
import { LoadingCat } from "@/components/loading-cat";
import { COURSES, courseBySlug } from "@/lib/data";
import { LessonView } from "./lesson-view";

export function generateStaticParams() {
  return COURSES.map((c) => ({ course: c.slug }));
}

type Params = Promise<{ course: string }>;

export default function LessonPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<LoadingCat />}>
      <Lesson params={params} />
    </Suspense>
  );
}

/** Reads the address inside the Suspense boundary, so navigation to a lesson shows the cat at once. */
async function Lesson({ params }: { params: Params }) {
  const { course } = await params;
  if (!courseBySlug(course)) notFound();
  return <LessonView slug={course} />;
}
