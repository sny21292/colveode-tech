import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { StudioClock } from "./studio-clock";

const columns = [
  { title: "Services", links: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })) },
  {
    title: "Company",
    links: [
      { label: "Work", href: "/work" },
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Follow",
    links: [
      { label: "LinkedIn", href: site.social.linkedin, external: true },
      { label: "Instagram", href: site.social.instagram, external: true },
      { label: "Facebook", href: site.social.facebook, external: true },
    ],
  },
];

const link = "group inline-flex min-h-9 items-center gap-2 text-foreground/80 transition-colors duration-300 hover:text-foreground";
const dot = "size-1.5 rounded-full bg-spot opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100";
const contact = "flex items-center justify-between gap-6 border-b py-4 text-[clamp(1.125rem,1.6vw,1.375rem)] font-semibold tracking-[-0.03em] transition-colors duration-300 hover:text-spot";

export function Footer() {
  return (
    <footer className="on-ink m-(--gutter) mt-0 overflow-clip rounded-md">
      <div className="wrap py-10 md:py-14">
        <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" aria-label={`${site.name} home`} className="inline-flex items-center gap-3">
              <Image src="/brand/logo-mark-480.png" alt="" width={480} height={379} className="h-9 w-auto" />
              <span className="text-[1.375rem] leading-none font-semibold tracking-[-0.04em]">{site.name}</span>
            </Link>
            <p className="mt-6 max-w-[34ch] text-muted-foreground">
              Websites, online stores, blockchain systems and custom software, engineered in {site.location.city},{" "}
              {site.location.region}, and shipped worldwide.
            </p>
            <div className="mt-8 max-w-md border-t">
              <a href={`mailto:${site.email}`} className={contact}>
                {site.email} <ArrowUpRight className="size-5 shrink-0" />
              </a>
              <a href={`tel:${site.phone.tel}`} className={contact}>
                {site.phone.display} <ArrowUpRight className="size-5 shrink-0" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-mono text-muted-foreground">{col.title}</h2>
                <ul className="mt-4">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      {"external" in l ? (
                        <a href={l.href} target="_blank" rel="noreferrer" className={link}>
                          {l.label}
                          <span aria-hidden className={dot} />
                        </a>
                      ) : (
                        <Link href={l.href} className={link}>
                          {l.label}
                          <span aria-hidden className={dot} />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-4 border-t pt-6 text-[0.8125rem] text-muted-foreground md:grid-cols-12 md:items-center">
          <p className="md:col-span-5">
            <a href={site.location.mapsUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">
              {site.location.street}, {site.location.city}, {site.location.region} {site.location.postalCode}, {site.location.country}
            </a>
          </p>
          <p className="md:col-span-3">
            <StudioClock />
          </p>
          <p className="flex items-center justify-between gap-6 md:col-span-4 md:justify-end">
            <span>
              © {new Date().getFullYear()} {site.name}
            </span>
            <a href="#main" className="inline-flex h-9 items-center gap-2 rounded-md border px-3 text-foreground transition-colors hover:bg-secondary">
              Top <ArrowUp className="size-3.5" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
