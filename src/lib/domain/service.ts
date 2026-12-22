export type Service = {
  slug: string;
  title: string;
  short: string;
  /** search-result title (the site name is appended); keep under ~50 characters */
  seoTitle: string;
  /** search-result description; aim for 140–160 characters */
  seoDescription: string;
  lead: string;
  body: string[];
  capabilities: string[];
  stack: string[];
  /** social-share picture; defaults to /services/<slug>-hero.jpg */
  image?: string;
};
