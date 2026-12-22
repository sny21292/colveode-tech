"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Marquee } from "@/components/Shared/marquee";
import { Reveal } from "@/components/Shared/reveal";
import { Button } from "@/components/ui/button";
import { featuredProjects } from "@/data/projects";
import { site } from "@/data/site";

const shots = featuredProjects.filter((p) => p.image).map((p) => p.image!);
const rows = [shots.slice(0, 5), shots.slice(5, 10), shots.slice(10, 15)];
const clients = featuredProjects;

const mask = {
  maskImage: "url(/brand/logo-mark-480.png)",
  maskSize: "contain",
  maskRepeat: "no-repeat",
  maskPosition: "center",
  WebkitMaskImage: "url(/brand/logo-mark-480.png)",
  WebkitMaskSize: "contain",
  WebkitMaskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
} as const;

const CODE = [
  [
    "export default async function Page({ params }: Props) {",
    "  const { slug } = await params;",
    "  const product = await getProduct(slug);",
    "  if (!product) notFound();",
    "",
    "  return (",
    "    <ProductLayout product={product}>",
    "      <Gallery images={product.images} priority />",
    "      <BuyBox variants={product.variants} />",
    "    </ProductLayout>",
    "  );",
    "}",
    "",
    "export async function generateStaticParams() {",
    "  const products = await getAllProducts();",
    "  return products.map((p) => ({ slug: p.slug }));",
    "}",
    "",
    "export const revalidate = 3600;",
  ],
  [
    "function checkout(uint256 orderId) external payable {",
    "  Order storage order = orders[orderId];",
    "  require(msg.value == order.total, \"wrong amount\");",
    "  order.paid = true;",
    "  emit OrderPaid(orderId, msg.sender);",
    "}",
    "",
    "const cart = await shopify.cart.addLines(cartId, [",
    "  { merchandiseId: variant.id, quantity: 1 },",
    "]);",
    "",
    "await db.insert(enquiries).values({",
    "  name, email, message,",
    "  receivedAt: new Date(),",
    "});",
    "",
    "await resend.emails.send({",
    "  to: site.email,",
    "  subject: `New enquiry from ${name}`,",
    "});",
  ],
];

const LINE = 28; // px, one row of code

/**
 * The hero’s ground: two columns of code that type themselves in. Whichever row the
 * pointer is level with lights up in the accent.
 */
function CodeGround() {
  const ref = useRef<HTMLDivElement>(null);
  const [row, setRow] = useState(-1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      const top = el.getBoundingClientRect().top;
      setRow(Math.floor((e.clientY - top) / LINE));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="absolute inset-x-0 top-[34%] bottom-[22%] -z-10 hidden justify-between overflow-hidden px-[clamp(1.25rem,2.8vw,2.5rem)] font-mono text-[0.8125rem] font-normal tracking-normal [mask-image:linear-gradient(to_right,black,transparent_34%,transparent_66%,black)] md:flex"
    >
      {CODE.map((lines, c) => (
        <pre key={c} className={c ? "text-right" : ""}>
          {lines.map((line, i) => (
            <span
              key={i}
              className={`block transition-colors duration-200 ${i === row ? "text-spot" : "text-foreground/25"}`}
              style={{ height: LINE, lineHeight: `${LINE}px` }}
            >
              <span
                className="inline-block animate-[typing_var(--t)_steps(var(--n))_both] overflow-hidden align-top whitespace-pre"
                style={{ "--n": Math.max(1, line.length), "--t": `${line.length * 28}ms`, animationDelay: `${400 + i * 260}ms` } as React.CSSProperties}
              >
                {line || " "}
              </span>
            </span>
          ))}
        </pre>
      ))}
    </div>
  );
}

