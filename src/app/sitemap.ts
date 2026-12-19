import type { MetadataRoute } from "next";
import { headers } from "next/headers";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const request = await headers();
  const protocol = request.get("x-forwarded-proto") === "http" ? "http" : "https";
  const origin = process.env.SITE_URL || `${protocol}://${request.get("host")}`;
  return ["/", "/services", "/faq", "/book-a-repair"].map(path => ({
    url: new URL(path, origin).href,
  }));
}
