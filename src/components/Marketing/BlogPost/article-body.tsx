import type { ReactNode } from "react";
import Link from "next/link";
import type { BlogBlock } from "@/lib/domain/post";
import { linkify, slugify, type Segment } from "@/lib/blog";

/**
 * The imported posts use straight quotes; prose here takes typographic ones.
 * A quote opens after a space or bracket, or when it starts the run just before a letter; any other closes.
 */
export const typeset = (text: string) =>
  text
    .replace(/(^(?=["']\w)|[\s(])"/g, "$1“")
    .replace(/"/g, "”")
    .replace(/([\s(])'/g, "$1‘")
    .replace(/'/g, "’");

function Text({ segments }: { segments: Segment[] }) {
  return segments.map((s, i) =>
    typeof s === "string" ? (
      typeset(s)
    ) : (
      <Link
        key={i}
        href={s.href}
        className="font-medium underline decoration-spot decoration-2 underline-offset-4 hover:decoration-foreground"
      >
        {typeset(s.text)}
      </Link>
    ),
  );
}

/** The article body: section headings with ids, in-text links to our own pages, bullets grouped into lists. */
export function ArticleBody({ blocks }: { blocks: BlogBlock[] }) {
  const text = linkify(blocks);
  const out: ReactNode[] = [];
  let bullets: Segment[][] = [];
  const flush = (key: number) => {
    if (!bullets.length) return;
    out.push(
      <ul key={`ul-${key}`} className="mt-5 space-y-2.5">
        {bullets.map((segments, j) => (
          <li key={j} className="text-article flex gap-3.5">
            <span aria-hidden className="mt-[0.72em] size-1.5 shrink-0 rounded-full bg-spot" />
            <span>
              <Text segments={segments} />
            </span>
          </li>
        ))}
      </ul>,
    );
    bullets = [];
  };

  blocks.forEach((b, i) => {
    if (b.type === "bullet") {
      bullets.push(text[i]);
      return;
    }
    flush(i);
    if (b.type === "heading" && i === 0) return; // repeats the page title
    if (b.type === "heading" || b.type === "subheading") {
      out.push(
        <h2 key={i} id={slugify(b.text)} className="mt-12 scroll-mt-28 text-[clamp(1.375rem,1.9vw,1.75rem)] leading-[1.15] font-semibold tracking-[-0.035em] text-balance">
          {typeset(b.text)}
        </h2>,
      );
    } else if (b.type === "quote") {
      out.push(
        <blockquote key={i} className="text-lede my-8 rounded-md border border-l-4 border-l-spot bg-card px-5 py-5 font-medium md:px-6">
          {typeset(b.text)}
        </blockquote>,
      );
    } else {
      out.push(
        <p key={i} className="text-article mt-5">
          <Text segments={text[i]} />
        </p>,
      );
    }
  });
  flush(blocks.length);
  return <>{out}</>;
}
