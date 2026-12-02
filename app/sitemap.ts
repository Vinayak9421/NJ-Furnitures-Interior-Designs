import type { MetadataRoute } from "next";
import { completedProjects } from "@/data/completedProjects";
import { newArrivals, allProducts } from "@/data/furniture";
import { collectionHubs, locationHubs, guideArticles } from "@/data/seoRoutes";

export const dynamic = "force-static";

const SITE_URL = "https://njfurniture.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-02T00:00:00Z");

  const homeRoute: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${SITE_URL}/NL-logo.png`,
        `${SITE_URL}/Hero-frames/ezgif-frame-250.jpg`,
      ],
    },
  ];

  const collectionRoutes: MetadataRoute.Sitemap = collectionHubs.map((hub) => ({
    url: `${SITE_URL}/collections/${hub.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const productRoutes: MetadataRoute.Sitemap = [...newArrivals, ...allProducts].map(
    (product) => ({
      url: `${SITE_URL}/products/${product.id}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
      images: [product.image],
    })
  );

  const projectRoutes: MetadataRoute.Sitemap = completedProjects.map((project) => ({
    url: `${SITE_URL}/projects/${project.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
    images: [`${SITE_URL}${project.image}`],
  }));

  const locationRoutes: MetadataRoute.Sitemap = locationHubs.map((loc) => ({
    url: `${SITE_URL}/locations/${loc.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const guideRoutes: MetadataRoute.Sitemap = guideArticles.map((guide) => ({
    url: `${SITE_URL}/guides/${guide.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...homeRoute,
    ...collectionRoutes,
    ...productRoutes,
    ...projectRoutes,
    ...locationRoutes,
    ...guideRoutes,
  ];
}
