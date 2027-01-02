import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Home } from "@/components/Home";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = projects.find((entry) => entry.slug === slug);
  if (!item) return {};
  const description = item.line;
  return {
    title: item.name,
    description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title: item.name, description, images: [{ url: `/thumbs/${slug}.webp`, width: 1600, height: 1000 }] },
  };
}

/** The home page, with this one already open over it. */
export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!projects.some((entry) => entry.slug === slug)) notFound();
  return <Home />;
}
