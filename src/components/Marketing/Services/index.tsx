import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CountUp } from "@/components/Shared/count-up";
import { Cta } from "@/components/Shared/cta";
import { PageHero } from "@/components/Shared/page-hero";
import { Process } from "@/components/Shared/process";
import { SectionHead } from "@/components/Shared/section-head";
import { ServiceRow } from "@/components/Shared/service-row";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import { site } from "@/data/site";

const stats = [
  { value: site.figures.projects, suffix: "+", label: "Projects delivered" },
  { value: site.figures.yearsExperience, suffix: "+", label: "Years of experience" },
  { value: site.figures.clients, suffix: "+", label: "Clients worldwide" },
  { value: 100, suffix: "%", label: "Focused on your growth" },
];

export function Services() {
  return (
    <>
      <PageHero
        label="Services"
        title="Everything a modern business needs to run online."
        lede="Web development, e-commerce, blockchain, custom software, SEO and integrations, all from one team."
        shape="shape-3"
      >
        <Button asChild size="lg">
          <Link href="/contact">
            Start a project <ArrowRight />
          </Link>
        </Button>
      </PageHero>

      <section className="on-paper section">
        <div className="wrap">
          <SectionHead label="Our services" title="Digital services to help your business grow.">
            <p className="text-lede max-w-[46ch] text-muted-foreground">
              From high-performance websites to custom software, we build digital products that solve real problems and
              create long-term value.
            </p>
          </SectionHead>
          <ul className="mt-10 grid gap-2 md:mt-12">
            {services.map((s) => (
              <ServiceRow key={s.slug} service={s} text={s.lead} tags={s.stack.slice(0, 3)} />
            ))}
          </ul>
        </div>
      </section>

      <section className="on-tint section">
        <dl className="wrap grid grid-cols-2 gap-x-8 gap-y-14 lg:grid-cols-4">
          {stats.map((st) => (
            <div key={st.label} className="flex flex-col-reverse justify-end border-t pt-5">
              <dt className="text-copy mt-3 text-muted-foreground">{st.label}</dt>
              <dd className="text-page">
                <CountUp value={st.value} suffix={st.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <Process detailed />
      <Cta />
    </>
  );
}
