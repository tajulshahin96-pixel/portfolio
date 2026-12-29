"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import LiveClientWork from "@/components/LiveClientWork";
import ResultsProof from "@/components/ResultsProof";
import PricingGroups from "@/components/PricingGroups";
import ClientWall from "@/components/ClientWall";
import AnimatedCounter from "@/components/AnimatedCounter";
import { SiteContent, CaseStudyItem, defaultSiteContent, resolveCaseImage } from "@/lib/types";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  FileCode,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Radar,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Video,
  X,
  Zap,
} from "lucide-react";

const services = [
  {
    icon: Target,
    tint: "bg-blue-50 text-blue-600",
    title: "Meta & Google Ads",
    href: "/facebook-ads-expert-bangladesh",
    body: "Full-funnel campaign structure for Bangladesh and global markets — purchase and message campaigns, audience research, creative testing and budget scaling that protects your cost per order.",
    points: ["Audience research & A/B testing", "Purchase & WhatsApp message campaigns", "Daily optimization & scaling"],
  },
  {
    icon: Video,
    tint: "bg-violet-50 text-violet-600",
    title: "Ad Creative & Video",
    href: "/services",
    body: "Scroll-stopping product videos, UGC-style hooks and Reels in Bangla and English — scripted, edited and formatted for every placement so your ads earn the click.",
    points: ["3-second hooks that stop the scroll", "Bangla & English copywriting", "9:16 Reels, Stories & feed formats"],
  },
  {
    icon: FileCode,
    tint: "bg-purple-50 text-purple-600",
    title: "Landing Pages & Order Funnels",
    href: "/landing-page-design-bangladesh",
    body: "Fast, mobile-first COD landing pages with one-click order forms, bKash/Nagad checkout and objection-handling FAQs — built to turn ad clicks into confirmed orders.",
    points: ["1-click Cash on Delivery order forms", "Sub-second mobile load speed", "Shopify, WooCommerce or custom build"],
  },
  {
    icon: SlidersHorizontal,
    tint: "bg-emerald-50 text-emerald-600",
    title: "Meta Pixel & Server-Side CAPI",
    href: "/meta-capi-setup",
    body: "Browser + server tracking with event deduplication, GTM and GA4 — so Meta sees your real purchases and optimizes for buyers, not guesswork.",
    points: ["100% event deduplication", "Domain verification & catalog sync", "High event match quality"],
  },
  {
    icon: ShieldCheck,
    tint: "bg-amber-50 text-amber-600",
    title: "BM & Ad Account Audits",
    href: "/contact",
    body: "A clear-eyed audit of your Business Manager, ad account health, tracking and funnel — with a prioritized fix list before you spend another taka.",
    points: ["Account health & restriction review", "Tracking & event quality check", "Prioritized action plan"],
  },
  {
    icon: MessageSquare,
    tint: "bg-rose-50 text-rose-600",
    title: "SMS & WhatsApp Order Recovery",
    href: "/services",
    body: "Automated order confirmation and cart recovery on SMS and WhatsApp to cut fake orders, reduce returns and bring back buyers who almost checked out.",
    points: ["COD confirmation automation", "Abandoned cart recovery flows", "Return-rate (RTO) reduction"],
  },
];

const process = [
  {
    step: "01",
    title: "Audit & Research",
    body: "I review your ad account, page, offer and tracking first — and study what your buyers actually respond to before spending on ads.",
  },
  {
    step: "02",
    title: "Build the Funnel",
    body: "Landing page, order form, Pixel + CAPI tracking and creative are set up as one system, so every click is measured end to end.",
  },
  {
    step: "03",
    title: "Test, Then Scale",
    body: "Small-budget creative and audience tests find the winners. Budget scales step by step only on what the data proves.",
  },
  {
    step: "04",
    title: "Optimize & Report",
    body: "Daily optimization, fresh creative before fatigue hits, and plain-language reports on spend, orders and cost per order.",
  },
];

