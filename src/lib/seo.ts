import type { Metadata } from "next";
import { SITE_NAME } from "./site";

interface PageMetadataOptions {
  title: string | { absolute: string };
  description: string;
  path: string;
  keywords?: string[];
}

/**
 * Builds consistent per-page metadata: unique title (the root layout's
 * title template appends the brand), description, canonical URL and
 * Open Graph / Twitter cards pointing at the page itself.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
}: PageMetadataOptions): Metadata {
  const socialTitle =
    typeof title === "string" ? `${title} | ${SITE_NAME}` : title.absolute;
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: path,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      images: [
        {
          url: "/images/tazul_shahin.png",
          width: 800,
          height: 1000,
          alt: "Tajul Shahin - Digital Marketing Expert in Bangladesh",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/images/tazul_shahin.png"],
    },
  };
}
