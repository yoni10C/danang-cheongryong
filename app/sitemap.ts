import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://danangcheongryong.com",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://danangcheongryong.com/zh",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://danangcheongryong.com/ja",
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}