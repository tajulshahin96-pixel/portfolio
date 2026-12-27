import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import LiveClientWork from "@/components/LiveClientWork";
import ResultsProof from "@/components/ResultsProof";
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
        <section className="hero-dark relative overflow-hidden pb-16 pt-36 text-slate-900 sm:pt-44">
          <div aria-hidden className="bg-grid-dark absolute inset-0" />
          <div className="container-x relative">
            <nav aria-label="Breadcrumb" className="mb-7 text-sm font-semibold text-slate-500">
              <Link href="/" className="transition-colors hover:text-blue-700">Home</Link>
              <span className="mx-2 text-slate-600">/</span>
              <span className="text-slate-900">Clients</span>
            </nav>
            <span className="eyebrow eyebrow-dark">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
              {clientWork.length} live brands
            </span>
            <h1 className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Live client work you can <span className="text-gradient">verify yourself</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
              Every card below links to a real, live website or Facebook page. Open them,
              check the work, then decide. That is how hiring a marketer should feel.
            </p>
          </div>
        </section>

        <LiveClientWork />

        <ResultsProof />

        <section className="hero-dark relative overflow-hidden py-20 text-slate-900 sm:py-24">
          <div aria-hidden className="bg-grid-dark absolute inset-0" />
          <div className="container-x relative text-center">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
              Want your brand <span className="text-gradient">on this page?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-slate-600">
              Get a free audit of your ad account, landing page and tracking setup — and a
              clear plan for what to fix first.
            </p>
            <Link href="/contact" className="btn-primary mt-8">
              Book a Free Audit
              <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="mt-6 text-xs text-slate-500">
              Client names and links shown with the work live at {SITE_URL.replace("https://www.", "")}.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
