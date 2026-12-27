import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Growth Packages & Pricing",
  description:
    "Transparent digital marketing packages combining COD landing pages, Meta & Google Ads management, video creatives and server-side CAPI tracking. Compare plans and pricing.",
  path: "/packages",
  keywords: ["digital marketing packages Bangladesh", "facebook ads management pricing", "meta ads package", "landing page and ads package"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
