import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Home } from "@/components/Home";
import { certificates } from "@/data/certificates";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => certificates.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = certificates.find((entry) => entry.slug === slug);
  if (!item) return {};
  const description = `${item.issuer}, ${item.date}`;
  return {
    title: item.title,
    description,
    alternates: { canonical: `/certificates/${slug}` },
    openGraph: { title: item.title, description, images: [{ url: `/certificates/${slug}.webp`, width: item.width, height: item.height }] },
  };
}

/** The home page, with this one already open over it. */
export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!certificates.some((entry) => entry.slug === slug)) notFound();
  return <Home />;
}
