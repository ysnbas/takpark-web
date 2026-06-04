import type { MetadataRoute } from "next";
import { siteUrl } from "./_lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pairs: Array<{ tr: string; en: string; priority: number }> = [
    { tr: "/", en: "/en", priority: 1.0 },
    { tr: "/tr/privacy-policy", en: "/en/privacy-policy", priority: 0.6 },
    { tr: "/tr/terms-of-service", en: "/en/terms-of-service", priority: 0.6 },
    { tr: "/tr/account-deletion", en: "/en/account-deletion", priority: 0.6 },
  ];

  return pairs.flatMap(({ tr, en, priority }) => {
    const alternates = {
      languages: {
        tr: `${siteUrl}${tr}`,
        en: `${siteUrl}${en}`,
      },
    };
    return [
      {
        url: `${siteUrl}${tr}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority,
        alternates,
      },
      {
        url: `${siteUrl}${en}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority,
        alternates,
      },
    ];
  });
}
