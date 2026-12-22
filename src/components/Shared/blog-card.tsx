import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { readMinutes } from "@/lib/blog";
import type { Post } from "@/lib/domain/post";

/** An article, as one link. `lead` lays the first one in a list out wide; `brief` keeps only the title. */
export function BlogCard({ post, lead = false, brief = false }: { post: Post; lead?: boolean; brief?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-md border bg-card outline-none transition-colors duration-300 hover:border-foreground/30 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        lead && "md:grid md:grid-cols-[5fr_7fr]",
      )}
    >
      <div className={cn("relative m-3 aspect-[16/10] overflow-hidden rounded-md bg-secondary", lead && "md:m-4")}>
        <Image
          src={post.image}
          alt=""
          fill
          priority={lead}
          sizes={lead ? "(max-width: 768px) 92vw, 46vw" : "(max-width: 768px) 92vw, (max-width: 1024px) 45vw, 30vw"}
          className="object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
        />
      </div>
      <div className={cn("flex flex-1 flex-col items-start", lead ? "p-5 md:justify-center md:p-8 lg:p-10" : "px-5 pt-2 pb-5")}>
        <span className="chip">{post.category}</span>
        <h3
          className={cn(
            "mt-4 text-balance decoration-1 underline-offset-4 group-hover:underline",
            lead ? "text-[clamp(1.375rem,2vw,1.75rem)] leading-[1.15] font-semibold tracking-[-0.02em]" : "text-title",
          )}
        >
          {post.title}
        </h3>
        {!brief && (
          <p className={cn("text-copy mt-3 text-muted-foreground", !lead && "line-clamp-3")}>{post.seoDescription}</p>
        )}
        <p className={cn("text-fine text-muted-foreground", lead ? "mt-5" : "mt-auto pt-5")}>
          {!brief && <>{post.date} · </>}
          {readMinutes(post)} min read
        </p>
        {lead && (
          <span className="mt-6 inline-flex items-center gap-2 font-semibold">
            Read article
            <ArrowRight className="size-4 transition-transform duration-500 ease-soft group-hover:translate-x-1" />
          </span>
        )}
      </div>
    </Link>
  );
}
