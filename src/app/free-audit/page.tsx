import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageSquare, ShieldCheck } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FreeAuditForm from "@/components/FreeAuditForm";
import { defaultSiteContent } from "@/lib/types";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Free Ad Account & Funnel Audit — Tazul Shahin",
  description:
    "Request a free audit of your Meta/Google ad account, Pixel & CAPI tracking, landing page and COD checkout. Personal review by Tazul Shahin in Dhaka, with clear findings and next steps.",
  path: "/free-audit",
  keywords: ["free ad account audit", "facebook ads audit bangladesh", "meta pixel audit"],
});

const includes = [
  { title: "Ad account structure", body: "Campaign objective, budget split and audience setup — including whether you're optimising for purchases or just add-to-carts." },
  { title: "Pixel & CAPI tracking", body: "Are Purchase events firing once, after real payment, with good match quality? Broken tracking quietly taxes every order." },
  { title: "Landing page & checkout", body: "Price visibility, order flow, payment steps and mobile friction — the places COD buyers actually drop off." },
  { title: "Creative & offer", body: "Whether your ad creative and offer give people a reason to stop, click and order — not just watch." },
  { title: "A clear next-step plan", body: "What to fix first, what it should cost, and what to leave alone. Yours to keep whether we work together or not." },
];

const faqs = [
  { q: "Is the audit really free?", a: "Yes. I review your account and funnel personally and send the findings. If you want me to implement the fixes, we talk pricing then — transparent USD packages are already on this site." },
  { q: "What access do you need?", a: "Start with the form — your store or page link and the main problem. If I need ad account access to go deeper, I'll ask for view-only access and explain exactly why." },
  { q: "How fast will I hear back?", a: "I reply personally, usually within one business day. For anything urgent, WhatsApp is faster." },
  { q: "Who is this for?", a: "Bangladesh e-commerce and f-commerce brands running (or about to run) Meta or Google ads, especially COD sellers whose clicks aren't turning into confirmed orders." },
];

export default function FreeAuditPage() {
  const profile = defaultSiteContent.profile;
  const digits = profile.phone.replace(/[^0-9]/g, "");
  const wa = `https://wa.me/${digits}?text=${encodeURIComponent("Hi Tazul, I want a free audit of my ad account and funnel.")}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Free Ad Account & Funnel Audit",
      provider: { "@type": "Person", name: "Tazul Shahin", url: `${SITE_URL}/about` },
      areaServed: ["Bangladesh", "Worldwide"],
      url: `${SITE_URL}/free-audit`,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question", name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader phone={profile.phone} />
      <main>
        <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40 lg:pb-24">
          <div className="container-x">
            <div className="grid gap-14 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="eyebrow eyebrow-light">Free Audit</span>
                <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl">
                  Find out where your orders are leaking.
                  <span className="block text-slate-500">Before you spend another dollar.</span>
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  I personally review your ad account, tracking, landing page and checkout, then send you
                  the findings in plain language — what&apos;s broken, what it&apos;s costing you, and what
                  to fix first.
                </p>
                <ul className="mt-9 space-y-5">
                  {includes.map((item) => (
                    <li key={item.title} className="flex gap-3.5">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                      <div>
                        <h2 className="font-extrabold tracking-tight">{item.title}</h2>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.body}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="mt-9 flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm leading-relaxed text-slate-600">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  Your data stays yours. I never share account details, and the audit findings are yours
                  whether or not we work together.
                </p>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-ghost-light mt-6">
                  <MessageSquare className="h-4 w-4 text-emerald-600" /> Prefer WhatsApp? Message me directly
                </a>
              </div>
              <div className="lg:col-span-6">
                <FreeAuditForm phone={profile.phone} />
                <p className="mt-5 text-center text-sm text-slate-500">
                  Want proof first?{" "}
                  <Link href="/case-studies" className="font-extrabold text-blue-700 hover:text-blue-800">
                    Read the case studies <ArrowRight className="inline h-3.5 w-3.5" />
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
          <div className="container-x">
            <div className="mx-auto max-w-3xl">
              <span className="eyebrow eyebrow-light">Questions</span>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight">Before you ask</h2>
              <div className="mt-10 space-y-4">
                {faqs.map((f) => (
                  <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white px-6 py-5">
                    <summary className="cursor-pointer list-none font-extrabold tracking-tight marker:hidden">{f.q}</summary>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter phone={profile.phone} email={profile.email} />
    </div>
  );
}
