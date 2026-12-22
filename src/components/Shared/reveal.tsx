"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

/** Reveals children with a single, restrained rise when they enter the viewport. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as = "div",
  amount = 0.4,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "p" | "li";
  amount?: number;
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={`motion-still ${className}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1.2, delay, ease }}
    >
      {children}
    </Comp>
  );
}

/** Words rise out of a mask, one after another. On load for page titles, on scroll with `inView`. */
export function WordReveal({
  text,
  className = "",
  delay = 0,
  stagger = 0.06,
  inView = false,
  lastWord = "",
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  inView?: boolean;
  /** extra classes for the final word, e.g. the gradient */
  lastWord?: string;
}) {
  const words = text.split(" ");
  return (
    <motion.span
      className={className}
      initial="hidden"
      {...(inView ? { whileInView: "shown", viewport: { once: true, amount: 0.3 } } : { animate: "shown" })}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span key={i}>
          <span className="-mx-[0.06em] -mb-[0.22em] inline-block overflow-hidden px-[0.06em] pb-[0.22em] align-bottom">
            <motion.span
              className={`motion-still inline-block ${i === words.length - 1 ? lastWord : ""}`}
              variants={{ hidden: { y: "118%" }, shown: { y: "0%" } }}
              transition={{ duration: 1.3, ease }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </motion.span>
  );
}

/** Uncovers a picture from its lower edge up while it settles into place. The parent must be `relative`. */
export function Unveil({ children }: { children: ReactNode }) {
  return (
    // The outer box is what is watched: a fully clipped element never counts as in view.
    <motion.div className="absolute inset-0" initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.05 }}>
      <motion.div
        className="motion-still absolute inset-0 overflow-hidden"
        variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, shown: { clipPath: "inset(0% 0% 0% 0%)" } }}
        transition={{ duration: 1.4, ease }}
      >
        <motion.div
          className="motion-still absolute inset-0"
          variants={{ hidden: { scale: 1.18 }, shown: { scale: 1 } }}
          transition={{ duration: 1.8, ease }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
