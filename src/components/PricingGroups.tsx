"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { PackageItem } from "@/lib/types";

const GROUPS: {
  key: NonNullable<PackageItem["category"]>;
  title: string;
  subtitle: string;
  grid: string;
}[] = [
  {
    key: "website",
    title: "Website Development",
    subtitle: "One-time payment · $200 – $1,000 depending on package",
    grid: "md:grid-cols-2 xl:grid-cols-4",
  },
  {
    key: "marketing",
    title: "Digital Marketing & Ads Management",
    subtitle: "Monthly service · advertising budget is always separate",
    grid: "md:grid-cols-2 max-w-4xl mx-auto w-full",
  },
  {
    key: "seo",
    title: "SEO Services",
    subtitle: "Monthly service · grow your Google ranking and traffic",
    grid: "max-w-xl mx-auto w-full",
  },
];

export default function PricingGroups({
  packages,
  onSelect,
}: {
  packages: PackageItem[];
  onSelect?: (label: string) => void;
}) {
  return (
    <div className="space-y-16">
      {GROUPS.map((group) => {
        const items = packages.filter((p) => p.category === group.key);
        if (!items.length) return null;
        return (
          <div key={group.key}>
            <div className="mb-8 text-center">
              <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {group.title}
              </h3>
              <p className="mt-2 text-sm font-semibold text-blue-700">{group.subtitle}</p>
            </div>
            <div className={`grid gap-6 [&>*]:min-w-0 ${group.grid}`}>
              {items.map((pkg) => (
                <article
                  key={pkg.id}
                  className={
                    pkg.popular
                      ? "relative flex min-w-0 flex-col rounded-[1.75rem] border-2 border-blue-600 bg-white p-7 text-slate-900 shadow-[0_32px_56px_-24px_rgba(37,99,235,0.45)]"
                      : "card-premium flex min-w-0 flex-col rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-2xs"
                  }
                >
                  {pkg.badge && (
                    <span
                      className={`mb-5 inline-flex w-fit rounded-full px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] ${
                        pkg.popular
                          ? "primary-gradient-bg text-white"
                          : "bg-blue-50 text-blue-700 ring-1 ring-blue-100"
                      }`}
                    >
                      {pkg.badge}
                    </span>
                  )}
                  <h4 className="break-words text-lg font-extrabold leading-snug tracking-tight text-slate-900">
                    {pkg.name}
                  </h4>
                  <p className="mt-4 flex flex-wrap items-baseline gap-x-1.5">
                    <span className="font-mono text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                      {pkg.price}
                    </span>
                    {pkg.period && (
                      <span className="text-sm font-bold text-slate-500">
                        {pkg.period === "one-time" ? "· one-time" : pkg.period}
                      </span>
                    )}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{pkg.description}</p>
                  <ul className="mt-6 space-y-3 border-t border-slate-100 pt-6 text-[13px] font-semibold leading-relaxed text-slate-600">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            pkg.popular ? "text-emerald-600" : "text-blue-600"
                          }`}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    {onSelect ? (
                      <button
                        onClick={() =>
                          onSelect(
                            `${pkg.name} (${pkg.price}${pkg.period ? ` ${pkg.period}` : ""})`
                          )
                        }
                        className={pkg.popular ? "btn-primary w-full" : "btn-ghost-light w-full"}
                      >
                        Start With This Package
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <Link
                        href={`/contact?package=${encodeURIComponent(
                          `${pkg.name} (${pkg.price}${pkg.period ? ` ${pkg.period}` : ""})`
                        )}`}
                        className={`flex w-full items-center justify-center gap-1.5 rounded-xl py-3.5 text-xs font-bold transition-all ${
                          pkg.popular
                            ? "primary-gradient-bg text-white glow-button shadow-xs"
                            : "border border-slate-300 bg-slate-50/50 text-slate-800 hover:border-blue-600 hover:text-blue-600"
                        }`}
                      >
                        Get Started
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
            {group.key === "website" && (
              <div className="mx-auto mt-8 flex max-w-4xl items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-left">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <p className="text-sm leading-relaxed text-slate-700">
                  <span className="font-extrabold text-slate-900">Paid separately by client:</span>{" "}
                  domain registration, web hosting, VPS &amp; server, database &amp; third-party
                  services, and premium plugins / subscriptions are not included in the website
                  package price.
                </p>
              </div>
            )}
            {group.key === "marketing" && (
              <p className="mt-6 text-center text-sm font-bold text-slate-600">
                Advertising budget is separate from the service charge.
              </p>
            )}
          </div>
        );
      })}
      <p className="text-center text-xs font-semibold text-slate-500">
        All prices are in US Dollars (USD).
      </p>
    </div>
  );
}
