import { MetadataRoute } from "next";
import vehicles from "@/content/data/vehicles.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ev-ireland.ie";

  const staticRoutes = [
    "/",
    "/calculator",
    "/ev-database",
    "/market-tracker",
    "/2020-vs-today",
    "/solar-ev",
    "/battery-lifecycle",
    "/ev-guide",
  ];

  const vehicleRoutes = (vehicles as any[]).map((v) => ({
    url: `${baseUrl}/ev-database/${v.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: route === "/" ? 1.0 : 0.8,
    })),
    ...vehicleRoutes,
  ];
}
