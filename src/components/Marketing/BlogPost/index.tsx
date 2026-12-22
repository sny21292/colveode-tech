import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { Cta } from "@/components/Shared/cta";
import { JsonLd } from "@/components/Shared/json-ld";
import { Button } from "@/components/ui/button";
import { getService, services } from "@/data/services";
import { linkedPages, readMinutes, relatedPosts, tableOfContents } from "@/lib/blog";
import type { Post } from "@/lib/domain/post";
import { postJsonLd } from "@/lib/seo/json-ld";
import { ArticleBody, typeset } from "./article-body";
import { Contents } from "./contents";

export function BlogPost({ post: p }: { post: Post }) {
  // shortcut: the imported posts end with their tags as bullets, then the old site's footer under a second
  // `heading`. Both are cut here; clean src/data/blog.ts instead once the posts are edited by hand.
  const footer = p.body.findIndex((b, i) => i > 0 && b.type === "heading");
  let end = footer < 0 ? p.body.length : footer;
  const tags: string[] = [];
  if (footer > 0) while (p.body[end - 1].type === "bullet") tags.unshift(p.body[--end].text);
  const body = p.body.slice(0, end);
  const article = { ...p, body };

  const toc = tableOfContents(article).map((t) => ({ ...t, text: typeset(t.text) }));
  const linked = linkedPages(body)
    .filter((href) => href.startsWith("/services/"))
    .map((href) => getService(href.slice("/services/".length)))
    .filter((s) => s !== undefined);
  const related = linked.length ? linked : services.slice(0, 3);

  return (
    <>
      <JsonLd data={postJsonLd(p)} />
      <div className="wrap pt-28 pb-16 md:pt-32 md:pb-24">
        <header className="max-w-[52rem]">
          <nav aria-label="Breadcrumb" className="text-fine flex items-center gap-2 text-muted-foreground">
            <Link href="/blog" className="transition-colors hover:text-foreground">
              Blog
            </Link>
            <span aria-hidden>/</span>
            <span>{p.category}</span>
          </nav>
          <h1 className="text-page mt-5 max-w-[20ch] text-balance">{p.title}</h1>
          <p className="text-lede mt-5 max-w-[60ch] text-muted-foreground">{p.seoDescription}</p>
          <p className="text-fine mt-6 text-muted-foreground">
            By the Cloveode team <span aria-hidden>·</span> {p.date} <span aria-hidden>·</span> {readMinutes(article)} min read
          </p>
        </header>

        <div className="mt-10 grid gap-x-16 gap-y-8 border-t pt-8 md:mt-12 md:pt-10 lg:grid-cols-[minmax(0,46rem)_20rem] lg:justify-between">
          {toc.length > 0 && (
            <details className="group rounded-md border bg-card lg:hidden">
              <summary className="text-copy flex min-h-12 cursor-pointer list-none items-center justify-between px-4 font-semibold [&::-webkit-details-marker]:hidden">
                In this post
                <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-4 pb-4">
                <Contents items={toc} />
              </div>
            </details>
          )}

          <article className="min-w-0">
            <div className="relative aspect-video overflow-hidden rounded-md bg-card">
              <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 46rem, 100vw" className="object-cover" priority />
            </div>
            <div className="mt-8">
              <ArticleBody blocks={body} />
            </div>
            {tags.length > 0 && (
              <ul aria-label="Topics" className="mt-10 flex flex-wrap gap-2">
                {tags.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-14 flex flex-col gap-5 rounded-md border bg-card p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
              <div>
                <h2 className="text-title">Have a project like this?</h2>
                <p className="text-fine mt-1.5 text-muted-foreground">Tell us what you’re building, or look at what we’ve shipped.</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Button asChild>
                  <Link href="/contact">
                    Start a project <ArrowUpRight />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/work">See our work</Link>
                </Button>
              </div>
            </div>
          </article>

          <aside data-lenis-prevent className="space-y-7 lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1 lg:max-h-[calc(100svh-8rem)] lg:self-start lg:overflow-y-auto">
            {toc.length > 0 && (
              <nav aria-label="In this post" className="hidden lg:block">
                <h2 className="text-fine mb-3 font-semibold">In this post</h2>
                <Contents items={toc} />
              </nav>
            )}
            <div>
              <h2 className="text-fine mb-1 font-semibold">Related services</h2>
              <ul className="divide-y border-b">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="group flex items-start justify-between gap-3 py-2.5">
                      <span>
                        <span className="text-fine block font-semibold">{s.title}</span>
                        <span className="text-fine mt-0.5 block text-muted-foreground">{s.short}</span>
                      </span>
                      <ArrowRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-spot" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <section className="mt-16 border-t pt-8 md:mt-24 md:pt-10">
          <h2 className="text-headline">Keep reading</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {relatedPosts(p, 3).map((o) => (
              <Link key={o.slug} href={`/blog/${o.slug}`} className="group flex flex-col rounded-md border bg-card p-5 transition-colors hover:border-foreground/30 md:p-6">
                <span className="chip self-start">{o.category}</span>
                <h3 className="text-title mt-5 text-balance decoration-spot decoration-2 underline-offset-4 group-hover:underline">{o.title}</h3>
                <p className="text-fine mt-3 line-clamp-3 text-muted-foreground">{o.seoDescription}</p>
                <p className="text-mono mt-auto pt-6 text-muted-foreground">{readMinutes(o)} min read</p>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <Cta />
    </>
  );
}
