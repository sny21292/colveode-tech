import { site } from "@/data/site";
import { socialImage } from "@/lib/seo/social-image";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default socialImage;
