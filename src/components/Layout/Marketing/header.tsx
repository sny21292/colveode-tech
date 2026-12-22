"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { Logo } from "@/components/Layout/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

/** the dark capsule every part of the bar sits in */
const pill = "flex h-12 items-center rounded-md border bg-card/80 text-foreground backdrop-blur-xl";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-[calc(var(--gutter)+0.75rem)]">
      <nav className="wrap flex items-center justify-between gap-3 *:pointer-events-auto" aria-label="Primary">
        <Logo className={`${pill} px-3.5`} />

        <ul className={`${pill} hidden gap-0.5 px-1.5 md:flex`}>
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="inline-flex h-9 items-center rounded-md px-3.5 text-[0.875rem] text-foreground/70 transition-colors duration-300 hover:text-foreground aria-[current=page]:bg-foreground/12 aria-[current=page]:text-foreground"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/contact"
          className="group hidden h-12 items-center gap-3 rounded-md bg-[#0a0a0a] pr-5 pl-1.5 text-[0.875rem] font-semibold text-white md:inline-flex"
        >
          <span className="grid size-9 place-items-center rounded-md bg-spot text-[#0a0a0a] transition-transform duration-500 ease-soft group-hover:rotate-45">
            <ArrowUpRight className="size-4" />
          </span>
          Start a project
        </Link>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button type="button" className={`${pill} gap-2.5 pr-4 pl-5 text-[0.9375rem] md:hidden`}>
              Menu <Menu className="size-4" />
            </button>
          </SheetTrigger>
          <SheetContent
            side="top"
            showCloseButton={false}
            aria-describedby={undefined}
            className="min-h-dvh border-0 bg-background px-5 pt-[calc(var(--gutter)+0.75rem)] pb-8 md:hidden"
          >
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <div className="flex justify-end">
              <SheetClose asChild>
                <button type="button" className="flex h-12 items-center gap-2.5 rounded-md border bg-card pr-4 pl-5 text-[0.9375rem]">
                  Close <X className="size-4" />
                </button>
              </SheetClose>
            </div>
            <ul className="mt-6 flex flex-col">
              {site.nav.map((item, i) => (
                <li
                  key={item.href}
                  className="animate-in border-t fill-mode-both duration-700 ease-soft fade-in slide-in-from-bottom-8 last:border-b"
                  style={{ animationDelay: `${120 + i * 55}ms` }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="text-display flex items-baseline justify-between py-4 aria-[current=page]:after:size-3 aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-spot"
                  >
                    {item.label}
                    <span className="text-mono order-first mr-4 text-muted-foreground">0{i + 1}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-4">
              <Button asChild size="lg" className="justify-between">
                <Link href="/contact" onClick={() => setOpen(false)}>
                  Start a project <ArrowUpRight />
                </Link>
              </Button>
              <a href={`mailto:${site.email}`} className="py-2">
                {site.email}
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
