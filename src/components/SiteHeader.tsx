"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, MessageSquare } from "lucide-react";

interface SiteHeaderProps {
  phone?: string;
}

export default function SiteHeader({ phone = "+8801629105607" }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Packages", href: "/packages" },
    { label: "Clients", href: "/clients" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  const whatsappHref = `https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    "Hi Tazul, I am visiting your portfolio and want to discuss a complete ads & website solution for my business."
  )}`;

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 rounded-2xl border px-4 transition-all duration-300 sm:px-5 ${
          scrolled
            ? "border-slate-200 bg-white/92 shadow-[0_18px_40px_-20px_rgba(11,18,38,0.28)] backdrop-blur-xl"
            : "border-slate-200/80 bg-white/85 backdrop-blur-lg"
        }`}
      >
        {/* Brand */}
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Tazul Shahin — home">
          <img src="/logo.svg" alt="" width={44} height={44} className="h-11 w-11 shrink-0 rounded-xl" />
          <span className="leading-none">
            <span className="block text-[15px] font-black tracking-tight text-slate-900">
              TAZUL <span className="text-gradient-light">SHAHIN</span>
            </span>
            <span className="mt-1 hidden font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500 sm:block">
              Performance Marketer
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-sm font-bold transition-colors ${
                  active
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-extrabold text-emerald-700 transition-colors hover:bg-emerald-100"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            WhatsApp
          </a>
          <Link
            href="/contact"
            className="primary-gradient-bg glow-button inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-extrabold text-white"
          >
            Book Strategy Call
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-emerald-200 bg-emerald-50 p-2.5 text-emerald-700"
            aria-label="Chat on WhatsApp"
          >
            <MessageSquare className="h-4 w-4" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-800"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-slate-200 bg-white/97 p-4 shadow-2xl backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-bold ${
                    active ? "bg-blue-50 text-blue-700" : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4 opacity-50" />
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 space-y-2.5 border-t border-slate-200 pt-4">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="primary-gradient-bg flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-extrabold text-white"
            >
              Book Free Strategy Call
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 py-3.5 text-sm font-extrabold text-emerald-700"
            >
              <MessageSquare className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
