import type { Metadata } from "next";
import { SITE_NAME } from "./site";

interface PageMetadataOptions {
  title: string | { absolute: string };
  description: string;
  path: string;
  keywords?: string[];
  image?: { url: string; alt: string };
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
  image,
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
        image
          ? { url: image.url, width: 1200, height: 675, alt: image.alt }
          : {
              url: "/images/tazul_shahin.png",
              width: 800,
              height: 1000,
              alt: "Tazul Shahin - Digital Marketing Expert in Bangladesh",
            },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image ? image.url : "/images/tazul_shahin.png"],
    },
  };
}
