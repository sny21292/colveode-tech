import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

/** The full logo (mark, name and “Technologies”), cropped from brand-source/logo-full.webp. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label={`${site.name} home`} className={cn("inline-flex min-h-11 items-center", className)}>
      <Image src="/brand/logo-full.png" alt="" width={1200} height={299} priority className="h-8 w-auto" />
    </Link>
  );
}
