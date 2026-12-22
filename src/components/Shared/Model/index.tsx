"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * A 3D object. Shows its Blender render straight away, then swaps in the live,
 * animated version once it is near the screen. The render stays for visitors who
 * prefer reduced motion and for browsers without WebGL.
 */
export function Model({
  name,
  className,
  bleed = 0.2,
  spread,
  priority = false,
}: {
  /** file name in /public/3d, without the extension */
  name: string;
  className?: string;
  bleed?: number;
  spread?: MotionValue<number>;
  priority?: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const handle = useRef<{ dispose(): void } | null>(null);
  const [live, setLive] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = canvas.current;
    if (!el || reduced) return;
    let gone = false;
    const io = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        try {
          const { mount } = await import("./stage");
          const h = await mount(el, { name, bleed, spread: spread && (() => spread.get()) });
          if (gone) return h.dispose();
          handle.current = h;
          setLive(true);
        } catch {
          // No WebGL or the model failed to load: the poster is already on screen.
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => {
      gone = true;
      io.disconnect();
      handle.current?.dispose();
      handle.current = null;
      setLive(false);
    };
  }, [name, bleed, spread, reduced]);

  const shown = live && !reduced;
  return (
    <div aria-hidden className={cn("pointer-events-none relative aspect-square", className)}>
      <Image
        src={`/3d/${name}.webp`}
        alt=""
        fill
        sizes="(max-width: 768px) 90vw, 50vw"
        priority={priority}
        className={cn("object-contain transition-opacity duration-700", shown && "opacity-0")}
      />
      <canvas
        ref={canvas}
        className={cn("absolute max-w-none transition-opacity duration-700", shown ? "opacity-100" : "opacity-0")}
        style={{ inset: `${-bleed * 100}%`, width: `${100 + bleed * 200}%`, height: `${100 + bleed * 200}%` }}
      />
    </div>
  );
}
