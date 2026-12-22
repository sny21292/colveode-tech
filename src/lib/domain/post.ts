export type BlogBlock = { type: "heading" | "subheading" | "para" | "bullet" | "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  /** search-result title (the site name is appended); the on-page title stays `title` */
  seoTitle: string;
  /** search-result description; `excerpt` is cut mid-word, so it isn’t used for search */
  seoDescription: string;
  category: string;
  date: string;
  image: string;
  excerpt: string;
  body: BlogBlock[];
};
