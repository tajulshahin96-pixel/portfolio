import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Client Case Studies & Results",
  description:
    "Verified client results from Meta & Google Ads, COD landing pages and server-side CAPI tracking: $1M+ ad spend managed, 4.2x average ROAS and 100+ completed funnels.",
  path: "/case-studies",
  keywords: ["facebook ads case study Bangladesh", "meta ads results", "ecommerce growth case study", "ROAS case study"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
