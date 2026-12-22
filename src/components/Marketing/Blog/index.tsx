import Link from "next/link";
import { Cta } from "@/components/Shared/cta";
import { posts } from "@/data/blog";
import { services } from "@/data/services";
import { BlogExplorer } from "./blog-explorer";

const links = [
  ...services.map((s) => ({ href: `/services/${s.slug}`, label: s.title })),
  { href: "/work", label: "Our work" },
  { href: "/contact", label: "Contact us" },
];

const newestFirst = [...posts].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

export function Blog() {
  return (
    <>
      <header className="wrap pt-28 md:pt-32">
        <h1 className="text-page">Blog</h1>
        <p className="text-lede mt-4 max-w-[60ch] text-muted-foreground">
          Notes on web development, blockchain, APIs and SaaS from the Cloveode team.
        </p>
        <p className="text-fine mt-4 text-muted-foreground">{posts.length} articles</p>
      </header>

      <BlogExplorer posts={newestFirst} />

      <section className="wrap pb-[clamp(3.5rem,6vw,6.5rem)]">
        <div className="rounded-md border bg-card p-5 md:p-8">
          <h2 className="text-title">Looking for something specific?</h2>
          <p className="text-copy mt-2 text-muted-foreground">Go straight to the service you need, or see what we’ve built.</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center rounded-md border bg-background px-4 text-[0.9375rem] font-medium outline-none transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta />
    </>
  );
}
