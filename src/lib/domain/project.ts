export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  year: number;
  featured?: boolean;
  /** real cover screenshot under /public (falls back to a monogram card) */
  image?: string;
  /** detail-page prose, one paragraph per entry */
  body?: string[];
  /** live URL */
  link?: string;
  /** detail page: big Overview heading */
  overview?: string;
  /** detail page: "Service" meta value (defaults to category) */
  service?: string;
  /** detail page: the challenge paragraph */
  challenge?: string;
  /** detail page: the approach paragraph */
  approach?: string;
  /** detail page: outcome stat cards (use real, verifiable figures only) */
  results?: { value: string; label: string }[];
  /** detail page: extra screenshots shown as thumbnails */
  gallery?: string[];
  /** detail page: the large image beside the challenge/approach block */
  caseImage?: string;
  /** detail page: caption overlaid on the case image */
  caseCaption?: string;
  /** detail page hero: a transparent device-mockup PNG (replaces the framed screenshot) */
  heroMockup?: string;
  /** home featured card: the client’s own short brand tagline */
  tagline?: string;
  /** home featured card: location / “since” line */
  location?: string;
  /** detail page: technologies used, rendered as brand-logo chips */
  tech?: string[];
};
