import { posts } from "@/data/blog";
import type { BlogBlock, Post } from "@/lib/domain/post";

/** Reading helpers for the blog: contents list, read time, related posts, and links from article text to our own pages. */

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function readMinutes(post: Post) {
  const words = post.body.reduce((n, b) => n + b.text.split(/\s+/).length, 0);
  return Math.max(1, Math.round(words / 220));
}

/** The article's sections. An opening `heading` only repeats the page title, so it is left out. */
export function tableOfContents(post: Post) {
  return post.body
    .filter((b, i) => b.type === "subheading" || (b.type === "heading" && i > 0))
    .map((b) => ({ id: slugify(b.text), text: b.text }));
}

/** Same category first, then the rest in their listed order. */
export function relatedPosts(post: Post, count = 3) {
  const others = posts.filter((p) => p.slug !== post.slug);
  return [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, count);
}

/** Phrases in an article that one of our own pages is about. */
const LINKS: { pattern: RegExp; href: string }[] = [
  { pattern: /\bweb development\b/i, href: "/services/web-development" },
  { pattern: /\b(e-?commerce|online stores?|Shopify|WooCommerce)\b/i, href: "/services/e-commerce-solutions" },
  { pattern: /\b(blockchain|smart contracts?|dApps?)\b/i, href: "/services/blockchain-development" },
  { pattern: /\b(custom software|SaaS)\b/i, href: "/services/custom-software-development" },
  { pattern: /\b(AI|artificial intelligence|machine learning|chatbots?)\b/, href: "/services/ai-integration" },
  { pattern: /\b(SEO|search engine optimi[sz]ation|Core Web Vitals)\b/i, href: "/services/seo-services" },
  { pattern: /\b(APIs?|integrations?)\b/i, href: "/services/software-integrations-consulting" },
  { pattern: /\b(case stud(?:y|ies)|portfolio)\b/i, href: "/work" },
];

export type Segment = string | { text: string; href: string };

/**
 * Splits each block's text into plain runs and links. Each page is linked once per
 * article, at its first mention in a paragraph or bullet, and at most twice per block,
 * so the text stays readable rather than turning into a wall of links.
 */
export function linkify(blocks: BlogBlock[]): Segment[][] {
  const used = new Set<string>();
  return blocks.map((block) => {
    if (block.type !== "para" && block.type !== "bullet") return [block.text];
    const out: Segment[] = [];
    let rest = block.text;
    for (let made = 0; made < 2; made++) {
      let first: { index: number; text: string; href: string } | undefined;
      for (const { pattern, href } of LINKS) {
        if (used.has(href)) continue;
        const m = pattern.exec(rest);
        if (m && (!first || m.index < first.index)) first = { index: m.index, text: m[0], href };
      }
      if (!first) break;
      used.add(first.href);
      if (first.index) out.push(rest.slice(0, first.index));
      out.push({ text: first.text, href: first.href });
      rest = rest.slice(first.index + first.text.length);
    }
    if (rest) out.push(rest);
    return out;
  });
}

/** The service pages an article links to, for the "related services" list beside it. */
export function linkedPages(blocks: BlogBlock[]) {
  return linkify(blocks)
    .flat()
    .filter((s): s is { text: string; href: string } => typeof s !== "string")
    .map((s) => s.href);
}
