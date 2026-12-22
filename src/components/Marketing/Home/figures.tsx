import {
  siNextdotjs, siReact, siNodedotjs, siLaravel, siTypescript, siPostgresql, siDocker,
  siVercel, siGraphql, siTailwindcss,
  siShopify, siWoocommerce, siStripe, siEthereum, siSolidity, siSolana, siWordpress,
  siMongodb, siRedis, siFigma,
} from "simple-icons";
import { site } from "@/data/site";
import { CountUp } from "@/components/Shared/count-up";
import { Marquee } from "@/components/Shared/marquee";
import { Reveal } from "@/components/Shared/reveal";
import { SectionHead } from "@/components/Shared/section-head";

const tech = [
  ["Next.js", siNextdotjs], ["React", siReact], ["Node.js", siNodedotjs], ["Laravel", siLaravel],
  ["TypeScript", siTypescript], ["PostgreSQL", siPostgresql], ["Docker", siDocker], ["Vercel", siVercel],
  ["GraphQL", siGraphql], ["Tailwind CSS", siTailwindcss], ["Shopify", siShopify], ["WooCommerce", siWoocommerce],
  ["Stripe", siStripe], ["Ethereum", siEthereum], ["Solidity", siSolidity], ["Solana", siSolana],
  ["WordPress", siWordpress], ["MongoDB", siMongodb], ["Redis", siRedis], ["Figma", siFigma],
] as const;

/** The track record and the toolset, in one raised panel. */
export function Figures() {
  const f = site.figures;
  const stats = [
    { label: "Projects shipped", value: f.projects, suffix: "+", text: "Marketing sites, stores, platforms and plugins." },
    { label: "Clients", value: f.clients, suffix: "", text: "In finance, healthcare, e-commerce, logistics and technology." },
    { label: "Years combined", value: f.yearsExperience, suffix: "+", text: "Of engineering experience across the team." },
  ];
  return (
    <section className="on-ink section">
      <div className="wrap">
        <SectionHead title={`The numbers since ${site.founded}.`} tail="And the tools we build with, chosen so your own team can hire for them and maintain what we hand over." />
        <dl className="mt-8 grid gap-2 md:mt-10 md:grid-cols-3">
          {stats.map((st, i) => (
            <Reveal key={st.label} amount={0.3} delay={i * 0.08} className="flex flex-col rounded-2xl bg-card p-5 md:p-6">
              <dt className="text-[0.75rem] font-semibold text-muted-foreground">{st.label}</dt>
              <dd className="mt-8 text-[clamp(3rem,5vw,4.5rem)] leading-none font-semibold tracking-[-0.045em]">
                <CountUp value={st.value} suffix={st.suffix} />
              </dd>
              <dd className="mt-3 max-w-[30ch] text-muted-foreground">{st.text}</dd>
            </Reveal>
          ))}
        </dl>
        <div className="mt-2 overflow-hidden rounded-2xl bg-card py-5" aria-label="Technologies we work with">
          <p className="px-5 text-[0.75rem] font-semibold text-muted-foreground md:px-6">Tools your team can hire for and maintain</p>
          <Marquee seconds={60} className="mt-4">
            {tech.map(([name, icon]) => (
              <span key={name} className="chip mr-1.5 h-10 gap-2 border-transparent bg-secondary px-4">
                <svg viewBox="0 0 24 24" aria-hidden className="size-4 shrink-0" fill="currentColor">
                  <path d={icon.path} />
                </svg>
                {name}
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
