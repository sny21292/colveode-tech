import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Shared/reveal";

/** The small line that names a section: a dot of the accent, then the name in mono. */
export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-mono flex items-center gap-2.5 self-start text-muted-foreground", className)}>
      <span aria-hidden className="size-2 rounded-full bg-spot" />
      {children}
    </p>
  );
}

/** Section opener: the heading in one colour at the left, a supporting line at the right, level with its last line. */
export function SectionHead({
  label,
  title,
  tail,
  children,
  className,
}: {
  label?: string;
  title: string;
  /** one supporting sentence, set as body text beside the heading */
  tail?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      {label && <Label className="mb-5">{label}</Label>}
      <div className="grid items-end gap-x-8 gap-y-4 lg:grid-cols-12">
        <Reveal amount={0.3} className="lg:col-span-7">
          <h2 className="text-headline max-w-[20ch] text-balance">{title}</h2>
        </Reveal>
        {(tail || children) && (
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:pb-1.5">
            {tail && <p className="text-lede max-w-[40ch] text-muted-foreground">{tail}</p>}
            {children}
          </Reveal>
        )}
      </div>
    </div>
  );
}
