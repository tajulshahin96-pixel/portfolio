import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { clientWork } from "@/lib/clients";

const styles = [
  "font-extrabold tracking-tight",
  "font-black uppercase tracking-wide",
  "font-bold italic",
  "font-extrabold uppercase tracking-[0.18em]",
  "font-black tracking-tight",
];

export default function ClientWall() {
  return (
    <section className="border-b border-slate-200 bg-white py-16 sm:py-20" aria-label="Live client work">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow eyebrow-light">Live Client Work</span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Real brands. <span className="text-blue-700">Live right now.</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
              Every brand below links to the live website or page I work on. Click and verify.
            </p>
          </div>
          <Link href="/clients" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-extrabold text-blue-700 hover:text-blue-800">
            All client work <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {clientWork.map((c, i) => {
            const href = c.website || c.facebook;
            const inner = (
              <>
                <span className="mb-3 flex h-12 items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.logo} alt={`${c.name} logo`} className="max-h-12 max-w-[9rem] object-contain object-left" loading="lazy" />
                </span>
                <span className={`text-base text-slate-800 transition-colors group-hover:text-blue-700 sm:text-lg ${styles[i % styles.length]}`}>
                  {c.name.replace(" — MASSORA", "")}
                </span>
                <span className="mt-1 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {c.status}
                  {href && <ArrowUpRight className="h-3 w-3" />}
                </span>
              </>
            );
            const cls = "group flex h-full flex-col justify-center rounded-2xl border border-slate-200 bg-slate-50/60 px-5 py-5 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-[0_16px_36px_-18px_rgba(11,18,38,0.25)]";
            return (
              <li key={c.name}>
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </li>
            );
          })}
          <li>
            <Link href="/free-audit" className="group flex h-full flex-col justify-center rounded-2xl bg-slate-900 px-5 py-5 text-white transition-all hover:-translate-y-0.5 hover:bg-slate-800">
              <span className="text-base font-extrabold sm:text-lg">Your brand next?</span>
              <span className="mt-1 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-blue-100">
                Get a free audit <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
