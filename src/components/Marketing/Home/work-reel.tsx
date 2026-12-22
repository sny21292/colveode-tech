"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SectionHead } from "@/components/Shared/section-head";
import { Button } from "@/components/ui/button";
import { featuredProjects, projects } from "@/data/projects";
import type { Project } from "@/lib/domain/project";

const shown = featuredProjects.slice(0, 5);
const total = String(shown.length).padStart(2, "0");

/** rendered by brand-source/blender/build_laptop.py: a laptop with a dark screen and things from the client’s trade */
const picture = (p: Project) => `/work/laptop/${p.slug}.webp`;
const RATIO = 2400 / 1040;
/** the laptop screen’s corners in that picture, as fractions of it (the script prints these): top-left, top-right, bottom-right, bottom-left */
const SCREEN = [
  [0.5507, 0.0851],
  [0.874, 0.1178],
  [0.8552, 0.6236],
  [0.5349, 0.5499],
];
/** the flat page that gets laid onto the screen, 16:10 like the screen */
const PAGE = { w: 800, h: 500 };

/** CSS matrix that maps a w × h rectangle at the origin onto four points: solves the eight unknowns of a projective transform. */
function projection(w: number, h: number, to: number[][]) {
  const from = [
    [0, 0],
    [w, 0],
    [w, h],
    [0, h],
  ];
  const m: number[][] = [];
  from.forEach(([x, y], i) => {
    const [u, v] = to[i];
    m.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u]);
    m.push([0, 0, 0, x, y, 1, -v * x, -v * y, v]);
  });
  for (let c = 0; c < 8; c++) {
    let p = c;
    for (let r = c + 1; r < 8; r++) if (Math.abs(m[r][c]) > Math.abs(m[p][c])) p = r;
    [m[c], m[p]] = [m[p], m[c]];
    for (let r = 0; r < 8; r++) {
      if (r === c) continue;
      const f = m[r][c] / m[c][c];
      for (let k = c; k < 9; k++) m[r][k] -= f * m[c][k];
    }
  }
  const [a, b, c, d, e, f, g, i] = m.map((row, n) => row[8] / row[n]);
  return `matrix3d(${a},${d},0,${g},${b},${e},0,${i},0,0,1,0,${c},${f},0,1)`;
}

/** The client’s pages playing on the laptop’s screen, one sliding up after another. */
function Screen({ project: p, matrix }: { project: Project; matrix: string }) {
  const pages = [p.image, ...(p.gallery ?? [])].filter((s): s is string => !!s);
  const [at, setAt] = useState(0);
  const still = useReducedMotion();
  useEffect(() => {
    if (still || pages.length < 2) return;
    const t = setInterval(() => setAt((n) => (n + 1) % pages.length), 2800);
    return () => clearInterval(t);
  }, [still, pages.length]);
  return (
    <div className="absolute top-0 left-0 origin-top-left overflow-hidden bg-[#0b0b0c]" style={{ width: PAGE.w, height: PAGE.h, transform: matrix }}>
      <div className="motion-still h-full transition-transform duration-900 ease-soft" style={{ transform: `translateY(${-at * 100}%)` }}>
        {pages.map((src, n) => (
          <div key={src} className="relative h-full">
            <Image src={src} alt="" fill sizes="800px" priority={n === 0} className="object-cover object-top" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** The studio shot filling its box, with the live screen laid over the laptop. `index` picks which project’s shot and pages show. */
function Stage({ items, index, className }: { items: Project[]; index: number; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  // the picture’s size and offset inside the box, and the matrix that lays the page on its screen
  const [fit, setFit] = useState<{ w: number; h: number; top: number; matrix: string } | null>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => {
      const { clientWidth: bw, clientHeight: bh } = el;
      // cover the box, keeping the picture’s right edge (where the laptop is) in view
      const w = Math.max(bw, bh * RATIO);
      const h = w / RATIO;
      setFit({ w, h, top: (bh - h) / 2, matrix: projection(PAGE.w, PAGE.h, SCREEN.map(([x, y]) => [x * w, y * h])) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const p = items[index];
  return (
    <div ref={box} className={`relative overflow-hidden bg-white ${className ?? ""}`}>
      <div className="absolute right-0" style={fit ? { width: fit.w, height: fit.h, top: fit.top } : { inset: 0 }}>
        {items.map((item, i) => (
          <Image
            key={item.slug}
            src={picture(item)}
            alt={i === index ? `${item.client}: a laptop showing the site` : ""}
            fill
            sizes="(max-width: 1024px) 180vw, 90vw"
            priority={i === 0}
            className={`object-cover object-right transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        {fit && (
          <AnimatePresence initial={false}>
            <motion.div
              key={p.slug}
              className="motion-still absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Screen project={p} matrix={fit.matrix} />
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

function Facts({ project: p }: { project: Project }) {
  return (
    <>
      <p className="chip">{p.category}</p>
      <h3 className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.045em] text-balance">{p.client}</h3>
      <p className="mt-3 max-w-[36ch] text-muted-foreground">{p.summary}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Button asChild>
          <Link href={`/work/${p.slug}`}>
            View project <ArrowRight />
          </Link>
        </Button>
        {p.link && (
          <Button asChild variant="outline">
            <a href={p.link} target="_blank" rel="noopener noreferrer">
              Live site <ArrowUpRight />
            </a>
          </Button>
        )}
      </div>
    </>
  );
}

/**
 * Selected work on one laptop. On large screens the section pins and scrolling swaps
 * the project: its pages play on the screen and its objects change around the laptop.
 * On small screens the projects are stacked, each with its own laptop.
 */
export function WorkReel() {
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setIndex(Math.min(shown.length - 1, Math.floor(v * shown.length))));
  const p = shown[index];

  return (
    <section ref={ref} className="pin:h-[360vh]">
      <div className="wrap pin:sticky pin:top-0 pin:flex pin:h-svh pin:flex-col pin:justify-center py-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead className="min-w-[min(100%,34rem)] flex-1" title="Selected work." tail={`Five of the ${projects.length} projects we’ve shipped.`} />
          <Button asChild variant="outline">
            <Link href="/work">
              All projects <ArrowRight />
            </Link>
          </Button>
        </div>

        {/* small screens: one after another */}
        <ol className="mt-8 grid gap-10 pin:hidden">
          {shown.map((item) => (
            <li key={item.slug}>
              <Stage items={[item]} index={0} className="aspect-[4/3] rounded-md border" />
              <div className="mt-5">
                <Facts project={item} />
              </div>
            </li>
          ))}
        </ol>

        {/* large screens: a white card; the studio shot’s white floor runs into it, so there is no picture edge */}
        <div className="mt-6 hidden grid-cols-12 items-stretch overflow-hidden rounded-md border bg-white pin:grid">
          <div className="col-span-4 flex flex-col justify-center p-8 xl:p-10">
            <p className="text-mono mb-6 text-muted-foreground tabular-nums">
              {String(index + 1).padStart(2, "0")} / {total}
            </p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={p.slug}
                className="motion-still"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <Facts project={p} />
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 flex max-w-64 gap-1.5" aria-hidden>
              {shown.map((item, i) => (
                <span key={item.slug} className={`h-1 flex-1 rounded-md transition-colors duration-500 ${i <= index ? "bg-spot" : "bg-secondary"}`} />
              ))}
            </div>
          </div>
          <Stage items={shown} index={index} className="col-span-8 h-[min(60svh,36rem)]" />
        </div>
      </div>
    </section>
  );
}
