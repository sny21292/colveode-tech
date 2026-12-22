import type { Metadata } from "next";
import { Blog } from "@/components/Marketing/Blog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog: Web Development, Blockchain & SaaS Insights",
  description:
    "Insights and updates on web development, blockchain, APIs and SaaS from the Cloveode Technologies team.",
  path: "/blog",
});

export default function BlogPage() {
  return <Blog />;
}
