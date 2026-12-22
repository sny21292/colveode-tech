import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Marquee } from "@/components/Shared/marquee";
import { Model } from "@/components/Shared/Model";
import { Reveal } from "@/components/Shared/reveal";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

/** The closing call: the one panel filled with the accent, the chrome form sitting in it. */
export function Cta() {
  return (
    <section className="on-lava relative isolate">
      <Model
        name="mark"
        bleed={0.25}
        className="absolute! -top-[14%] -right-[34vw] -z-10 w-[104vw] md:top-1/2 md:right-[3vw] md:w-[min(36vw,28rem)] md:-translate-y-1/2"
      />
      <div className="wrap flex min-h-[24rem] flex-col justify-between gap-16 py-6 md:min-h-[28rem] md:py-8">
        <p className="chip self-start border-transparent bg-[#0a0a0a] text-white">
          <span aria-hidden className="size-2 rounded-full bg-[#4ade80]" />
          Available for new projects
        </p>
        <Reveal amount={0.3}>
          <h2 className="text-display max-w-[14ch] text-balance">Have something to build? Tell us about it.</h2>
          <div className="mt-8 flex flex-wrap gap-2">
            <Button asChild size="lg" variant="solid">
              <Link href="/contact">
                Start a project <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-transparent bg-white hover:bg-white/85">
              <a href={`mailto:${site.email}`}>
                {site.email} <ArrowUpRight />
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
      <Marquee seconds={36} className="border-t py-3" >
        {["Websites", "Online stores", "Blockchain", "Custom software", "SEO", "Integrations"].map((w) => (
          <span key={w} className="flex items-center gap-6 pr-6 text-[0.875rem] font-semibold">
            {w}
            <span aria-hidden className="size-1.5 rounded-full bg-[#0a0a0a]" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
