import { notFound } from "next/navigation";
import { SLIDES } from "@/data/deck";
import { DeckViewer } from "@/components/DeckViewer";

export function generateStaticParams() {
  return SLIDES.map((s) => ({ n: String(s.n) }));
}

export default async function DeckPage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const num = Number(n);
  if (!Number.isInteger(num) || num < 1 || num > SLIDES.length) notFound();
  return <DeckViewer n={num} />;
}
