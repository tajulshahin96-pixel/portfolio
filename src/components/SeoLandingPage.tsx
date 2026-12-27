import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone, Sparkles } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { SITE_URL } from "@/lib/site";

export interface SeoSection {
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface SeoFaq {
  question: string;
  answer: string;
}

export interface SeoRelatedLink {
  href: string;
  label: string;
  description: string;
}

interface SeoLandingPageProps {
  /** Route path, e.g. "/facebook-ads-expert-bangladesh" */
  path: string;
  breadcrumbLabel: string;
  eyebrow: string;
  heading: React.ReactNode;
  intro: string;
  serviceName: string;
  serviceDescription: string;
  sections: SeoSection[];
  process: { title: string; description: string }[];
  faqs: SeoFaq[];
  relatedLinks: SeoRelatedLink[];
}

const PROOF_STATS = [
  { value: "$1M+", label: "Ad Spend Managed" },
  { value: "4.2x", label: "Average Blended ROAS" },
  { value: "100+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
];

export default function SeoLandingPage({
  path,
  breadcrumbLabel,
  eyebrow,
  heading,
  intro,
  serviceName,
  serviceDescription,
  sections,
  process,
  faqs,
  relatedLinks,
}: SeoLandingPageProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${SITE_URL}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: breadcrumbLabel,
            item: `${SITE_URL}${path}`,
          },
        ],
      },
      {
        "@type": "Service",
        name: serviceName,
        description: serviceDescription,
        url: `${SITE_URL}${path}`,
        provider: { "@id": `${SITE_URL}/#person` },
        areaServed: [{ "@type": "Country", name: "Bangladesh" }, "Worldwide"],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="pt-36 pb-16 sm:pt-44 sm:pb-20 relative overflow-hidden">
          <div className="fixed -top-32 -left-32 w-[55vw] h-[55vw] rounded-full bg-blue-100/40 blur-[130px] pointer-events-none -z-10" />
          <div className="fixed -bottom-32 -right-32 w-[50vw] h-[50vw] rounded-full bg-indigo-100/30 blur-[130px] pointer-events-none -z-10" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-8"
            >
              <Link href="/" className="hover:text-blue-600 transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/services"
                className="hover:text-blue-600 transition-colors"
              >
                Services
              </Link>
              <span>/</span>
              <span className="text-slate-700">{breadcrumbLabel}</span>
            </nav>

            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono font-bold uppercase tracking-wider mb-6">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                {eyebrow}
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15] mb-6">
                {heading}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl mb-10">
                {intro}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="primary-gradient-bg text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md glow-button flex items-center gap-2"
                >
                  <span>Book a Free Strategy &amp; Ad Account Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://wa.me/8801629105607"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm px-6 py-3.5 rounded-xl border border-slate-300 shadow-2xs flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-emerald-600" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Proof bar — figures already published on the homepage */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-white rounded-2xl border border-slate-200/90 shadow-sm max-w-3xl mt-14">
              {PROOF_STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">
                    {stat.value}
                  </div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Content sections */}
        <section className="pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {sections.map((section) => (
                <article
                  key={section.heading}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-8"
                >
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-4">
                    {section.heading}
                  </h2>
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-2.5 mt-2">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-10 text-center">
              How We <span className="text-blue-600">Work Together</span>
            </h2>
            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {process.map((step, index) => (
                <li
                  key={step.title}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6"
                >
                  <div className="text-xs font-mono font-bold text-blue-600 uppercase tracking-wider mb-3">
                    Step {index + 1}
                  </div>
                  <h3 className="text-lg font-black text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-10 text-center">
              Frequently Asked <span className="text-blue-600">Questions</span>
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-sm px-6 py-5 group"
                >
                  <summary className="font-bold text-slate-900 cursor-pointer list-none flex items-center justify-between gap-4">
                    <span>{faq.question}</span>
                    <span className="text-blue-600 font-black group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Related services / internal links */}
        <section className="pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-8">
              Explore Related Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 hover:border-blue-300 transition-colors group"
                >
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-700 transition-colors mb-2">
                    {link.label}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {link.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-12 hero-dark border border-slate-200 rounded-3xl p-8 sm:p-12 text-center">
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
                Ready to Scale Profitably?
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-8">
                Start with a free audit of your ad account, landing page and
                tracking setup. You will get a clear action plan before spending
                another taka or dollar on ads.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="primary-gradient-bg text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md glow-button flex items-center gap-2"
                >
                  <span>Request My Free Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/packages"
                  className="bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm px-6 py-3.5 rounded-xl border border-slate-300 shadow-sm transition-colors"
                >
                  See Growth Packages &amp; Pricing
                </Link>
                <Link
                  href="/case-studies"
                  className="bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm px-6 py-3.5 rounded-xl border border-slate-300 shadow-sm transition-colors"
                >
                  View Client Results
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
