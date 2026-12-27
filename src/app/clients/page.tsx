import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import LiveClientWork from "@/components/LiveClientWork";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { clientWork } from "@/lib/clients";

export const metadata: Metadata = pageMetadata({
  title: "Live Client Work & Portfolio",
  description:
    "Real brands Tajul Shahin works with right now — live websites, COD landing pages and Facebook pages for fashion, e-commerce, kitchen products and service businesses in Bangladesh. Click through and verify.",
  path: "/clients",
  keywords: [
    "digital marketing portfolio bangladesh",
    "facebook ads client work",
    "landing page portfolio bangladesh",
    "ecommerce marketing clients dhaka",
  ],
});

export default function ClientsPage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Live client work by Tajul Shahin",
    itemListElement: clientWork.map((client, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Organization",
        name: client.name,
        description: client.description,
        url: client.website ?? client.facebook,
        sameAs: [client.website, client.facebook].filter(Boolean),
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <SiteHeader />
      <main>
        <section className="pt-36 pb-4 sm:pt-40 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-500 font-semibold mb-6">
              <Link href="/" className="hover:text-blue-700">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-slate-800">Clients</span>
            </nav>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight max-w-3xl">
              Live Client Work You Can <span className="text-blue-600">Verify Yourself</span>
            </h1>
            <p className="text-slate-600 text-lg mt-4 max-w-2xl leading-relaxed">
              Every card below links to a real, live website or Facebook page. Open them,
              check the work, then decide. That is how hiring a marketer should feel.
            </p>
          </div>
        </section>

        <LiveClientWork />

        <section className="py-20 bg-white border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Want your brand on this page?
            </h2>
            <p className="text-slate-600 mt-3 leading-relaxed">
              Get a free audit of your ad account, landing page and tracking setup — and a
              clear plan for what to fix first.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 mt-7 px-7 py-3.5 rounded-full primary-gradient-bg text-white font-bold shadow-lg hover:opacity-90 transition-opacity"
            >
              Book a Free Audit
              <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="text-xs text-slate-400 mt-6">
              Client names and links shown with the work live at {SITE_URL.replace("https://www.", "")}.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