/** a fact pinned beside the logo shape */
function Tag({ children, className, delay }: { children: React.ReactNode; className: string; delay: number }) {
  return (
    <motion.p
      className={`motion-still absolute hidden items-center gap-2.5 rounded-md border bg-card py-2 pr-4 pl-2 text-[0.8125rem] font-semibold whitespace-nowrap shadow-[0_0.75rem_2rem_-1rem_rgb(0_0_0/0.35)] md:flex ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ animation: `drift ${5 + delay * 2}s ease-in-out ${delay}s infinite` }}
    >
      {children}
    </motion.p>
  );
}

const num = "grid h-7 min-w-7 place-items-center rounded-md bg-foreground px-2 text-background tabular-nums";

/** The headline, and under it our own work playing inside the shape of the logo. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.45]);
  const fade = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  return (
    <section ref={ref} className="relative isolate flex min-h-svh flex-col overflow-clip pt-28 md:pt-32">
      <CodeGround />

      <motion.div style={{ opacity: fade }} className="motion-still wrap text-center">
        <motion.h1
          className="motion-still text-display"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="block">You bring the idea.</span> We build the software,{" "}
          <span className="text-spot">beautifully.</span>
        </motion.h1>
      </motion.div>

      <div className="flex flex-1 items-center justify-center py-6 md:py-6">
        <motion.div style={{ scale }} className="motion-still relative w-[min(84vw,60svh)] md:w-[min(44vw,52svh)]">
          {/* a faint shadow in the logo’s colour, so the shape’s edge holds against the ground */}
          <div className="drop-shadow-[0_0.25rem_0.6rem_rgb(255_79_94/0.22)]">
          <motion.div
            className="motion-still relative aspect-[480/379]"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={mask}
          >
            <div aria-hidden className="absolute inset-0 grid grid-rows-3 gap-1.5 bg-spot">
              {rows.map((row, r) => (
                <Marquee key={r} seconds={38 + r * 8} reverse={r === 1} className="h-full">
                  {row.map((src) => (
                    <span key={src} className="relative mr-1.5 block aspect-[16/10] h-full overflow-hidden">
                      <Image src={src} alt="" fill sizes="20vw" priority className="object-cover object-top" />
                    </span>
                  ))}
                </Marquee>
              ))}
            </div>
          </motion.div>
          </div>

          <Tag className="top-[6%] -left-[20%]" delay={0.7}>
            <span className={num}>{site.figures.projects}+</span> projects shipped
          </Tag>
          <Tag className="top-[40%] -right-[24%]" delay={0.9}>
            <span className={num}>{site.figures.clients}</span> clients served
          </Tag>
          <Tag className="bottom-[2%] left-[34%]" delay={1.1}>
            <span className="ml-1.5 size-2 rounded-full bg-[#16a34a]" /> Available for new projects
          </Tag>
        </motion.div>
      </div>

      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-6 pb-6">
        <Reveal amount={0} delay={0.5}>
          <p className="text-lede max-w-[34ch]">
            Websites, Shopify and WooCommerce stores, blockchain and custom software.{" "}
            <span className="text-muted-foreground">From Mandi, India, for clients everywhere.</span>
          </p>
        </Reveal>
        <Reveal amount={0} delay={0.6} className="flex flex-wrap gap-2">
          <Button asChild size="lg">
            <Link href="/contact">
              Start a project <ArrowUpRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="solid">
            <Link href="/work">
              See the work <ArrowRight />
            </Link>
          </Button>
        </Reveal>
      </div>

      {/* who we’ve built for: a fixed label, then each client as a numbered cell (text only: the pictures are in the logo above) */}
      <div className="flex items-stretch border-y bg-card" aria-label="Some of the companies we’ve built for">
        <p className="z-10 flex shrink-0 flex-col justify-center bg-foreground px-4 py-3 text-background md:px-6">
          <span className="text-[1.375rem] leading-none font-semibold tracking-[-0.03em]">{site.figures.clients}</span>
          <span className="text-mono mt-1 opacity-70">clients since {site.founded}</span>
        </p>
        <Marquee seconds={70} className="min-w-0 flex-1 [mask-image:linear-gradient(to_right,transparent,black_4rem,black_calc(100%-6rem),transparent)]">
          {clients.map((c, i) => (
            <span key={c.slug} className="flex h-full items-center gap-4 border-r py-3 pr-7 pl-5 whitespace-nowrap">
              <span className="text-mono text-spot">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="block text-[0.9375rem] leading-tight font-bold tracking-[-0.02em]">{c.client}</span>
                <span className="text-mono block text-muted-foreground">{c.category}</span>
              </span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
