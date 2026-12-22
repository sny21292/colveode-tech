import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/Shared/page-hero";
import { Reveal } from "@/components/Shared/reveal";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { ContactForm } from "./contact-form";
import { features, socials, steps } from "./data";

function ContactRow({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <a href={href} className="group flex items-start justify-between gap-6 border-t py-6 last:border-b">
      <span>
        <span className="text-fine block text-muted-foreground">{label}</span>
        <span className="text-title mt-1.5 block whitespace-pre-line">{value}</span>
      </span>
      <ArrowUpRight
        aria-hidden
        className="mt-1 size-5 shrink-0 transition-transform duration-500 ease-soft group-hover:translate-x-1 group-hover:-translate-y-1"
      />
    </a>
  );
}

export function Contact() {
  return (
    <>
      <PageHero
        label="Contact us"
        title="Tell us what you’re building."
        lede="Start a web, e-commerce or software project. A few sentences is enough, and we’ll reply within one business day with questions or a plan."
        shape="mark"
      >
        <ul className="flex flex-wrap gap-x-10 gap-y-5">
          {features.map((f) => (
            <li key={f.title}>
              <p>{f.title}</p>
              <p className="text-fine text-muted-foreground">{f.sub}</p>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="on-paper section">
        <div className="wrap grid items-start gap-x-8 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-headline">Send us a message</h2>
            <p className="text-lede mt-6 max-w-[44ch] text-muted-foreground">
              Tell us about your project and we’ll get back to you within one business day.
            </p>
            <div className="mt-10 rounded-3xl bg-card p-6 md:p-10">
              <ContactForm />
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <h2 className="text-headline">Get in touch</h2>
            <p className="text-lede mt-6 max-w-[38ch] text-muted-foreground">
              Have a project in mind or just want to explore ideas? We’d love to hear from you.
            </p>
            <div className="mt-10">
              <ContactRow label="Email" value={site.email} href={`mailto:${site.email}`} />
              <ContactRow label="Phone" value={site.phone.display} href={`tel:${site.phone.tel}`} />
              <ContactRow
                label="Our studio"
                value={`${site.location.street}\n${site.location.city}, ${site.location.region} ${site.location.postalCode}, ${site.location.country}`}
                href={site.location.mapsUrl}
              />
            </div>
            <p className="mt-5 text-muted-foreground">Open {site.hours.label} (IST).</p>

            <h3 className="text-title mt-10">Follow us</h3>
            <p className="mt-2 text-muted-foreground">See what we’re working on and get updates.</p>
            <div className="mt-6 flex gap-2">
              {socials.map((s) => (
                <Button key={s.label} asChild variant="outline" size="icon">
                  <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      {s.icon}
                    </svg>
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="on-tint section">
        <ol className="wrap grid gap-x-8 gap-y-12 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 0.08} amount={0.3} className="border-t pt-5">
              <span className="text-fine text-muted-foreground">{s.n}</span>
              <h3 className="text-title mt-8 md:mt-12">{s.title}</h3>
              <p className="text-copy mt-3 max-w-[32ch] text-muted-foreground">{s.desc}</p>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  );
}
