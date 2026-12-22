import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/domain/service";

/** A client site to show for each service. */
export const PREVIEW: Record<string, string> = {
  "web-development": "/work/davidas-home.jpg",
  "e-commerce-solutions": "/work/drt-home.jpg",
  "blockchain-development": "/work/creatiosoft-blockchain.jpg",
  "custom-software-development": "/work/100x-brokerage.png",
  "ai-integration": "/work/ai-chat-assist.png",
  "seo-services": "/work/daiki-home.jpg",
  "software-integrations-consulting": "/work/turnoffroad-home.jpg",
};

/** One line of the services index. Pointing at it uncovers a piece of matching client work. */
export function ServiceRow({ service: s, text, tags }: { service: Service; text: string; tags?: string[] }) {
  return (
    <li>
      <Link
        href={`/services/${s.slug}`}
        className="group relative grid items-baseline gap-x-8 gap-y-3 rounded-2xl bg-card p-5 transition-colors duration-500 hover:bg-foreground hover:text-background md:p-7 lg:grid-cols-12"
      >
        <h3 className="text-[clamp(1.375rem,2vw,1.875rem)] leading-tight font-semibold tracking-[-0.02em] transition-transform duration-700 ease-soft lg:col-span-7 lg:group-hover:translate-x-4">
          {s.title}
        </h3>
        <div className="lg:col-span-4">
          <p className="text-copy max-w-[40ch] opacity-70">{text}</p>
          {tags && (
            <ul className="text-mono mt-4 flex flex-wrap gap-x-5">
              {tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
        </div>
        <span className="flex items-center gap-1.5 lg:justify-self-end">
          <span className="lg:sr-only">Learn more</span>
          <ArrowUpRight className="size-5 transition-transform duration-500 ease-soft group-hover:translate-x-1 group-hover:-translate-y-1 lg:size-5" />
        </span>
        {PREVIEW[s.slug] && (
          <span
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-[41%] z-10 hidden aspect-[16/10] w-[21vw] -translate-y-1/2 overflow-hidden rounded-2xl transition-[clip-path] duration-700 ease-soft [clip-path:inset(50%_0)] group-hover:[clip-path:inset(0_0)] group-focus-visible:[clip-path:inset(0_0)] lg:block"
          >
            <Image
              src={PREVIEW[s.slug]}
              alt=""
              fill
              sizes="24vw"
              className="scale-125 object-cover object-top transition-transform duration-1000 ease-soft group-hover:scale-100"
            />
          </span>
        )}
      </Link>
    </li>
  );
}
