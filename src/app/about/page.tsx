import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, MessageSquare } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ClientWall from "@/components/ClientWall";
import { defaultSiteContent } from "@/lib/types";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL, SOCIALS } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Tazul Shahin — Digital Marketing Specialist in Dhaka",
  description:
    "Meet Tazul Shahin, a Dhaka-based digital marketing specialist helping Bangladesh e-commerce and f-commerce brands turn Meta and Google ads, COD landing pages and server-side tracking into predictable orders.",
  path: "/about",
  keywords: ["about tazul shahin", "digital marketing expert dhaka", "meta ads expert bangladesh"],
});

const principles = [
  { title: "Fix the system before the budget", body: "Most accounts don't fail on budget. They fail on tracking, creative or the checkout. I audit those first, then spend." },
  { title: "Real numbers, shown plainly", body: "Every result on this site comes from a real campaign with its period attached. If a number can't be verified, it doesn't go up." },
  { title: "You talk to me, not a manager", body: "No account-manager relay. You message me on WhatsApp, I answer, and I do the work myself." },
  { title: "Built for how Bangladesh buys", body: "Cash on delivery, bKash/Nagad, Messenger and WhatsApp orders — funnels designed around real local buying behaviour, not imported templates." },
];

const steps = [
  { step: "01", title: "Audit", body: "Ad account, pixel/CAPI, landing page and checkout — I find where orders are leaking before touching budget." },
  { step: "02", title: "Fix & build", body: "Tracking repaired, creative produced, COD landing page or funnel rebuilt where the data says it hurts." },
  { step: "03", title: "Launch & learn", body: "Campaigns structured for clean signals, budgets split so every ad set gets a fair test." },
  { step: "04", title: "Scale what works", body: "Winners get budget gradually, losers get cut fast. You see the same numbers I see." },
];

export default function AboutPage() {
  const profile = defaultSiteContent.profile;
  const digits = profile.phone.replace(/[^0-9]/g, "");
  const wa = `https://wa.me/${digits}?text=${encodeURIComponent("Hi Tazul, I saw your portfolio and want to discuss my business.")}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Tazul Shahin",
    jobTitle: "Digital Marketing Specialist",
    url: `${SITE_URL}/about`,
    image: `${SITE_URL}/images/tazul_shahin.png`,
    address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
    sameAs: SOCIALS.map((s) => s.href),
    knowsAbout: ["Meta Ads", "Google Ads", "Conversion Tracking", "E-commerce Marketing"],
  };
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader phone={profile.phone} />
      <main>
        <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40 lg:pb-24">
          <div className="container-x">
            <div className="grid items-center gap-14 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="eyebrow eyebrow-light">About</span>
                <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl">
                  One specialist. No agency layers.
                  <span className="block text-slate-500">Just ads that turn into orders.</span>
                </h1>
                <div className="mt-7 max-w-2xl space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                  <p>
                    I&apos;m <strong className="text-slate-900">Tazul Shahin</strong>, a digital marketing
                    specialist based in Dhaka. I help Bangladesh e-commerce and f-commerce brands — and a
                    growing number of global clients — sell through Meta and Google ads, COD landing pages,
                    and tracking that actually reports purchases correctly.
                  </p>
                  <p>
                    My work sits where most campaigns quietly lose money: the gap between a click and a
                    confirmed order. Pixel and Conversions API setup, creative that stops the scroll,
                    checkout flows built for cash on delivery, and WhatsApp follow-up for the orders that
                    almost happened.
                  </p>
                  <p>
                    Everything on this site is verifiable — live client websites you can open, case studies
                    with real numbers and dates, and pricing in plain USD. That&apos;s deliberate. You should
                    be able to check my work before you ever pay me.
                  </p>
                </div>
                <p className="mt-7 flex items-center gap-2 text-sm font-bold text-slate-700">
                  <MapPin className="h-4 w-4 text-blue-600" /> {profile.location} · Working with clients worldwide
                </p>
                <div className="mt-9 flex flex-wrap gap-3.5">
                  <Link href="/free-audit" className="btn-primary">
                    Get a Free Audit <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
                    <MessageSquare className="h-4 w-4 text-emerald-600" /> Chat on WhatsApp
                  </a>
                  {SOCIALS.map((social) => (
                    <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
                      {social.label}
                    </a>
                  ))}
                </div>
                <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-slate-200 pt-9 sm:grid-cols-4">
                  {[
                    [profile.adSpend, "Ad Spend Managed"],
                    [profile.experienceYears, "Growth Experience"],
                    [profile.projectsCount, "Projects Delivered"],
                    [profile.averageRoas, "Blended ROAS"],
                  ].map(([v, l]) => (
                    <div key={l}>
                      <dd className="font-mono text-2xl font-extrabold tracking-tight sm:text-3xl">{v}</dd>
                      <dt className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">{l}</dt>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="lg:col-span-5">
                <figure className="relative mx-auto max-w-md">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-slate-200 shadow-[0_32px_64px_-32px_rgba(11,18,38,0.35)]">
                    <Image src="/images/tazul_shahin.png" alt="Tazul Shahin — digital marketing specialist in Dhaka, Bangladesh" fill className="object-cover object-top" priority unoptimized />
                  </div>
                  <figcaption className="mt-4 flex items-center justify-between text-sm">
                    <span className="font-extrabold">Tazul Shahin</span>
                    <span className="font-semibold text-slate-500">Founder-led · Dhaka, Bangladesh</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <ClientWall />

        <section className="bg-white py-20 sm:py-28">
          <div className="container-x">
            <div className="max-w-2xl">
              <span className="eyebrow eyebrow-light">Working Principles</span>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">How I work, in plain terms</h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {principles.map((p) => (
                <article key={p.title} className="card-premium p-7 sm:p-8">
                  <CheckCircle2 className="h-6 w-6 text-blue-600" />
                  <h3 className="mt-5 text-lg font-extrabold tracking-tight">{p.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{p.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-slate-50 py-20 sm:py-28">
          <div className="container-x">
            <div className="max-w-2xl">
              <span className="eyebrow eyebrow-light">Process</span>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">From audit to scale</h2>
            </div>
            <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s) => (
                <li key={s.step} className="rounded-3xl border border-slate-200 bg-white p-7">
                  <span className="font-mono text-sm font-extrabold tracking-[0.2em] text-blue-600">{s.step}</span>
                  <h3 className="mt-4 text-lg font-extrabold tracking-tight">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{s.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-slate-900 px-7 py-7 text-white sm:px-9">
              <div>
                <h3 className="text-xl font-extrabold tracking-tight">Want me to look at your funnel?</h3>
                <p className="mt-1 text-sm text-slate-300">Start with a free audit — findings first, decisions after.</p>
              </div>
              <Link href="/free-audit" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-slate-900 transition hover:bg-slate-100">
                Request Free Audit <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter phone={profile.phone} email={profile.email} />
    </div>
  );
}
