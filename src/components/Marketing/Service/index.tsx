import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Cta } from "@/components/Shared/cta";
import { JsonLd } from "@/components/Shared/json-ld";
import { PageHero } from "@/components/Shared/page-hero";
import { Reveal, WordReveal } from "@/components/Shared/reveal";
import { SectionHead } from "@/components/Shared/section-head";
import { ServiceRow } from "@/components/Shared/service-row";
import { TechList } from "@/components/Shared/tech-list";
import { WorkCard } from "@/components/Shared/work-card";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import type { Service as ServiceData } from "@/lib/domain/service";
import { serviceJsonLd } from "@/lib/seo/json-ld";
import { BUILD_BLURB, steps, values } from "./data";

/** The chrome shape each service opens with. */
const SHAPE = ["shape-2", "shape-1", "mark", "shape-3", "shape-1", "mark"];

export function Service({ service: s }: { service: ServiceData }) {
  const others = services.filter((o) => o.slug !== s.slug).slice(0, 3);
  const approach = s.capabilities.slice(0, 3).map((title, i) => ({ title, text: s.body[i] ?? "" }));
  // Show the capabilities the approach section doesn’t already cover, so the two don’t repeat.
  const buildCards = s.capabilities.length > 3 ? s.capabilities.slice(3) : s.capabilities.slice(0, 3);
  const work = projects.filter((p) => p.featured && p.image).slice(0, 2);

  return (
    <>
      <JsonLd data={serviceJsonLd(s)} />
      <PageHero label={s.title} title={s.short} lede={s.lead} shape={SHAPE[services.indexOf(s) % SHAPE.length]}>
        <Button asChild size="lg" className="h-auto min-h-14 py-3 whitespace-normal">
          <Link href="/contact">
            Talk to us about {s.title.toLowerCase()} <ArrowRight />
          </Link>
        </Button>
      </PageHero>

      {/* What we build */}
      <section className="on-paper section">
        <div className="wrap">
          <SectionHead label="What we build" title="Digital experiences designed to perform.">
            <p className="text-lede max-w-[46ch] text-muted-foreground">
              We don’t just build {s.title.toLowerCase()} — we create fast, secure and scalable products that help you
              attract users, generate leads and grow your business.
            </p>
          </SectionHead>
          <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.07} amount={0.3} className="border-t pt-5">
                <h3 className="text-title">{v.title}</h3>
                <p className="text-copy mt-3 max-w-[26ch] text-muted-foreground">{v.desc}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Approach */}
      <section className="on-tint section">
        <div className="wrap grid gap-x-8 gap-y-14 lg:grid-cols-12">
          <h2 className="text-headline text-balance lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            How we approach {s.title.toLowerCase()}
          </h2>
          <ol className="lg:col-span-6 lg:col-start-7">
            {approach.map((a, i) => (
              <li key={a.title} className="border-t last:border-b">
                <Reveal amount={0.3} className="grid gap-x-8 gap-y-3 py-9 sm:grid-cols-[3rem_1fr] lg:py-14">
                  <span className="text-fine text-muted-foreground sm:pt-1.5">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-title">{a.title}</h3>
                    <p className="text-lede mt-4 max-w-[48ch] text-muted-foreground">{a.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What we can build + technologies */}
      <section className="on-paper section">
        <div className="wrap">
          <h2 className="text-headline">
            <WordReveal text="What we can build" inView />
          </h2>
          <ul className="mt-10 border-b md:mt-12">
            {buildCards.map((c) => (
              <li key={c} className="border-t">
                <Reveal amount={0.3} className="grid gap-x-8 gap-y-3 py-8 md:grid-cols-12 md:items-baseline md:py-10">
                  <h3 className="text-title md:col-span-6">{c}</h3>
                  {BUILD_BLURB[c] && (
                    <p className="text-copy max-w-[46ch] text-muted-foreground md:col-span-6">{BUILD_BLURB[c]}</p>
                  )}
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal amount={0.2} className="mt-10 grid gap-x-8 gap-y-8 md:mt-14 lg:grid-cols-12">
            <h2 className="text-title lg:col-span-6">Technologies we work with</h2>
            <div className="lg:col-span-6">
              <TechList tech={s.stack} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="on-tint section">
        <div className="wrap">
          <SectionHead label="Our process" title="How we build your project.">
            <p className="text-lede max-w-[42ch] text-muted-foreground">
              A clear, collaborative process from idea to launch, so you always know what’s happening.
            </p>
          </SectionHead>
          <ol className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-14 lg:grid-cols-5">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.n} delay={i * 0.07} amount={0.3} className="border-t pt-5">
                <span className="text-fine text-muted-foreground">{step.n}</span>
                <h3 className="text-title mt-8 lg:mt-10">{step.title}</h3>
                <p className="text-copy mt-3 max-w-[28ch] text-muted-foreground">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Selected work */}
      {work.length > 0 && (
        <section className="on-tint pb-[clamp(3.5rem,6vw,6.5rem)]">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-6 border-t pt-6">
              <h2 className="text-headline">Selected work</h2>
              <Button asChild variant="link" size="inline">
                <Link href="/work">
                  <span className="underlined">View all projects</span> <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="mt-10 grid gap-x-8 gap-y-16 md:mt-12 md:grid-cols-2">
              {work.map((p) => (
                <WorkCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Often paired with */}
      <section className="on-paper section">
        <div className="wrap">
          <h2 className="text-headline">Often paired with</h2>
          <ul className="mt-10 grid gap-2 md:mt-12">
            {others.map((o) => (
              <ServiceRow key={o.slug} service={o} text={o.short} />
            ))}
          </ul>
        </div>
      </section>

      <Cta />
    </>
  );
}
