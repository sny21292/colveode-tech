export type Service = {
  slug: string;
  title: string;
  short: string;
  /** search-result title (the site name is appended); keep under ~50 characters */
  seoTitle: string;
  /** search-result description; aim for 140–160 characters */
  seoDescription: string;
  lead: string;
  /** the “How we approach” steps: each heading describes the paragraph under it */
  body: { title: string; text: string }[];
  capabilities: string[];
  stack: string[];
  /** slugs of the projects shown as “Selected work”; none hides the section */
  work: string[];
  /** social-share picture; defaults to /services/<slug>-hero.jpg */
  image?: string;
};
