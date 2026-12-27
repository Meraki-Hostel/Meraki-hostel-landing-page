import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site-url";

/** Indexable pages only: /thank-you is noindex and left out on purpose. */
export const SITEMAP_PATHS = [
  "/",
  "/pricing",
  "/request-setup",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/refund-policy",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_PATHS.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.6,
  }));
}
