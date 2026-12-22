import Image from "next/image";
import { cn } from "@/lib/utils";
import { mockupAlt, screenshotAlt } from "@/data/projects";
import type { Project } from "@/lib/domain/project";
import { Unveil } from "@/components/Shared/reveal";

/** A project’s device mockup (or its screenshot) on a dark ground tinted by its own colours. */
export function ProjectPicture({
  project: p,
  sizes,
  priority = false,
  className,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const picture = p.heroMockup ?? p.image;
  // The mockups are all 1500 × 957, and some run to their edges, so the frame keeps that exact shape.
  return (
    <div className={cn("relative aspect-[1500/957] overflow-hidden bg-card", className)}>
      {picture && (
        <Unveil>
          {p.image && (
            <Image src={p.image} alt="" fill sizes="96px" className="scale-150 object-cover opacity-30 blur-3xl saturate-200" />
          )}
          <Image
            src={picture}
            alt={p.heroMockup ? mockupAlt(p) : screenshotAlt(p)}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover object-top transition-transform duration-1000 ease-soft group-hover:scale-[1.035]"
          />
        </Unveil>
      )}
    </div>
  );
}
