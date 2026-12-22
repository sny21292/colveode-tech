"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ExplorerControls } from "@/components/Shared/explorer-controls";
import { WorkCard } from "@/components/Shared/work-card";
import type { Project } from "@/lib/domain/project";

const GROUP_ORDER = [
  "Web development",
  "E-commerce",
  "Blockchain",
  "Custom software",
  "Integrations",
  "Other",
] as const;

/** Bucket a project's free-text category into one of the filter groups. */
function groupOf(category: string): (typeof GROUP_ORDER)[number] {
  const c = category.toLowerCase();
  if (c.includes("blockchain")) return "Blockchain";
  if (c.includes("e-commerce") || c.includes("shopify") || c.includes("woocommerce")) return "E-commerce";
  if (c.includes("automation") || c.includes("integration") || c.includes("plugin") || /\bapi\b/.test(c))
    return "Integrations";
  if (c.includes("backend") || c.includes("full-stack") || c.includes("custom software")) return "Custom software";
  if (c.includes("web development") || c.includes("wordpress") || c.includes("php")) return "Web development";
  return "Other";
}

export function WorkExplorer({ projects }: { projects: Project[] }) {
  const [group, setGroup] = useState<string>("All");
  const [query, setQuery] = useState("");

  // Only show filters that actually have projects, in canonical order.
  const groups = useMemo(() => {
    const present = new Set(projects.map((p) => groupOf(p.category)));
    return ["All", ...GROUP_ORDER.filter((g) => present.has(g))];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const inGroup = group === "All" || groupOf(p.category) === group;
      const inSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return inGroup && inSearch;
    });
  }, [projects, group, query]);

  return (
    <section className="pt-10 pb-[clamp(3.5rem,6vw,6.5rem)]">
      <div className="wrap">
        <ExplorerControls
          label="Filter projects"
          options={groups}
          value={group}
          onValue={setGroup}
          query={query}
          onQuery={setQuery}
          placeholder="Search projects…"
        />

        {filtered.length === 0 ? (
          <p className="text-title mt-10 text-muted-foreground">No projects match that search yet.</p>
        ) : (
          <motion.ul layout className="mt-10 grid gap-x-8 gap-y-12 md:mt-12 md:grid-cols-2 lg:gap-y-16">
            {filtered.map((p) => (
              <motion.li layout="position" key={p.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}>
                <WorkCard project={p} />
              </motion.li>
            ))}
          </motion.ul>
        )}
      </div>
    </section>
  );
}
