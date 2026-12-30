import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { defaultSiteContent } from "@/lib/types";
import { pageMetadata } from "@/lib/seo";
import { blogPosts } from "@/lib/blog";

export const metadata = pageMetadata({
  title: "Blog — Facebook Ads, CAPI & COD E-commerce Guides",
  description: "Practical Bangla and English guides by TAZUL SHAHIN on Facebook ads cost and ad creative targeting in Bangladesh, Meta CAPI tracking, and reducing COD order cancellations.",
  path: "/blog",
  keywords: ["facebook ads bangladesh blog", "meta capi guide", "cod ecommerce bangladesh"],
});

export default function BlogPage() {
  const profile = defaultSiteContent.profile;
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <SiteHeader phone={profile.phone} />
      <main className="pb-24 pt-32 sm:pt-40">
        <div className="container-x">
          <span className="eyebrow eyebrow-light">Blog</span>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl">
            Practical guides, from real campaigns.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            No theory copied from elsewhere — what I actually see in Bangladesh e-commerce ad
            accounts, tracking setups and COD funnels, written in Bangla and English.
          </p>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {blogPosts.map((post) => (
              <article key={post.slug} className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <Link href={`/blog/${post.slug}`} aria-label={post.title}>
                  <Image src={post.image} alt={post.imageAlt} width={1200} height={675} className="aspect-[16/9] w-full object-cover" />
                </Link>
                <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wide text-blue-700">
                  <span>{post.category}</span>
                  <span className="text-slate-400">{post.lang === "bn" ? "বাংলা" : "English"}</span>
                </div>
                <h2 className="mt-4 text-xl font-extrabold leading-snug tracking-tight">
                  <Link href={`/blog/${post.slug}`} className="hover:text-blue-800">{post.title}</Link>
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{post.description}</p>
                <p className="mt-5 text-xs font-semibold text-slate-500">
                  TAZUL SHAHIN · {post.date} · {post.readingMinutes} min read
                </p>
                <Link href={`/blog/${post.slug}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-blue-700 hover:text-blue-800">
                  Read guide <ArrowRight className="h-4 w-4" />
                </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-16 rounded-3xl bg-slate-900 px-8 py-10 text-white sm:px-12">
            <h2 className="text-2xl font-extrabold tracking-tight">Want me to look at your account?</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
              Request a free audit of your ad account, Pixel/CAPI tracking and COD checkout —
              personal review, clear findings, no obligation.
            </p>
            <Link href="/free-audit" className="btn-primary mt-6 inline-flex">Get a free audit <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </main>
      <SiteFooter phone={profile.phone} email={profile.email} location={profile.location} />
    </div>
  );
}
