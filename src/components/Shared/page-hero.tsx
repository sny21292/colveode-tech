import type { ReactNode } from "react";
import { Label } from "@/components/Shared/section-head";
import { Model } from "@/components/Shared/Model";

/** Inner-page opener: the title, and the chrome logo at the top right of every page that uses it. */
export function PageHero({
  label,
  title,
  lede,
  children,
}: {
  label?: string;
  title: string;
  lede: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="on-tint relative isolate overflow-clip">
      <Model
        name="mark"
        bleed={0.25}
        priority
        className="absolute! top-20 -right-[6vw] -z-10 w-[40vw] opacity-90 md:top-24 md:right-[3vw] md:w-[min(24vw,36svh)] md:opacity-100"
      />
      <div className="wrap flex min-h-[min(68svh,38rem)] flex-col justify-end pt-32 pb-10 md:pb-12">
        {label && <Label className="mb-6 text-foreground/75">{label}</Label>}
        <h1 className="rise text-page max-w-[18ch] text-balance">{title}</h1>
        <div className="mt-8 grid gap-x-8 gap-y-6 border-t pt-6 md:mt-10 md:grid-cols-12">
          <p className="rise text-lede max-w-[42ch] [animation-delay:0.15s] md:col-span-6">{lede}</p>
          {children && (
            <div className="rise [animation-delay:0.25s] md:col-span-6 md:justify-self-end">{children}</div>
          )}
        </div>
      </div>
    </section>
  );
}
