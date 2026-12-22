import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Cta } from "@/components/Shared/cta";
import { JsonLd } from "@/components/Shared/json-ld";
import { ProjectPicture } from "@/components/Shared/project-picture";
import { Reveal, Unveil, WordReveal } from "@/components/Shared/reveal";
import { Label, SectionHead } from "@/components/Shared/section-head";
import { TechList } from "@/components/Shared/tech-list";
import { WorkCard } from "@/components/Shared/work-card";
import { Button } from "@/components/ui/button";
import { projects, screenshotAlt } from "@/data/projects";
import type { Project as ProjectData } from "@/lib/domain/project";
import { breadcrumbs } from "@/lib/seo/json-ld";
import { Zoom } from "./zoom";

/** A screenshot that opens full size. */
function Shot({ src, alt, sizes, className }: { src: string; alt: string; sizes: string; className: string }) {
  return (
    <Zoom src={src} alt={alt}>
      <div className={`relative overflow-hidden rounded-2xl bg-muted ${className}`}>
        <Unveil>
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            className="object-cover object-top transition-transform duration-1000 ease-soft group-hover:scale-[1.03]"
          />
        </Unveil>
      </div>
    </Zoom>
  );
}

/** One numbered chapter of the case study. */
function Chapter({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <Reveal amount={0.2} className="border-t pt-6">
      <p className="text-fine text-muted-foreground">{n}</p>
      <h3 className="text-headline mt-8">{title}</h3>
      {children}
    </Reveal>
  );
}

export function Project({ project: p }: { project: ProjectData }) {
  // Rotate the "More work" picks by the current project's position so each
  // case study shows a different trio (wrapping around the list) instead of
  // always the first three.
  const idx = projects.findIndex((o) => o.slug === p.slug);
  const others = Array.from({ length: 3 }, (_, i) => projects[(idx + 1 + i) % projects.length]).filter(
    (o) => o.slug !== p.slug,
  );
  const caseImage = p.caseImage ?? p.gallery?.[0] ?? p.image;
  const hasCaseStudy = !!(p.challenge || p.approach || p.results?.length);

  return (
    <>
      <JsonLd
        data={breadcrumbs([
          { name: "Work", path: "/work" },
          { name: p.title, path: `/work/${p.slug}` },
        ])}
      />

      {/* Hero */}
      <section className="on-ink">
        <div className="wrap pt-28 md:pt-36">
          <Link href="/work" className="group inline-flex min-h-11 items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="size-4 transition-transform duration-500 ease-soft group-hover:-translate-x-1" />
            Back to work
          </Link>
          <Label className="mt-12 md:mt-12">{p.category}</Label>
          <h1 className="text-page mt-5 max-w-[17ch] text-balance">
            <WordReveal text={p.title} stagger={0.04} />
          </h1>
          <div className="mt-12 grid gap-x-8 gap-y-8 border-t pt-6 md:mt-16 md:grid-cols-12">
            <Reveal as="p" delay={0.4} amount={0} className="text-lede max-w-[52ch] md:col-span-7">
              {p.summary}
            </Reveal>
            {p.link && (
              <Reveal delay={0.5} amount={0} className="md:col-span-5 md:justify-self-end">
                <Button asChild size="lg">
                  <Link href={p.link}>
                    View live site <ArrowUpRight />
                  </Link>
                </Button>
              </Reveal>
            )}
          </div>
        </div>
        <ProjectPicture project={p} sizes="100vw" priority className="mt-10 md:mt-12" />
      </section>

      {/* Overview */}
      <section className="on-paper section">
        <div className="wrap">
          <div className="grid gap-x-8 gap-y-14 border-t pt-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="flex gap-3">
                <span className="text-muted-foreground">01</span> Overview
              </p>
              <dl className="text-fine mt-8 lg:mt-10 lg:max-w-[22rem]">
                {[
                  ["Client", p.client],
                  ["Year", p.year],
                  ["Service", p.service ?? p.category],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[6rem_1fr] border-t py-3.5 last:border-b">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="lg:col-span-8">
              {p.overview && <h2 className="text-headline max-w-[20ch] text-balance">{p.overview}</h2>}
              <div className="mt-10 space-y-6 md:mt-16 lg:ml-[25%]">
                {(p.body ?? [p.summary]).map((para) => (
                  <Reveal key={para} as="p" className="text-lede max-w-[58ch] text-muted-foreground" amount={0.2}>
                    {para}
                  </Reveal>
                ))}
                {p.tech?.length ? (
                  <div className="mt-10 border-t pt-6">
                    <h3 className="text-title">Technology stack</h3>
                    <p className="text-copy mt-2 mb-7 text-muted-foreground">Core technologies used to build this project.</p>
                    <TechList tech={p.tech} />
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:mt-16 md:gap-8">
            {p.image && <Shot src={p.image} alt={screenshotAlt(p)} sizes="94vw" className="aspect-[16/9]" />}
            {p.gallery?.length ? (
              <div className={`grid gap-4 md:gap-8 ${p.gallery.length === 1 ? "" : p.gallery.length % 3 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
                {p.gallery.map((g, i) => (
                  <Shot key={g} src={g} alt={screenshotAlt(p, i + 2)} sizes="(max-width: 640px) 92vw, 45vw" className="aspect-[4/3]" />
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Challenge / Approach / Results */}
      {hasCaseStudy && (
        <section className="on-tint section">
          <div className="wrap grid items-start gap-x-8 gap-y-16 lg:grid-cols-12">
            {caseImage && (
              <div className="lg:sticky lg:top-28 lg:col-span-6">
                <Shot src={caseImage} alt={screenshotAlt(p)} sizes="(max-width: 1024px) 92vw, 48vw" className="aspect-[4/3]" />
              </div>
            )}
            <div className="space-y-24 lg:col-span-5 lg:col-start-8">
              {p.challenge && (
                <Chapter n="02" title="The challenge">
                  <p className="text-lede mt-6 max-w-[52ch] text-muted-foreground">{p.challenge}</p>
                </Chapter>
              )}
              {p.approach && (
                <Chapter n="03" title="Our approach">
                  <p className="text-lede mt-6 max-w-[52ch] text-muted-foreground">{p.approach}</p>
                </Chapter>
              )}
              {p.results?.length ? (
                <Chapter n="04" title="The results">
                  <dl className="mt-8">
                    {p.results.map((r) => (
                      <div key={r.label} className="flex flex-row-reverse items-baseline justify-between gap-6 border-t py-5 last:border-b">
                        <dt className="text-copy text-right text-muted-foreground">{r.label}</dt>
                        <dd className="text-headline">{r.value}</dd>
                      </div>
                    ))}
                  </dl>
                </Chapter>
              ) : null}
            </div>
          </div>
        </section>
      )}

      {/* More work */}
      <section className={hasCaseStudy ? "on-tint pb-[clamp(3.5rem,6vw,6.5rem)]" : "on-tint section"}>
        <div className="wrap">
          <SectionHead label="More work" title="Other projects you might like" />
          <div className="mt-10 grid gap-x-8 gap-y-16 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
            {others.map((o) => (
              <WorkCard key={o.slug} project={o} sizes="(max-width: 640px) 92vw, 31vw" />
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
