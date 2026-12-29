"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageSquare } from "lucide-react";
import { LinkedinIcon, YoutubeIcon } from "@/components/BrandIcons";
import { SOCIALS } from "@/lib/site";

interface SiteFooterProps {
  phone?: string;
  email?: string;
  location?: string;
}

const navLinks = [
  { label: "Digital Marketing Expert in Bangladesh", href: "/" },
  { label: "Digital Marketing Services", href: "/services" },
  { label: "Growth Packages & Pricing", href: "/packages" },
  { label: "Live Client Work", href: "/clients" },
  { label: "Client Case Studies & Results", href: "/case-studies" },
  { label: "About Tazul Shahin", href: "/about" },
  { label: "Free Ad Account & Funnel Audit", href: "/free-audit" },
  { label: "Blog & Guides", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  { label: "Facebook & Meta Ads Expert in Bangladesh", href: "/facebook-ads-expert-bangladesh" },
  { label: "Meta Pixel & Conversions API (CAPI) Setup", href: "/meta-capi-setup" },
  { label: "COD Landing Page Design in Bangladesh", href: "/landing-page-design-bangladesh" },
  { label: "Google Ads Expert in Bangladesh", href: "/google-ads-expert-bangladesh" },
  { label: "Video Creatives & Order Recovery", href: "/services" },
];

export default function SiteFooter({
  phone = "+8801629105607",
  email = "tajulshahin96@gmail.com",
  location = "Dhaka, Bangladesh",
}: SiteFooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-white text-slate-600">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/70 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-indigo-200/25 blur-[120px]"
      />
      <div className="container-x relative pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 border-b border-slate-200 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Tazul Shahin — home">
              <img src="/logo.svg" alt="" width={44} height={44} className="h-11 w-11 shrink-0 rounded-xl" />
              <span className="text-lg font-black tracking-tight text-slate-900">
                TAZUL <span className="text-gradient-light">SHAHIN</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-600">
              Helping businesses in Bangladesh and worldwide scale profitably with complete
              sales funnels: high-speed COD landing pages, scroll-stopping video ads, and
              server-side Meta CAPI tracking.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-dot" />
              Available for new projects
            </span>
          </div>

          {/* Navigation */}
          <nav className="lg:col-span-3" aria-label="Footer">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Navigation
            </h4>
            <ul className="mt-5 space-y-3 text-sm font-medium text-slate-600">
              {navLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href} className="transition-colors hover:text-blue-700">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
              What I Deliver
            </h4>
            <ul className="mt-5 space-y-3 text-sm font-medium text-slate-600">
              {serviceLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href} className="transition-colors hover:text-blue-700">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Direct Contact
            </h4>
            <ul className="mt-5 space-y-3.5 text-sm text-slate-600">
              <li>
                <a
                  href={`https://wa.me/${phone.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-emerald-700 transition-colors hover:text-emerald-800"
                >
                  <MessageSquare className="h-4 w-4 shrink-0" />
                  {phone}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 break-all transition-colors hover:text-blue-700"
                >
                  <Mail className="h-4 w-4 shrink-0 text-blue-600" />
                  {email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-slate-500" />
                {location}
              </li>
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-blue-700">
                    {social.label === "LinkedIn" ? <LinkedinIcon className="h-4 w-4 shrink-0 text-blue-600" /> : <YoutubeIcon className="h-4 w-4 shrink-0 text-blue-600" />}
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs font-medium text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Tazul Shahin. All rights reserved. Performance
            marketing &amp; web development.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/services" className="transition-colors hover:text-blue-700">
              Services
            </Link>
            <span aria-hidden>·</span>
            <Link href="/clients" className="transition-colors hover:text-blue-700">
              Clients
            </Link>
            <span aria-hidden>·</span>
            <Link href="/contact" className="transition-colors hover:text-blue-700">
              Contact
            </Link>
            <span aria-hidden>·</span>
            <Link href="/privacy-policy" className="transition-colors hover:text-blue-700">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
