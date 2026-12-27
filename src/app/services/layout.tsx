import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Digital Marketing Services in Bangladesh",
  description:
    "Meta & Google Ads, video ad creatives, COD landing pages, server-side Meta CAPI tracking, ad account audits and WhatsApp order recovery for Bangladesh and global e-commerce brands.",
  path: "/services",
  keywords: ["digital marketing services Bangladesh", "meta ads services", "google ads services Bangladesh", "video ad creative", "whatsapp order recovery"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
