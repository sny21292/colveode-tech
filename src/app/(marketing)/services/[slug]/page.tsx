import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Service } from "@/components/Marketing/Service";
import { getService, services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({
    title: s.seoTitle,
    description: s.seoDescription,
    path: `/services/${slug}`,
    image: s.image ?? `/services/${slug}-hero.jpg`,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  return <Service service={service} />;
}
