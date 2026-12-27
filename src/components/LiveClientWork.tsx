import Link from "next/link";
import { ArrowRight, ExternalLink, Globe } from "lucide-react";
import { clientWork, ClientWork } from "@/lib/clients";

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function ClientCard({ client }: { client: ClientWork }) {
  return (
    <article className="bg-white border border-slate-200 rounded-3xl p-6 flex flex-col gap-4 shadow-xs hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="w-12 h-12 rounded-2xl primary-gradient-bg text-white font-black flex items-center justify-center shrink-0">
            {initials(client.name)}
          </span>
          <div>
            <h3 className="font-extrabold text-slate-900 leading-tight">{client.name}</h3>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">{client.category}</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-black uppercase tracking-wider whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          {client.status}
        </span>
      </div>

      <p className="text-sm text-slate-600 leading-relaxed">{client.description}</p>

      <div className="flex flex-wrap gap-2">
        {client.services.map((s) => (
          <span
            key={s}
            className="px-2.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-bold"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap gap-2 pt-1">
        {client.website && (
          <a
            href={client.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-700 transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            Visit Live Website
            <ExternalLink className="w-3 h-3 opacity-70" />
          </a>
        )}
        {client.facebook && (
          <a
            href={client.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1877F2] text-white text-xs font-bold hover:bg-[#1466d6] transition-colors"
          >
            Visit Facebook Page
            <ExternalLink className="w-3 h-3 opacity-70" />
          </a>
        )}
      </div>
    </article>
  );
}

export default function LiveClientWork({ limit }: { limit?: number }) {
  const clients = limit ? clientWork.slice(0, limit) : clientWork;
  return (
    <section className="py-24 sm:py-32 bg-[#F8FAFC]" id="live-client-work">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-6">
          <div>
            <span className="px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-xs font-bold uppercase tracking-wider mb-4 inline-block whitespace-nowrap">
              Live Client Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Brands I Work With <span className="text-blue-600">Right Now</span>
            </h2>
            <p className="text-slate-600 text-base mt-2 max-w-xl leading-relaxed">
              No stock screenshots, no borrowed logos. These are real businesses with live
              websites and Facebook pages — click through and verify the work yourself.
            </p>
          </div>
          {limit && (
            <Link
              href="/clients"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 bg-white text-sm font-bold text-slate-800 hover:border-blue-400 hover:text-blue-700 transition-colors shrink-0"
            >
              See All Clients
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {clients.map((client) => (
            <ClientCard key={client.name} client={client} />
          ))}
        </div>
      </div>
    </section>
  );
}
