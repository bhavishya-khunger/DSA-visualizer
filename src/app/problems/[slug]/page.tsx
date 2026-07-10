import { problems, ProblemSlug } from "@/algorithms";
import { ProblemClient } from "./ProblemClient";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return Object.keys(problems).map((slug) => ({
    slug,
  }));
}

export default async function ProblemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  if (!(slug in problems)) {
    notFound();
  }

  return <ProblemClient slug={slug} />;
}
