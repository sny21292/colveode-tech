import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/domain/project";
import { ProjectPicture } from "@/components/Shared/project-picture";

/** A project in a list: its picture, then the facts. */
export function WorkCard({
  project: p,
  className,
  sizes = "(max-width: 768px) 92vw, 55vw",
}: {
  project: Project;
  className?: string;
  sizes?: string;
}) {
  return (
    <Link href={`/work/${p.slug}`} className={cn("group block", className)}>
      <ProjectPicture project={p} sizes={sizes} className="rounded-2xl" />
      <p className="text-mono mt-5 flex justify-between gap-6 text-muted-foreground">
        <span>{p.client}</span>
        <span>{p.year}</span>
      </p>
      <h3 className="text-title mt-3 max-w-[26ch] text-balance">{p.title}</h3>
      <p className="text-copy mt-3 line-clamp-2 max-w-[52ch] text-muted-foreground">{p.summary}</p>
      <p className="text-fine mt-4 text-muted-foreground">{p.category}</p>
    </Link>
  );
}
