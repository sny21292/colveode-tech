"use client";

import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { SectionHead } from "@/components/Shared/section-head";
import { TechList } from "@/components/Shared/tech-list";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";

/** The six services as rows. One is open at a time: it turns black and lays out what the service covers. */
export function ServicesPanel() {
  const [active, setActive] = useState(0);
  return (
    <section id="services" className="section">
      <div className="wrap">
        <SectionHead title="Six things we build, start to finish." tail="One team takes you from the first sketch to the thing your customers use, and stays on after launch." />
        <ul className="mt-8 border-t md:mt-12">
          {services.map((s, i) => {
            const open = i === active;
            return (
              <li key={s.slug} className={cn("border-b transition-colors duration-500", open ? "on-ink rounded-md border-transparent" : "hover:bg-card")}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`service-${i}`}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="flex w-full items-center gap-4 px-4 py-5 text-left md:gap-6 md:px-6 md:py-6"
                  >
                    <span className="text-mono w-6 shrink-0 text-muted-foreground">0{i + 1}</span>
                    <span className="text-[clamp(1.375rem,3vw,2.5rem)] leading-none font-semibold tracking-[-0.045em]">{s.title}</span>
                    <span className={cn("ml-auto hidden max-w-[38ch] text-right text-muted-foreground lg:block", open && "lg:invisible")}>
                      {s.short}
                    </span>
                    <span
                      className={cn(
                        "ml-auto grid size-10 shrink-0 place-items-center rounded-md transition-colors duration-500 lg:ml-0",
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
                    <div className="grid gap-x-8 gap-y-8 px-4 pt-2 pb-7 md:px-6 md:pb-9 lg:grid-cols-12 lg:pl-[4.5rem]">
                      <div className="lg:col-span-5">
                        <p className="text-title max-w-[30ch]">{s.lead}</p>
                        <Button asChild className="mt-6">
                          <Link href={`/services/${s.slug}`}>
                            Explore {s.title.toLowerCase()} <ArrowRight />
                          </Link>
                        </Button>
                      </div>
                      <ul className="lg:col-span-4">
                        {s.capabilities.map((c) => (
                          <li key={c} className="flex items-baseline gap-3 border-t py-2.5 first:border-t-0 first:pt-0">
                            <span aria-hidden className="size-1.5 shrink-0 -translate-y-0.5 rounded-full bg-spot" />
                            {c}
                          </li>
                        ))}
                      </ul>
                      <div className="lg:col-span-3">
                        <p className="mb-3 text-[0.75rem] font-semibold text-muted-foreground">Built with</p>
                        <TechList tech={s.stack.slice(0, 6)} />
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
