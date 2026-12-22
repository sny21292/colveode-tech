import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPost } from "@/components/Marketing/BlogPost";
import { getPost, posts } from "@/data/blog";
import { isoDate, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return pageMetadata({
    title: p.seoTitle,
    description: p.seoDescription,
    path: `/blog/${slug}`,
    image: p.image,
    type: "article",
    publishedTime: isoDate(p.date),
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return <BlogPost post={post} />;
}
