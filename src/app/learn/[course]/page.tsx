import { notFound } from "next/navigation";
import { COURSES, courseBySlug } from "@/lib/data";
import { LessonView } from "./lesson-view";

export function generateStaticParams() {
  return COURSES.map((c) => ({ course: c.slug }));
}

export default async function LessonPage({ params }: { params: Promise<{ course: string }> }) {
  const { course } = await params;
  if (!courseBySlug(course)) notFound();
  return <LessonView slug={course} />;
}