const faqs = [
  {
    q: "Do you work with businesses outside Bangladesh?",
    a: "Yes. Most clients are Bangladesh e-commerce and f-commerce brands, and I also work with global clients on Meta/Google Ads, tracking setup and landing pages. Communication is in Bangla or English, whichever you prefer.",
  },
  {
    q: "What do you need from me to start?",
    a: "Your product or service details, price and margin, your Facebook Page, and access to your ad account and website if you have them. If you are starting from zero, I will set up the page assets, tracking and landing page for you.",
  },
  {
    q: "Can you fix my tracking before running ads?",
    a: "Yes — that is usually step one. I set up Meta Pixel with server-side Conversions API (CAPI), GTM and GA4 with proper event deduplication, so campaigns optimize on real purchase data.",
  },
  {
    q: "Do you make the ad videos too?",
    a: "Yes. Video creative is part of the service: hooks, scripts, editing and formats for Reels, Stories and feed, in Bangla and English. If you already have product videos, I can re-edit them into ad-ready versions.",
  },
  {
    q: "How do we start working together?",
    a: "Book a free strategy call or message me on WhatsApp. I will audit what you have, tell you honestly what to fix first, and suggest the package that fits — no pressure to buy the biggest one.",
  },
];

const marqueeItems = [
  "Meta Ads",
  "Google Ads",
  "Video Creatives",
  "COD Landing Pages",
  "Server-Side CAPI",
  "GTM & GA4",
  "BM Audits",
  "WhatsApp Recovery",
  "UGC & Reels",
  "Sales Funnels",
];

