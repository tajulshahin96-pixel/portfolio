import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { defaultSiteContent } from "@/lib/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const caseStudy = defaultSiteContent.caseStudies.find((c) => c.id === id);

  if (!caseStudy) {
    return pageMetadata({
      title: "Case Study",
      description:
        "Client growth case studies from Tajul Shahin: Meta & Google Ads, COD landing pages and server-side CAPI tracking results.",
      path: `/case-studies/${id}`,
    });
  }

  return pageMetadata({
    title: { absolute: `${caseStudy.title} - ${caseStudy.category} Case Study | Tajul Shahin` },
    description: caseStudy.description,
    path: `/case-studies/${caseStudy.id}`,
    keywords: [
      caseStudy.category,
      "facebook ads case study",
      "meta ads results Bangladesh",
      "ecommerce growth",
    ],
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
