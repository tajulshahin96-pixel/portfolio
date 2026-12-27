import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Free Ad Account Audit",
  description:
    "Book a free 30-minute growth audit with Tajul Shahin, digital marketing expert in Dhaka. Get your ad account, landing page and CAPI tracking reviewed before you spend more.",
  path: "/contact",
  keywords: ["free ad account audit", "digital marketing consultant Dhaka", "hire facebook ads expert Bangladesh", "contact Tajul Shahin"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