export default function HomePage() {
  const [content, setContent] = useState<SiteContent>(defaultSiteContent);
  const [selectedProject, setSelectedProject] = useState<CaseStudyItem | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    service: "Complete E-Com Growth Package",
    budget: "$1,000 - $3,000/mo",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  useEffect(() => {
    fetch("/api/content")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.content) setContent(data.content);
      })
      .catch((err) => console.error("Error loading dynamic content:", err));
  }, []);

  const showNotification = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 5000);
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          budget: formData.budget,
          message:
            formData.message ||
            `Client inquiry for ${formData.service}. Business: ${formData.businessName || "N/A"}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setFormSuccess(true);
        setWhatsappUrl(data.whatsappRedirect || `https://wa.me/8801629105607`);
        showNotification(`Thank you, ${formData.name}! Inquiry received.`);
      } else {
        alert(data.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setFormSuccess(true);
      const encoded = encodeURIComponent(
        `Hi Tazul, my name is ${formData.name} (${formData.phone || formData.email}). I want to discuss ${formData.service} for my business ${formData.businessName || ""}.`
      );
      setWhatsappUrl(`https://wa.me/8801629105607?text=${encoded}`);
      showNotification(`Thank you, ${formData.name}!`);
    } finally {
      setSubmitting(false);
    }
  };

  const openModalWithPackage = (pkgTitle: string) => {
    setFormData((prev) => ({ ...prev, service: pkgTitle }));
    setModalOpen(true);
    setFormSuccess(false);
  };

  const phoneDigits = content.profile.phone.replace(/[^0-9]/g, "");
  const whatsappHref = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(
    "Hi Tazul, I need help with ads, video making, and landing page for my business."
  )}`;

  const stats = [
    { value: content.profile.adSpend, label: "Ad Spend Managed" },
    { value: content.profile.experienceYears, label: "Growth Experience" },
    { value: content.profile.projectsCount, label: "Projects Delivered" },
    { value: content.profile.satisfactionRate, label: "Client Satisfaction" },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {toastMsg && (
        <div className="fixed right-5 top-24 z-[60] flex max-w-[calc(100vw-2.5rem)] items-center gap-3 rounded-2xl border border-white/15 bg-[#0b1226] px-5 py-3.5 text-white shadow-2xl">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
          <span className="text-sm font-semibold">{toastMsg}</span>
        </div>
      )}

      <SiteHeader phone={content.profile.phone} />

      <main>
        {/* ================= HERO ================= */}
        <section className="hero-dark relative overflow-hidden pb-16 pt-32 text-slate-900 sm:pt-40 lg:pb-24">
          <div aria-hidden className="bg-grid-dark absolute inset-0" />
          <div className="container-x relative">
            <div className="grid items-center gap-14 lg:grid-cols-12">
              <div className="text-center lg:col-span-7 lg:text-left">
                <span className="eyebrow eyebrow-dark animate-fade-up">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
                  {content.profile.tagline}
                </span>
                <h1 className="animate-fade-up animate-fade-up-1 mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.6rem]">
                  {content.profile.headline}
                </h1>
                <p className="animate-fade-up animate-fade-up-2 mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
                  {content.profile.subhead}
                </p>
                <div className="animate-fade-up animate-fade-up-3 mt-9 flex flex-wrap justify-center gap-3.5 lg:justify-start">
                  <button
                    onClick={() =>
                      openModalWithPackage(
                        "Premium Complete Marketing Management ($167 / month)"
                      )
                    }
                    className="btn-primary"
                  >
                    <Phone className="h-4 w-4" />
                    Book Free Strategy Call
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost-dark"
                  >
                    <MessageSquare className="h-4 w-4 text-emerald-600" />
                    Chat on WhatsApp
                  </a>
                </div>

                <p className="animate-fade-up animate-fade-up-3 mt-5 text-sm font-semibold text-slate-500">Not sure what's broken? <Link href="/free-audit" className="font-extrabold text-blue-700 underline decoration-blue-200 underline-offset-4 hover:text-violet-700">Get a free ad account audit</Link> — findings first, no obligation.</p>

                <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-slate-200 pt-9 text-left sm:grid-cols-4">
                  {stats.map((stat) => (
                    <div key={stat.label}>
                      <dt className="order-2 mt-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                        {stat.label}
                      </dt>
                      <dd className="font-mono text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                        <AnimatedCounter value={stat.value} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Portrait */}
              <div className="relative lg:col-span-5">
                <div className="relative mx-auto max-w-sm sm:max-w-md">
                  <div
                    aria-hidden
                    className="ring-conic absolute -inset-3 rounded-[2.4rem] opacity-70 blur-[2px]"
                  />
                  <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#0b1226] shadow-2xl">
                    <div className="relative aspect-[3/4]">
                      <Image
                        src="/images/tazul_shahin.png"
                        alt="Tazul Shahin — Digital Marketing & Performance Growth Specialist in Dhaka, Bangladesh"
                        fill
                        className="object-cover object-top"
                        priority
                        unoptimized
                      />
                      <div
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#060a16]/95 via-[#060a16]/45 to-transparent"
                      />
                      <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                        <div>
                          <p className="flex items-center gap-2 text-base font-extrabold text-white">
                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse-dot" />
                            {content.profile.name}
                          </p>
                          <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                            <MapPin className="h-3.5 w-3.5" />
                            {content.profile.location} · Working worldwide
                          </p>
                        </div>
                        <span className="flex shrink-0 items-center gap-1 rounded-full border border-amber-300/30 bg-amber-400/15 px-2.5 py-1 text-xs font-extrabold text-amber-300">
                          <Star className="h-3.5 w-3.5 fill-amber-300" />
                          5.0
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="animate-float-badge absolute -left-3 top-8 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 p-3.5 shadow-2xl backdrop-blur-md sm:-left-8">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <TrendingUp className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                        Average Client Return
                      </span>
                      <span className="block font-mono text-base font-extrabold text-slate-900">
                        {content.profile.averageRoas} Blended ROAS
                      </span>
                    </span>
                  </div>

                  <div className="absolute -right-2 bottom-24 hidden items-center gap-2.5 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-2xl backdrop-blur-md sm:flex lg:-right-6">
                    <Radar className="h-5 w-5 text-blue-600" />
                    <span className="text-xs font-extrabold leading-tight text-slate-900">
                      Pixel + CAPI
                      <span className="block font-semibold text-slate-500">Server-side tracking</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= MARQUEE ================= */}
        <div className="overflow-hidden border-b border-slate-200 bg-white py-5" aria-hidden>
          <div className="animate-marquee flex w-max items-center gap-10 pr-10">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="flex items-center gap-10 whitespace-nowrap font-mono text-xs font-bold uppercase tracking-[0.2em] text-slate-400"
              >
                {item}
                <Sparkles className="h-3.5 w-3.5 text-blue-500" />
              </span>
            ))}
          </div>
        </div>

        <ClientWall />

        {/* ================= SERVICES ================= */}
        <section className="bg-white py-20 sm:py-28" id="services">
          <div className="container-x">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="eyebrow eyebrow-light">Everything Your Business Needs</span>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                Full-stack <span className="text-gradient-light">marketing &amp; sales</span>{" "}
                services
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                From creative video ads to landing pages and server-side tracking — one
                connected system designed to lower your cost per order and drive predictable
                sales.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <article key={service.title} className="card-premium group flex flex-col p-7 sm:p-8">
                  <span
                    className={`flex h-13 w-13 items-center justify-center rounded-2xl p-3 ${service.tint}`}
                  >
                    <service.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 text-xl font-extrabold tracking-tight text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.body}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 text-[13px] font-semibold text-slate-600">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={service.href}
                    className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-extrabold text-blue-700 transition-colors hover:text-violet-700"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PROCESS ================= */}
        <section className="hero-dark relative overflow-hidden py-20 text-slate-900 sm:py-28">
          <div aria-hidden className="bg-grid-dark absolute inset-0" />
          <div className="container-x relative">
            <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <span className="eyebrow eyebrow-dark">How I Work</span>
                <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                  No guesswork. A system built to{" "}
                  <span className="text-gradient-light">turn clicks into orders</span>
                </h2>
              </div>
              <p className="max-w-md text-base leading-relaxed text-slate-600">
                Most ad accounts fail on tracking, creative or the landing page — rarely on
                budget. I fix the system first, then scale what works.
              </p>
            </div>

            <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((item) => (
                <li
                  key={item.step}
                  className="rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_12px_32px_-16px_rgba(11,18,38,0.16)] transition-colors hover:border-blue-300"
                >
                  <span className="font-mono text-sm font-extrabold tracking-[0.2em] text-blue-600">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold tracking-tight">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 rounded-3xl border border-slate-200 bg-white px-7 py-6 shadow-[0_12px_32px_-16px_rgba(11,18,38,0.14)]">
              <span className="flex items-center gap-2.5 text-sm font-extrabold">
                <BarChart3 className="h-5 w-5 text-emerald-600" />
                Tracked end to end
              </span>
              {["Meta Pixel", "Conversions API", "GTM", "GA4", "Catalog Sync", "Domain Verification"].map(
                (tool) => (
                  <span key={tool} className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                    {tool}
                  </span>
                )
              )}
            </div>
          </div>
        </section>

        {/* ================= LIVE CLIENT WORK ================= */}
        <LiveClientWork limit={6} />

        {/* ================= RESULTS / PROOF ================= */}
        <ResultsProof />

        {/* ================= PACKAGES ================= */}
        <section className="bg-white py-20 sm:py-28" id="packages">
          <div className="container-x">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="eyebrow eyebrow-light">Growth Packages</span>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                Pick the engine that fits{" "}
                <span className="text-gradient-light">your stage</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Clear USD pricing: websites $200–$1,000 one-time, ads management from ad-spend-based pricing or $167/month, SEO $250/month. Not sure which one? Start with the free audit.
              </p>
            </div>

            <PricingGroups packages={content.packages} onSelect={openModalWithPackage} />

            <p className="mt-12 text-center">
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 text-sm font-extrabold text-blue-700 transition-colors hover:text-violet-700"
              >
                Compare all package features
                <ArrowRight className="h-4 w-4" />
              </Link>
            </p>
          </div>
        </section>

        {/* ================= CASE STUDIES ================= */}
        <section className="bg-white py-20 sm:py-28" id="case-studies">
          <div className="container-x">
            <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <span className="eyebrow eyebrow-light">Case Studies</span>
                <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                  Work that <span className="text-gradient-light">moved the numbers</span>
                </h2>
              </div>
              <Link href="/case-studies" className="btn-ghost-light shrink-0 !px-6 !py-3 text-sm">
                All Case Studies
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {content.caseStudies.map((study) => (
                <article key={study.id} className="card-premium group flex flex-col overflow-hidden">
                  <button
                    onClick={() => setSelectedProject(study)}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-100 text-left"
                    aria-label={`Open case study: ${study.title}`}
                  >
                    <Image
                      src={resolveCaseImage(study.image)}
                      alt={`${study.category} — illustrative photography`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      unoptimized
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#060a16]/80 px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                      {study.category}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-xl font-extrabold tracking-tight text-slate-900">
                      {study.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {study.description}
                    </p>
                    <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
                      {[study.metric1, study.metric2].map((metric) => (
                        <div key={metric.label}>
                          <dd className="font-mono text-2xl font-extrabold tracking-tight text-slate-900">
                            {metric.value}
                          </dd>
                          <dt className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                            {metric.label}
                          </dt>
                        </div>
                      ))}
                    </dl>
                    <button
                      onClick={() => setSelectedProject(study)}
                      className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-extrabold text-blue-700 transition-colors hover:text-violet-700"
                    >
                      Read the full story
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

                {/* ================= ABOUT TEASER ================= */}
        <section className="border-t border-slate-200 bg-slate-50 py-20 sm:py-28">
          <div className="container-x">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <figure className="relative mx-auto max-w-sm">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-slate-200 shadow-[0_32px_64px_-32px_rgba(11,18,38,0.35)]">
                    <Image src="/images/tazul_shahin.png" alt="Tazul Shahin — digital marketing specialist in Dhaka, Bangladesh" fill className="object-cover object-top" unoptimized />
                  </div>
                  <figcaption className="mt-4 flex items-center justify-between text-sm">
                    <span className="font-extrabold">Tazul Shahin</span>
                    <span className="font-semibold text-slate-500">Dhaka, Bangladesh</span>
                  </figcaption>
                </figure>
              </div>
              <div className="lg:col-span-7">
                <span className="eyebrow eyebrow-light">The Person Behind The Work</span>
                <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:leading-[1.15]">
                  You work with me directly — <span className="text-slate-500">not an account manager.</span>
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
                  I&apos;m a Dhaka-based specialist for Bangladesh e-commerce and f-commerce brands. I fix the
                  gap between clicks and confirmed orders: tracking, creative, COD checkout and WhatsApp
                  follow-up. Every client above is live and clickable, every result carries its date, and
                  pricing is plain USD — check the work before you pay for it.
                </p>
                <ul className="mt-7 grid gap-3 text-sm font-semibold text-slate-700 sm:grid-cols-2">
                  {["Founder-led, start to finish","Real numbers with dates attached","Built for COD, bKash & WhatsApp buying","Replies personally on WhatsApp"].map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />{t}
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-wrap gap-3.5">
                  <Link href="/about" className="btn-primary">More About Me <ArrowRight className="h-4 w-4" /></Link>
                  <Link href="/free-audit" className="btn-ghost-light">Get a Free Audit</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

{/* ================= FAQ ================= */}
        <section className="bg-white py-20 sm:py-28" id="faq">
          <div className="container-x">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="eyebrow eyebrow-light">Questions</span>
                <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:leading-[1.15]">
                  Before you <span className="text-gradient-light">hire me</span>
                </h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
                  Straight answers, no agency fluff. Anything else on your mind — message me on
                  WhatsApp and I will reply personally.
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-light mt-7"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-600" />
                  Ask on WhatsApp
                </a>
              </div>
              <div className="lg:col-span-7">
                <div className="divide-y divide-slate-200 rounded-[1.75rem] border border-slate-200 bg-white px-6 sm:px-8">
                  {faqs.map((faq, i) => {
                    const open = openFaq === i;
                    return (
                      <div key={faq.q}>
                        <button
                          onClick={() => setOpenFaq(open ? null : i)}
                          aria-expanded={open}
                          className="flex w-full items-center justify-between gap-4 py-6 text-left"
                        >
                          <span className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                            {faq.q}
                          </span>
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                              open
                                ? "rotate-180 border-blue-600 bg-blue-600 text-white"
                                : "border-slate-300 bg-white text-slate-600"
                            }`}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </span>
                        </button>
                        {open && (
                          <p className="max-w-2xl pb-7 text-sm leading-relaxed text-slate-600 sm:text-base">
                            {faq.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FINAL CTA ================= */}
        <section className="hero-dark relative overflow-hidden py-20 text-slate-900 sm:py-28" id="contact">
          <div aria-hidden className="bg-grid-dark absolute inset-0" />
          <div className="container-x relative">
            <div className="mx-auto max-w-3xl text-center">
              <span className="eyebrow eyebrow-dark">
                <Zap className="h-3.5 w-3.5" />
                Free Ad Account &amp; Funnel Audit
              </span>
              <h2 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-5xl sm:leading-[1.12]">
                Let&apos;s find out why your ads{" "}
                <span className="text-gradient-light">aren&apos;t selling</span> — and fix it
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Send me your page or store link. I will review your ads, tracking and landing
                page, and tell you exactly what to fix first.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3.5">
                <button
                  onClick={() => openModalWithPackage("Free Ad Account & Funnel Audit")}
                  className="btn-primary"
                >
                  <Phone className="h-4 w-4" />
                  Book Free Strategy Call
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-dark"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-600" />
                  Chat on WhatsApp
                </a>
              </div>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-semibold text-slate-600">
                <a
                  href={`mailto:${content.profile.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-blue-700"
                >
                  <Mail className="h-4 w-4 text-blue-600" />
                  {content.profile.email}
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-slate-500" />
                  {content.profile.location} · Working worldwide
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        phone={content.profile.phone}
        email={content.profile.email}
        location={content.profile.location}
      />

      {/* ================= BOOKING MODAL ================= */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-[#04070f]/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Book a strategy call"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-[1.75rem] bg-white p-7 shadow-2xl sm:rounded-[1.75rem] sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="eyebrow eyebrow-light">Free Strategy Call</span>
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900">
                  Tell me about your business
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {formData.service}
                </p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="shrink-0 rounded-full border border-slate-200 p-2 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {formSuccess ? (
              <div className="mt-8 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-9 w-9" />
                </span>
                <h4 className="mt-5 text-xl font-extrabold text-slate-900">
                  Inquiry received, {formData.name.split(" ")[0] || "friend"}!
                </h4>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
                  I will get back to you shortly. Want a faster reply? Continue the conversation
                  on WhatsApp.
                </p>
                <a
                  href={whatsappUrl || whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-7 w-full"
                >
                  <MessageSquare className="h-4 w-4" />
                  Continue on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="mt-7 space-y-4">
                {(
                  [
                    { key: "name", label: "Your name", type: "text", required: true, placeholder: "e.g. Rahim Uddin" },
                    { key: "phone", label: "Phone / WhatsApp number", type: "tel", required: true, placeholder: "01XXXXXXXXX" },
                    { key: "email", label: "Email", type: "email", required: false, placeholder: "you@business.com" },
                    { key: "businessName", label: "Business / Page name", type: "text", required: false, placeholder: "Your brand name" },
                  ] as const
                ).map((field) => (
                  <div key={field.key}>
                    <label
                      htmlFor={`booking-${field.key}`}
                      className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-slate-500"
                    >
                      {field.label}
                      {field.required && <span className="text-rose-500"> *</span>}
                    </label>
                    <input
                      id={`booking-${field.key}`}
                      type={field.type}
                      required={field.required}
                      placeholder={field.placeholder}
                      value={formData[field.key]}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, [field.key]: e.target.value }))
                      }
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 outline-none transition-colors placeholder:font-medium placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    />
                  </div>
                ))}
                <div>
                  <label
                    htmlFor="booking-message"
                    className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-slate-500"
                  >
                    What do you want to achieve?
                  </label>
                  <textarea
                    id="booking-message"
                    rows={3}
                    placeholder="e.g. I sell fashion products on Facebook, ads are running but orders are low…"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className="w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 outline-none transition-colors placeholder:font-medium placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </div>
                <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
                  {submitting ? "Sending…" : "Request My Free Audit"}
                  {!submitting && <ArrowRight className="h-4 w-4" />}
                </button>
                <p className="text-center text-xs font-medium text-slate-400">
                  No spam, no obligation. Your details stay with me.
                </p>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ================= CASE STUDY MODAL ================= */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-[#04070f]/70 backdrop-blur-sm sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[1.75rem] bg-white shadow-2xl sm:rounded-[1.75rem]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-slate-100">
              <Image
                src={resolveCaseImage(selectedProject.image)}
                alt={`${selectedProject.category} — illustrative photography`}
                fill
                className="object-cover"
                unoptimized
              />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 rounded-full bg-[#060a16]/70 p-2 text-white backdrop-blur-md transition-colors hover:bg-[#060a16]"
                aria-label="Close case study"
              >
                <X className="h-5 w-5" />
              </button>
              <span className="absolute left-4 top-4 rounded-full bg-[#060a16]/80 px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                {selectedProject.category}
              </span>
            </div>
            <div className="p-7 sm:p-9">
              {selectedProject.client && (
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-blue-700">
                  {selectedProject.client}
                </p>
              )}
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {selectedProject.title}
              </h3>
              <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-slate-50 p-5">
                {[selectedProject.metric1, selectedProject.metric2].map((metric) => (
                  <div key={metric.label}>
                    <dd className="font-mono text-3xl font-extrabold tracking-tight text-slate-900">
                      {metric.value}
                    </dd>
                    <dt className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                      {metric.label}
                    </dt>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-sm leading-relaxed text-slate-600 sm:text-base">
                {selectedProject.fullDetails || selectedProject.description}
              </p>
              {selectedProject.deliverables && selectedProject.deliverables.length > 0 && (
                <>
                  <h4 className="mt-7 text-sm font-extrabold uppercase tracking-wider text-slate-900">
                    What was delivered
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm font-semibold text-slate-600">
                    {selectedProject.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => {
                    const title = selectedProject.title;
                    setSelectedProject(null);
                    openModalWithPackage(`Consultation on ${title}`);
                  }}
                  className="btn-primary flex-1"
                >
                  I Want Results Like This
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={`https://wa.me/${phoneDigits}?text=${encodeURIComponent(
                    `Hi Tazul, I saw your case study "${selectedProject.title}". I want to achieve similar results for my business.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-light"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-600" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
