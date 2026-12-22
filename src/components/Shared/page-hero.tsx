import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/Shared/section-head";
import { Model } from "@/components/Shared/Model";
import { Reveal, WordReveal } from "@/components/Shared/reveal";

/** Inner-page opener: a dark stage, the title across it, and optionally one of the chrome shapes behind. */
export function PageHero({
  label,
  title,
  lede,
  shape,
  children,
}: {
  label?: string;
  title: string;
  lede: ReactNode;
  /** a model in /public/3d */
  shape?: string;
  children?: ReactNode;
}) {
  return (
    <section className="on-tint relative isolate overflow-clip">
      {shape && (
        <Model
          name={shape}
          bleed={0.25}
          priority
          className="absolute! top-20 -right-[10vw] -z-10 w-[56vw] opacity-90 md:top-24 md:right-[3vw] md:w-[min(24vw,36svh)] md:opacity-100"
        />
      )}
      <div className={cn("wrap flex flex-col justify-end pt-32 pb-10 md:pb-12", shape ? "min-h-[min(68svh,38rem)]" : "md:pt-44")}>
        {label && <Label className="mb-6 text-foreground/75">{label}</Label>}
        <h1 className="text-page max-w-[18ch] text-balance">
          <WordReveal text={title} delay={0.1} />
        </h1>
        <div className="mt-8 grid gap-x-8 gap-y-6 border-t pt-6 md:mt-10 md:grid-cols-12">
          <Reveal as="p" delay={0.45} className="text-lede max-w-[42ch] md:col-span-6">
            {lede}
          </Reveal>
          {children && (
            <Reveal delay={0.55} className="md:col-span-6 md:justify-self-end">
              {children}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
