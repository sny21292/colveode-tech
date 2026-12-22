"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BlogCard } from "@/components/Shared/blog-card";
import { ExplorerControls } from "@/components/Shared/explorer-controls";
import type { Post } from "@/lib/domain/post";

export function BlogExplorer({ posts }: { posts: Post[] }) {
  const [cat, setCat] = useState("All Posts");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const seen: string[] = [];
    for (const p of posts)
      if (!seen.includes(p.category)) seen.push(p.category);
    return ["All Posts", ...seen];
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const inCat = cat === "All Posts" || p.category === cat;
      const inSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.seoDescription.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return inCat && inSearch;
    });
  }, [posts, cat, query]);

  return (
    <section className="pt-8 pb-10 md:pt-10 md:pb-14">
      <div className="wrap">
        <ExplorerControls
          label="Filter articles"
          options={categories}
          value={cat}
          onValue={setCat}
          query={query}
          onQuery={setQuery}
          placeholder="Search articles…"
        />

        <h2 className="sr-only">Articles</h2>
        {filtered.length === 0 ? (
          <p className="text-copy mt-8 rounded-md border bg-card p-6 text-muted-foreground">
            No articles match that search yet.
          </p>
        ) : (
          <motion.ul
            layout
            className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {/* initial={false}: cards in the server HTML are visible; only ones a filter brings back fade in */}
            <AnimatePresence initial={false}>
              {filtered.map((p, i) => (
                <motion.li
                  layout="position"
                  key={p.slug}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
                  className={
                    i === 0 ? "motion-still col-span-full" : "motion-still"
                  }
                >
                  <BlogCard post={p} lead={i === 0} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </div>
    </section>
  );
}
