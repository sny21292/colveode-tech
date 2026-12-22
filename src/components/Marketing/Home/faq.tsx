import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { faq } from "@/data/faq";
import { Reveal } from "@/components/Shared/reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

export function Faq() {
  return (
    <section className="section">
      <div className="wrap grid gap-x-8 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal amount={0.3} className="lg:sticky lg:top-28">
            <h2 className="text-headline max-w-[12ch]">Before the first call.</h2>
            <p className="text-lede mt-4 max-w-[34ch] text-muted-foreground">
              The questions we hear most. Ask anything else and we reply within one business day.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button asChild>
                <Link href="/contact">
                  Start a project <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <a href={`mailto:${site.email}`}>
                  Email us <ArrowUpRight />
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
        <Accordion type="single" collapsible defaultValue="faq-0" className="gap-1.5 lg:col-span-8">
          {faq.map((item, i) => (
            <AccordionItem key={item.q} value={`faq-${i}`} className="border-0 bg-card px-5 md:px-6">
              <AccordionTrigger>
                <span className="flex gap-4">
                  <span className="text-mono pt-1.5 text-muted-foreground">0{i + 1}</span>
                  {item.q}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pl-9">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
