// Real campaign results shared by Tazul Shahin (2026-12-28), read from his
// ad account for the last 90 days. Only these verified numbers are shown;
// do not add metrics without a fresh verified read and Tazul's approval.
const results = [
  {
    brand: "Fashion Door",
    context: "Sales campaign · Oct 2026",
    headline: "6.17x ROAS",
    details: "27 purchases · $44.41 ad spend",
  },
  {
    brand: "Fashion Door",
    context: "Sales campaign · Oct 2026",
    headline: "5.49x ROAS",
    details: "13 purchases · $17.12 ad spend",
  },
  {
    brand: "Limelight Studio",
    context: "Lightroom preset website sales · Dec 2026",
    headline: "3.24x ROAS",
    details: "9 purchases · $12.95 ad spend · 39,097 impressions",
  },
  {
    brand: "Limelight Studio",
    context: "Engagement campaign · Dec 2026",
    headline: "577 conversations",
    details: "Messaging conversations started · 56,450 impressions",
  },
  {
    brand: "BAHO BAI",
    context: "Engagement campaign · Oct–Nov 2026",
    headline: "1,859 conversations",
    details: "Messaging conversations started · 185,417 impressions",
  },
  {
    brand: "Nourin Fashion Zone",
    context: "Campaign results · Nov 2026",
    headline: "161 conversations",
    details: "13 purchases tracked · 25,366 impressions",
  },
];

export default function ResultsProof() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28" id="results-proof">
      <div className="container-x">
        <div className="mb-12 max-w-2xl">
          <span className="eyebrow eyebrow-light">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-dot" />
            Results / Proof
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            Recent campaign results, <span className="text-gradient-light">last 90 days</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Real numbers from live client campaigns — 139 tracked purchases across campaigns
            in the last 90 days. Small budgets, measured honestly.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((r) => (
            <article
              key={`${r.brand}-${r.headline}-${r.context}`}
              className="card-premium flex flex-col gap-3 p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-extrabold leading-tight tracking-tight text-slate-900">
                    {r.brand}
                  </h3>
                  <p className="mt-1 text-xs font-semibold leading-snug text-slate-500">
                    {r.context}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Verified
                </span>
              </div>
              <p className="text-3xl font-black tracking-tight text-slate-900">{r.headline}</p>
              <p className="text-sm leading-relaxed text-slate-600">{r.details}</p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs leading-relaxed text-slate-500">
          Past campaign results do not guarantee future performance. Results vary by product,
          budget and market.
        </p>
      </div>
    </section>
  );
}
