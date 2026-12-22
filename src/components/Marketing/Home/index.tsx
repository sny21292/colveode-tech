import { Cta } from "@/components/Shared/cta";
import { JsonLd } from "@/components/Shared/json-ld";
import { Process } from "@/components/Shared/process";
import { faqJsonLd } from "@/lib/seo/json-ld";
import { Faq } from "./faq";
import { Figures } from "./figures";
import { Hero } from "./hero";
import { ServicesPanel } from "./services-panel";
import { WorkReel } from "./work-reel";

export function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <Hero />
      <ServicesPanel />
      <WorkReel />
      <Figures />
      <Process />
      <Faq />
      <Cta />
    </>
  );
}
