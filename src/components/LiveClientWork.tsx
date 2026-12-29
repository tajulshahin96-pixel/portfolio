import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe } from "lucide-react";
import { clientWork, ClientWork } from "@/lib/clients";

export function ClientCard({ client }: { client: ClientWork }) {
  return (
    <article className="card-premium group flex flex-col gap-5 p-6 sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-[4.5rem] w-40 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white px-3 py-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={client.logo}
            alt={`${client.name} logo`}
            className="max-h-full max-w-full object-contain"
            loading="lazy"
          />
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-dot" />
          {client.status}
        </span>
      </div>
      <div>
        <h3 className="text-lg font-extrabold leading-tight tracking-tight text-slate-900">
          {client.name}
        </h3>
        <p className="mt-1 text-xs font-semibold leading-snug text-slate-500">
          {client.category}
        </p>
      </div>

      <p className="text-sm leading-relaxed text-slate-600">{client.description}</p>

      <div className="flex flex-wrap gap-2">
        {client.services.map((s) => (
          <span
            key={s}
            className="rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-700"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap gap-2 border-t border-slate-100 pt-5">
        {client.website && (
          <a
            href={client.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-blue-700 px-4 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-blue-700"
          >
            <Globe className="h-3.5 w-3.5" />
            Visit Live Website
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
          </a>
        )}
        {client.facebook && (
          <a
            href={client.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1877F2] px-4 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-[#1466d6]"
          >
            Visit Facebook Page
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
          </a>
        )}
      </div>
    </article>
  );
}

export default function LiveClientWork({ limit }: { limit?: number }) {
  const clients = limit ? clientWork.slice(0, limit) : clientWork;
  return (
    <section className="bg-white py-20 sm:py-28" id="live-client-work">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow eyebrow-light">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-dot" />
              Live Client Work
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Brands I work with <span className="text-gradient-light">right now</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Real brands with their own logos, live websites and Facebook pages — click
              through and verify the work yourself.
            </p>
          </div>
          {limit && (
            <Link href="/clients" className="btn-ghost-light shrink-0 !px-6 !py-3 text-sm">
              See All Clients
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {clients.map((client) => (
            <ClientCard key={client.name} client={client} />
          ))}
        </div>
      </div>
    </section>
  );
}
