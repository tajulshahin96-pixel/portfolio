import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { defaultSiteContent } from "@/lib/types";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [`${SITE_URL}/images/tazul_shahin.png`],
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/facebook-ads-expert-bangladesh`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/google-ads-expert-bangladesh`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/meta-capi-setup`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/landing-page-design-bangladesh`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/packages`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/clients`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/case-studies`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/free-audit`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const caseStudyPages: MetadataRoute.Sitemap =
    defaultSiteContent.caseStudies.map((caseStudy) => ({
      url: `${SITE_URL}/case-studies/${caseStudy.id}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
      images: caseStudy.image
        ? [
            caseStudy.image.startsWith("http")
              ? caseStudy.image
              : `${SITE_URL}${caseStudy.image}`,
          ]
        : undefined,
    }));

  return [...staticPages, ...caseStudyPages];
}
