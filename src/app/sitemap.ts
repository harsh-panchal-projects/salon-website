import type { MetadataRoute } from "next";
import { seo } from "@/config/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${seo.siteUrl}/` }];
}
