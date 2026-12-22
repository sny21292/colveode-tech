import type { Metadata } from "next";
import { Services } from "@/components/Marketing/Services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services: Web, E-commerce, Blockchain & Software",
  description:
    "Web development, e-commerce, blockchain, custom software, SEO and integrations — everything a modern business needs to run online, from one team.",
  path: "/services",
  image: "/services/services-hero.jpg",
});

export default function ServicesPage() {
  return <Services />;
}
