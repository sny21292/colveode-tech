"use client";

import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { TechList } from "@/components/Shared/tech-list";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";

const COUNT = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"][services.length] ?? String(services.length);
/** the same condition as the `tall:` variant in globals.css: room to hold the whole list on screen */
const TALL = "(min-width: 64rem) and (min-height: 46rem)";

/**
 * The services as rows, one open at a time, opened in turn by scrolling. On screens tall
 * enough to hold the whole list the section pins while that happens. On shorter wide
 * screens it scrolls normally and the open row follows the reader down the list; a
 * click jumps to that row either way. On phones scrolling opens nothing: a tap opens
 * or closes a row, and the open row shows only its summary.
 */
export function ServicesPanel() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const tall = window.matchMedia(TALL);
    const lg = window.matchMedia("(min-width: 64rem)");
    const sync = () => {
      setPinned(tall.matches);
      setWide(lg.matches);
    };
    sync();
    tall.addEventListener("change", sync);
    lg.addEventListener("change", sync);
    return () => {
      tall.removeEventListener("change", sync);
      lg.removeEventListener("change", sync);
    };
  }, []);

  // pinned: the whole stretch the section stays stuck for. Not pinned: while the list crosses the middle of the screen.
  const stuck = useScroll({ target: ref, offset: ["start start", "end end"] }).scrollYProgress;
  const passing = useScroll({ target: ref, offset: ["start 0.45", "end 0.8"] }).scrollYProgress;
  const step = (v: number) => setActive(Math.max(0, Math.min(services.length - 1, Math.floor(v * services.length))));
  useMotionValueEvent(stuck, "change", (v) => pinned && step(v));
  useMotionValueEvent(passing, "change", (v) => wide && !pinned && step(v));

  const pick = (i: number) => {
    const el = ref.current;
    if (!el) return;
    if (!wide) return setActive(i === active ? -1 : i);
    setActive(i);
    // scroll to the middle of that row’s share of the stretch, using the same start and end as the progress above
    const top = el.getBoundingClientRect().top + window.scrollY;
    const vh = window.innerHeight;
    const [from, to] = pinned ? [top, top + el.offsetHeight - vh] : [top - 0.45 * vh, top + el.offsetHeight - 0.8 * vh];
    window.scrollTo({ top: from + ((i + 0.5) / services.length) * (to - from), behavior: "smooth" });
  };

  return (
    <section ref={ref} id="services" style={{ "--rows": services.length } as React.CSSProperties} className="tall:h-[calc(100svh+var(--rows)*38vh)]">
      <div className="wrap section tall:sticky tall:top-0 tall:flex tall:h-svh tall:flex-col tall:justify-center tall:py-0 tall:pt-24">
        <div className="grid items-end gap-x-8 gap-y-4 lg:grid-cols-12">
          <h2 className="text-headline text-balance lg:col-span-7 tall:text-[clamp(1.75rem,2.6vw,2.25rem)]">
            {COUNT} things we build, start to finish.
          </h2>
          <p className="text-lede max-w-[40ch] text-muted-foreground lg:col-span-4 lg:col-start-9 tall:text-[0.9375rem]">
            One team takes you from the first sketch to the thing your customers use, and stays on after launch.
          </p>
        </div>
        <ul className="mt-8 border-t tall:mt-4">
          {services.map((s, i) => {
            const open = i === active;
            return (
              <li key={s.slug} className={cn("border-b transition-colors duration-500", open ? "on-ink rounded-md border-transparent" : "hover:bg-card")}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`service-${i}`}
                    onClick={() => pick(i)}
                    className="flex w-full items-center gap-4 px-4 py-4 text-left md:gap-6 md:px-6 tall:py-2"
                  >
                    <span className="text-mono w-6 shrink-0 text-muted-foreground">0{i + 1}</span>
                    <span className="text-[clamp(1.25rem,2.2vw,1.75rem)] leading-none font-bold tall:text-[clamp(1.125rem,1.7vw,1.5rem)] tracking-[-0.03em]">{s.title}</span>
                    <span className={cn("ml-auto hidden max-w-[60ch] text-right text-[0.875rem] text-muted-foreground lg:block", open && "lg:invisible")}>
                      {s.short}
                    </span>
                    <span
                      className={cn(
                        "ml-auto grid size-9 shrink-0 place-items-center rounded-md tall:size-8 transition-colors duration-500 lg:ml-0",
                        open ? "bg-spot text-[#0a0a0a]" : "bg-secondary",
                      )}
                    >
                      <Plus className={cn("size-4 transition-transform duration-500 ease-soft", open && "rotate-45")} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`service-${i}`}
                  inert={!open}
                  className={cn("grid transition-[grid-template-rows] duration-500 ease-soft", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-x-8 gap-y-6 px-4 pt-1 pb-6 md:px-6 lg:grid-cols-12 lg:pl-[4.5rem] tall:pb-5">
                      <div className="lg:col-span-4">
                        <p className="max-w-[40ch] font-semibold">{s.lead}</p>
                        <Button asChild className="mt-5 tall:mt-4">
                          <Link href={`/services/${s.slug}`}>
                            Explore this service <ArrowRight />
                          </Link>
                        </Button>
                      </div>
                      <ul className="hidden content-start gap-x-6 text-[0.9375rem] lg:col-span-5 lg:grid lg:grid-cols-2">
                        {s.capabilities.map((c) => (
                          <li key={c} className="flex items-baseline gap-2.5 border-t py-2 tall:py-1.5">
                            <span aria-hidden className="size-1.5 shrink-0 -translate-y-0.5 rounded-full bg-spot" />
                            {c}
                          </li>
                        ))}
                      </ul>
                      <div className="hidden lg:col-span-3 lg:block">
                        <p className="mb-3 text-[0.75rem] font-semibold text-muted-foreground">Built with</p>
                        <TechList tech={s.stack.slice(0, 4)} />
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
