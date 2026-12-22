import type { Metadata } from "next";
import { Work } from "@/components/Marketing/Work";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Work: Shopify, Web & Software Case Studies",
  description: `Case studies from ${site.figures.projects}+ projects: Shopify stores, web apps, AI automation, fintech platforms and SEO for clients worldwide, with the tech used on each.`,
  path: "/work",
});

export default function WorkPage() {
  return <Work />;
}
