import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { defaultSiteContent } from "@/lib/types";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { blogPosts, getPost } from "@/lib/blog";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({ title: post.title, description: post.description, path: `/blog/${post.slug}`, keywords: post.keywords, image: { url: post.image, alt: post.imageAlt } });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const profile = defaultSiteContent.profile;
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "Article",
      headline: post.title, description: post.description,
      inLanguage: post.lang === "bn" ? "bn" : "en",
      datePublished: post.date, dateModified: post.date,
      author: { "@type": "Person", name: "TAZUL SHAHIN", url: `${SITE_URL}/about` },
      publisher: { "@type": "Person", name: "TAZUL SHAHIN", url: SITE_URL },
      mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`, image: post.image.startsWith("http") ? post.image : `${SITE_URL}${post.image}`,
    },
    {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader phone={profile.phone} />
      <main className="pb-24 pt-32 sm:pt-40">
        <article lang={post.lang} className="container-x">
          <div className="mx-auto max-w-3xl">
            <Link href="/blog" className="text-sm font-extrabold text-blue-700 hover:text-blue-800">← All guides</Link>
            <p className="mt-8 text-xs font-bold uppercase tracking-wide text-blue-700">{post.category}</p>
            <h1 className="mt-4 text-3xl font-extrabold leading-[1.2] tracking-tight sm:text-[2.6rem]">{post.title}</h1>
            <p className="mt-5 text-sm font-semibold text-slate-500">
              By <Link href="/about" className="text-blue-700 hover:text-blue-800">TAZUL SHAHIN</Link> · {post.date} · {post.readingMinutes} min read
            </p>
            <figure className="mt-10 overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
              <Image src={post.image} alt={post.imageAlt} width={1200} height={675} priority className="aspect-[16/9] w-full object-cover" />
            </figure>
            <p className="mt-8 text-lg leading-relaxed text-slate-700">{post.intro}</p>
            {post.sections.map((section) => (
              <section key={section.heading} className="mt-12">
                <h2 className="text-2xl font-extrabold tracking-tight">{section.heading}</h2>
                {section.paragraphs.map((para, i) => (
                  <p key={i} className="mt-4 leading-relaxed text-slate-700">{para}</p>
                ))}
                {section.bullets && (
                  <ul className="mt-5 space-y-3">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex gap-3 leading-relaxed text-slate-700">
                        <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-blue-600" /><span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <section className="mt-14">
              <h2 className="text-2xl font-extrabold tracking-tight">{post.lang === "bn" ? "সাধারণ প্রশ্ন" : "Common questions"}</h2>
              <div className="mt-6 space-y-4">
                {post.faqs.map((f) => (
                  <details key={f.q} className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-5">
                    <summary className="cursor-pointer list-none font-extrabold tracking-tight marker:hidden">{f.q}</summary>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
            <div className="mt-14 rounded-3xl bg-slate-900 px-8 py-10 text-white">
              <h2 className="text-2xl font-extrabold tracking-tight">
                {post.lang === "bn" ? "আপনার account-টা দেখে দেব?" : "Want me to look at your account?"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {post.lang === "bn"
                  ? "Free audit-এ আপনার ad account, tracking আর checkout personally review করে পরিষ্কার findings পাঠাব।"
                  : "Request a free audit — personal review of your ad account, tracking and checkout, with clear findings."}
              </p>
              <Link href="/free-audit" className="btn-primary mt-6 inline-flex">Free audit <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <nav className="mt-12 border-t border-slate-200 pt-8">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Related</p>
              <ul className="mt-4 space-y-2">
                {post.related.map((r) => (
                  <li key={r.href}><Link href={r.href} className="font-bold text-blue-700 hover:text-blue-800">{r.label}</Link></li>
                ))}
              </ul>
            </nav>
          </div>
        </article>
      </main>
      <SiteFooter phone={profile.phone} email={profile.email} location={profile.location} />
    </div>
  );
}
