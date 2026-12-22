"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { useId, useState, type CSSProperties } from "react";
import { process } from "@/data/process";
import { Reveal } from "@/components/Shared/reveal";
import { SectionHead } from "@/components/Shared/section-head";
import { cn } from "@/lib/utils";

/** One object per stage, rendered by brand-source/blender/build_stages.py: compass, magnifier, blocks, rocket. */
const OBJECT = (i: number) => `/process/stage-${i + 1}.webp`;

// Open and shut panel widths (flex-grow 5 : 1 : 1 : 1, three 0.5rem gaps). Fixed lengths, so nothing re-wraps while a panel is still widening.
const WIDTHS = {
  "--open": "calc((100cqw - 1.5rem) * 0.625)",
  "--shut": "calc((100cqw - 1.5rem) * 0.125)",
} as CSSProperties;

const rise: Variants = {
  hidden: { opacity: 0, y: 14, transition: { duration: 0.15 } },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const TITLE = "text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight font-semibold tracking-[-0.045em]";

type Stage = (typeof process)[number];

function Steps({ steps, detailed }: { steps: Stage["steps"]; detailed: boolean }) {
  return (
    <ul className="border-t">
      {steps.map((sub) => (
        <motion.li key={sub.title} variants={rise} className="motion-still border-b py-2.5 text-[0.875rem] font-semibold">
          {sub.title}
          {detailed && <span className="block font-medium text-muted-foreground">{sub.text}</span>}
        </motion.li>
      ))}
    </ul>
  );
}

/** Four panels in a row that open sideways: the active one turns black and lays out its stage, the rest wait as slim strips. */
export function Process({ detailed = false }: { detailed?: boolean }) {
  const [active, setActive] = useState(0);
  const id = useId();
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead title="How a project runs." tail="Four stages. You see working software early and often, and nothing is a surprise at the end." />

        <div className="@container mt-14 hidden lg:block" style={WIDTHS}>
          <ol className={cn("flex gap-2", detailed ? "h-[clamp(35rem,70svh,38rem)]" : "h-[clamp(30rem,62svh,34rem)]")}>
            {process.map((step, i) => {
              const on = i === active;
              return (
                <li
                  key={step.title}
                  className={cn(
                    "relative min-w-0 overflow-hidden transition-[flex-grow] duration-600 ease-soft motion-reduce:transition-none",
                    on ? "on-ink flex-[5_1_0%]" : "flex-[1_1_0%] bg-card",
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`${id}-${i}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="absolute inset-0 focus-visible:-outline-offset-4"
                  >
                    <span className="sr-only">
                      0{i + 1} {step.title}
                    </span>
                  </button>
                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute top-4 left-4 origin-top-left text-[clamp(4.5rem,7vw,6.5rem)] leading-none font-semibold tracking-[-0.045em] transition-transform duration-600 ease-soft motion-reduce:transition-none",
                      on ? "scale-100" : "scale-[0.42]",
                    )}
                  >
                    0{i + 1}
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "text-title pointer-events-none absolute top-20 left-4 [writing-mode:vertical-rl] transition-opacity duration-300",
                      on ? "opacity-0" : "opacity-100 delay-300",
                    )}
                  >
                    {step.title}
                  </span>
                  {/* one object per panel, scaled rather than resized so nothing re-lays out while the panel moves; it must not take the pointer from the button under it */}
                  <div
                    className={cn(
                      "pointer-events-none absolute bottom-4 left-[calc(var(--shut)*0.1)] w-[calc(var(--open)*0.4)] origin-bottom-left transition-transform duration-900 ease-soft motion-reduce:transition-none",
                      on ? "translate-x-2 scale-100" : "scale-[0.4]",
                    )}
                  >
                    {/* the open panel’s object bobs gently; the shut ones rest */}
                    <div className={cn("relative aspect-square", on && "animate-[drift_5s_ease-in-out_infinite]")}>
                      <Image src={OBJECT(i)} alt="" fill sizes="(max-width: 1024px) 30vw, 24vw" className="object-contain" />
                    </div>
                  </div>
                  {/* visibility is plain CSS so reduced motion, which shows every motion-still at rest, cannot reveal a shut panel */}
                  <motion.div
                    id={`${id}-${i}`}
                    initial={false}
                    animate={on ? "shown" : "hidden"}
                    transition={{ staggerChildren: 0.07, delayChildren: on ? 0.25 : 0 }}
                    className={cn(
                      "absolute inset-y-0 left-0 z-10 flex w-(--open) flex-col justify-between py-6 pr-6 pl-[calc(var(--open)*0.44)] transition-[opacity,visibility] duration-300",
                      on ? "opacity-100" : "pointer-events-none invisible opacity-0",
                    )}
                  >
                    <div>
                      <motion.h3 variants={rise} className={cn("motion-still", TITLE)}>
                        {step.title}
                      </motion.h3>
                      <motion.p variants={rise} className="motion-still mt-3 max-w-[38ch] text-muted-foreground">
                        {step.text}
                      </motion.p>
                    </div>
                    <Steps steps={step.steps} detailed={detailed} />
                  </motion.div>
                </li>
              );
            })}
          </ol>
          <div aria-hidden className="relative mt-3 h-0.5 bg-border">
            <span
              className="absolute inset-y-0 left-0 w-(--open) bg-spot transition-transform duration-600 ease-soft motion-reduce:transition-none"
              style={{ transform: `translateX(calc(${active} * (var(--shut) + 0.5rem)))` }}
            />
          </div>
        </div>

        <ol className="mt-10 grid gap-2 md:grid-cols-2 lg:hidden">
          {process.map((step, i) => (
            <Reveal as="li" key={step.title} amount={0.2} className="overflow-hidden bg-card p-5">
              <div className="flex items-start justify-between">
                <span aria-hidden className="text-[3.5rem] leading-none font-semibold tracking-[-0.045em]">
                  0{i + 1}
                </span>
                <span className="relative block size-28">
                  <Image src={OBJECT(i)} alt="" fill sizes="112px" className="object-contain" />
                </span>
              </div>
              <h3 className={cn("mt-4", TITLE)}>{step.title}</h3>
              <p className="mt-3 text-muted-foreground">{step.text}</p>
              <div className="mt-5">
                <Steps steps={step.steps} detailed={detailed} />
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
