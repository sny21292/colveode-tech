import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** An endless sliding row. The second copy is hidden from screen readers. */
export function Marquee({
  children,
  className,
  seconds = 40,
  reverse = false,
}: {
  children: ReactNode;
  className?: string;
  seconds?: number;
  reverse?: boolean;
}) {
  return (
    <div className={cn("flex overflow-hidden select-none", className)}>
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1}
          className="marquee-track flex min-w-full shrink-0 items-center justify-around"
          style={{ "--marquee": `${seconds}s`, animationDirection: reverse ? "reverse" : undefined } as React.CSSProperties}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
