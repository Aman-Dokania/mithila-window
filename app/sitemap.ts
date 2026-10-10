import type { MetadataRoute } from "next";
import { products } from "./lib/products";
import { serviceAreas, serviceAreaPath } from "./lib/service-areas";
import { SITE_URL } from "./lib/seo";

const staticPaths = ["", "/about", "/services", "/portfolio", "/faqs", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticPaths.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...products.map((product) => ({ url: `${SITE_URL}/products/${product.slug}` })),
    ...serviceAreas.map((area) => ({ url: `${SITE_URL}${serviceAreaPath(area)}` })),
  ];
}