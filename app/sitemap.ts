import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/catalog";

export const dynamic = "force-static";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://geargridsia.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/shop/",
    "/about/",
    "/contact/",
    "/faq/",
    "/legal/terms/",
    "/legal/privacy/",
    "/legal/refund/",
    "/legal/shipping/",
    "/legal/accessibility/",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    changeFrequency: "weekly" as const,
  }));

  const productRoutes = getProducts().map((p) => ({
    url: `${BASE_URL}/shop/${p.slug}/`,
    changeFrequency: "weekly" as const,
  }));

  return [...staticRoutes, ...productRoutes];
}
