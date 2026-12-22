import type { Metadata } from "next";
import { About } from "@/components/Marketing/About";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Cloveode: Software Studio in Mandi, India",
  description: `${site.name} is a software studio in ${site.location.city}, ${site.location.region}, building websites, online stores, blockchain and custom software for clients worldwide.`,
  path: "/about",
});

export default function AboutPage() {
  return <About />;
}
