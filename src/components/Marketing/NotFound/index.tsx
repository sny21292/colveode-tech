import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Model } from "@/components/Shared/Model";
import { Button } from "@/components/ui/button";

export function NotFound() {
  return (
    <section className="on-tint relative isolate overflow-clip">
      <Model
        name="shape-1"
        bleed={0.25}
        priority
        className="absolute! top-16 -right-[20vw] -z-10 w-[90vw] md:top-[4svh] md:-right-[4vw] md:w-[min(56vw,94svh)]"
      />
      <div className="wrap flex min-h-svh flex-col justify-end pt-28 pb-12 md:pb-16">
        <h1 className="text-display max-w-[9ch]">That page isn’t here.</h1>
        <div className="mt-10 flex flex-col gap-8 border-t pt-6 md:mt-16 md:flex-row md:items-end md:justify-between">
          <p className="text-lede">The link may be old or the address may have a typo.</p>
          <Button asChild size="lg" className="self-start">
            <Link href="/">
              Back to the start <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
