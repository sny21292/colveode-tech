import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CountUp } from "@/components/Shared/count-up";
import { Cta } from "@/components/Shared/cta";
import { PageHero } from "@/components/Shared/page-hero";
import { Reveal, WordReveal } from "@/components/Shared/reveal";
import { Label, SectionHead } from "@/components/Shared/section-head";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { approach, photos, stats, values } from "./data";

type PhotoData = (typeof photos)[keyof typeof photos];

/** A photograph with its caption and the credit its licence requires. */
function Photo({ photo: p, className, sizes, priority = false }: { photo: PhotoData; className?: string; sizes: string; priority?: boolean }) {
  return (
    <figure className={`relative h-[46svh] min-h-72 overflow-hidden rounded-md md:h-[62svh] ${className ?? ""}`}>
      <Image src={p.src} alt={p.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-x-6 gap-y-1 bg-linear-to-t from-black/75 to-transparent p-4 pt-14 text-white">
        <span className="font-semibold">{p.caption}</span>
        <span className="text-[0.75rem] text-white/85">
          Photo:{" "}
          <a href={p.source} target="_blank" rel="noreferrer" className="underline underline-offset-2">
            {p.author}
          </a>
          ,{" "}
          <a href={p.licenceUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">
            {p.licence}
          </a>
          , via Wikimedia Commons
        </span>
      </figcaption>
    </figure>
  );
}

export function About() {
  return (
    <>
      <PageHero
        label="About us"
        title="A small studio with a long view."
        lede={
          <>
            A web and software development studio in {site.location.city}, {site.location.region}, since {site.founded}.
            Our clients are everywhere.
          </>
        }
      >
        <Button asChild size="lg">
          <Link href="/contact">
            Start a project <ArrowRight />
          </Link>
        </Button>
      </PageHero>

      {/* Where the studio is: two real photographs */}
      <section className="pt-(--gutter)" aria-label="Mandi, Himachal Pradesh">
        <div className="grid gap-(--gutter) lg:grid-cols-12">
          <Photo photo={photos.town} className="lg:col-span-7" sizes="(max-width: 1024px) 100vw, 58vw" priority />
          <Photo photo={photos.lake} className="lg:col-span-5" sizes="(max-width: 1024px) 100vw, 42vw" priority />
        </div>
      </section>

      {/* Our story */}
      <section className="on-paper section">
        <div className="wrap">
          <Label className="border-t pt-6">Our story</Label>
          <h2 className="text-headline mt-10 max-w-[25ch] text-balance md:mt-16">
            <WordReveal
              text="We started Cloveode because too much business software is built to be sold, not to be used."
              stagger={0.035}
              inView
            />
          </h2>
          <div className="mt-10 grid gap-x-8 gap-y-8 md:mt-14 lg:grid-cols-12">
            <p className="text-title max-w-[32ch] lg:col-span-5 lg:col-start-4">
              We wanted to build things properly: fast, secure, easy to maintain and genuinely useful to the people who
              rely on them every day.
            </p>
            <div className="text-copy space-y-5 text-muted-foreground lg:col-span-4 lg:col-start-9">
              <p>
                We’re a small, experienced team that cares deeply about well-engineered software, clear communication
                and long-term relationships.
              </p>
              <p>
                We work with businesses of all sizes — from ambitious startups to established companies — to help them
                build, improve and scale their digital products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="on-tint section">
        <div className="wrap grid gap-x-8 gap-y-14 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
            <Label className="mb-6">What we hold ourselves to</Label>
            <h2 className="text-headline max-w-[12ch] text-balance">
              <WordReveal text="Four values that guide everything we do." inView />
            </h2>
          </div>
          <ul className="lg:col-span-6">
            {values.map((v) => (
              <li key={v.title} className="border-t last:border-b">
                <Reveal amount={0.3} className="py-9 lg:py-14">
                  <h3 className="text-title">{v.title}</h3>
                  <p className="text-lede mt-4 max-w-[50ch] text-muted-foreground">{v.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* By the numbers */}
      <section className="on-paper section">
        <div className="wrap">
          <SectionHead label="By the numbers" title="Real work. Real relationships." />
          <dl className="mt-10 md:mt-14">
            {stats.map((st) => (
              <div key={st.label} className="grid items-end gap-x-8 gap-y-3 border-t py-6 last:border-b md:grid-cols-12">
                <dd className="text-display md:col-span-6">
                  <CountUp value={st.value} suffix={st.suffix} />
                </dd>
                <dt className="text-title md:col-span-3 md:pb-3">{st.label}</dt>
                <dd className="text-copy max-w-[32ch] text-muted-foreground md:col-span-3 md:pb-3">{st.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Where we work */}
      <section className="on-tint grid items-stretch lg:grid-cols-2">
        <Photo photo={photos.bridge} className="min-h-[30rem] lg:min-h-[34rem]" sizes="(max-width: 1024px) 100vw, 50vw" />
        <div className="flex flex-col justify-between gap-10 px-5 py-12 md:px-[2.8vw] lg:py-16">
          <Label>Where we work</Label>
          <div>
            <h2 className="text-headline max-w-[10ch]">
              <WordReveal text="Built for anywhere." inView />
            </h2>
            <p className="text-lede mt-10 max-w-[44ch] text-muted-foreground">
              We’re based in {site.location.city}, a small city in {site.location.region} where the Beas river meets the
              mountains. Quiet, focused, and a long way from the noise.
            </p>
            <p className="text-lede mt-5 max-w-[44ch] text-muted-foreground">
              Our clients are in India, the US, Europe and the Middle East. We work in your time zone for meetings and
              in ours for deep work, which tends to mean you wake up to progress.
            </p>
          </div>
        </div>
      </section>

      {/* Our approach */}
      <section className="on-paper section">
        <div className="wrap">
          <SectionHead label="Our approach" title="A small team, a bigger perspective." />
          <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 0.07} amount={0.3} className="border-t pt-5">
                <h3 className="text-title">{a.title}</h3>
                <p className="text-copy mt-3 max-w-[30ch] text-muted-foreground">{a.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Cta />
    </>
  );
}
