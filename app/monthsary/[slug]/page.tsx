//[slug]/page.tsx

import { notFound } from "next/navigation";
import MonthsaryClient from "../MonthsaryClient";
import { getMonthsaryBySlug, monthsaryEntries } from "../data";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return monthsaryEntries.map((entry) => ({
    slug: entry.slug,
  }));
}

export default async function SingleMonthsaryPage({ params }: Props) {
  const { slug } = await params;
  const entry = getMonthsaryBySlug(slug);

  if (!entry) {
    notFound();
  }

  return <MonthsaryClient initialSlug={entry.slug} />;
}