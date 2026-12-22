import type { Metadata } from "next";
import { Contact } from "@/components/Marketing/Contact";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us: Start Your Web or Software Project",
  description: `Start a project with ${site.name}. Tell us what you’re working on and we’ll reply within one business day.`,
  path: "/contact",
});

export default function ContactPage() {
  return <Contact />;
}
