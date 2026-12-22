import type { ReactNode } from "react";
import { site } from "@/data/site";

export const features = [
  { title: "Quick response", sub: "Within 1 business day" },
  { title: "Direct collaboration", sub: "Work with our team" },
  { title: "Confidential", sub: "Your information is safe" },
];

export const steps = [
  { n: "01", title: "Share your idea", desc: "Tell us about your project and your goals." },
  { n: "02", title: "We’ll get in touch", desc: "We’ll reply within one business day with questions or a plan." },
  { n: "03", title: "Let’s build", desc: "Once aligned, we’ll get started and keep you updated." },
];

export const socials: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: "LinkedIn",
    href: site.social.linkedin,
    icon: (
      <path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0ZM.25 8.25h4.5V24h-4.5V8.25Zm7.5 0h4.31v2.15h.06c.6-1.14 2.07-2.34 4.26-2.34 4.56 0 5.4 3 5.4 6.9V24h-4.5v-6.99c0-1.67-.03-3.82-2.33-3.82-2.33 0-2.69 1.82-2.69 3.7V24h-4.5V8.25Z" />
    ),
  },
  {
    label: "Instagram",
    href: site.social.instagram,
    icon: (
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 2.88A6.96 6.96 0 1 0 12 19a6.96 6.96 0 0 0 0-13.92Zm0 11.48a4.52 4.52 0 1 1 0-9.04 4.52 4.52 0 0 1 0 9.04Zm7.24-11.75a1.63 1.63 0 1 1-3.25 0 1.63 1.63 0 0 1 3.25 0Z" />
    ),
  },
  {
    label: "Facebook",
    href: site.social.facebook,
    icon: (
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z" />
    ),
  },
];
