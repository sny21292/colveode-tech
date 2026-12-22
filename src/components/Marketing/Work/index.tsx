import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Cta } from "@/components/Shared/cta";
import { PageHero } from "@/components/Shared/page-hero";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { WorkExplorer } from "./work-explorer";

export function Work() {
  return (
    <>
      <PageHero
        label="Our work"
        title="Work that carries real weight."
        lede={
          <>
            Case studies from {site.figures.projects}+ projects: Shopify stores, web apps, AI automation and fintech
            platforms for clients worldwide.
          </>
        }
      >
        <Button asChild size="lg">
          <Link href="/contact">
            Start a project <ArrowRight />
          </Link>
        </Button>
      </PageHero>
      <WorkExplorer projects={projects} />
      <Cta />
    </>
  );
}
