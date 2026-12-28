"use client";
import React, { useState } from "react";
import { CheckCircle2, Loader2, MessageSquare, Send } from "lucide-react";

export default function FreeAuditForm({ phone }: { phone: string }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", link: "", spend: "", problem: "" });
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [waUrl, setWaUrl] = useState("");
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));
  const digits = phone.replace(/[^0-9]/g, "");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    const message = [
      "FREE AUDIT REQUEST",
      `Store/Page link: ${form.link || "not provided"}`,
      `Monthly ad spend: ${form.spend || "not provided"}`,
      `Biggest problem: ${form.problem}`,
    ].join("\n");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name, email: form.email, phone: form.phone,
          service: "Free Ad Account Audit", budget: form.spend,
          subject: "Free Audit Request", message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error(data.message || "failed");
      setWaUrl(data.whatsappRedirect || `https://wa.me/${digits}`);
      setState("done");
    } catch {
      setWaUrl(`https://wa.me/${digits}?text=${encodeURIComponent(`Hi Tazul, I'm ${form.name}. I want a free audit. Link: ${form.link}. Problem: ${form.problem}`)}`);
      setState("error");
    }
  }

  const inputCls = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";
  const labelCls = "mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-slate-500";

  if (state === "done" || state === "error") {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h3 className="mt-4 text-xl font-extrabold text-slate-900">
          {state === "done" ? "Audit request received" : "Almost there — send it on WhatsApp"}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
          {state === "done"
            ? "I personally review every audit request and reply with the findings and next steps. Want a faster reply? Message me on WhatsApp now."
            : "The form could not be delivered, so send the same details on WhatsApp instead — I reply personally."}
        </p>
        <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 inline-flex">
          <MessageSquare className="h-4 w-4" /> Continue on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(11,18,38,0.25)] sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="audit-name" className={labelCls}>Your name *</label>
          <input id="audit-name" required value={form.name} onChange={set("name")} className={inputCls} placeholder="Your full name" />
        </div>
        <div>
          <label htmlFor="audit-email" className={labelCls}>Email *</label>
          <input id="audit-email" type="email" required value={form.email} onChange={set("email")} className={inputCls} placeholder="you@business.com" />
        </div>
        <div>
          <label htmlFor="audit-phone" className={labelCls}>WhatsApp number</label>
          <input id="audit-phone" value={form.phone} onChange={set("phone")} className={inputCls} placeholder="+8801XXXXXXXXX" />
        </div>
        <div>
          <label htmlFor="audit-spend" className={labelCls}>Monthly ad spend</label>
          <select id="audit-spend" value={form.spend} onChange={set("spend")} className={inputCls}>
            <option value="">Select a range</option>
            <option>Not running ads yet</option>
            <option>Under $300</option>
            <option>$300 – $1,000</option>
            <option>$1,000 – $5,000</option>
            <option>Over $5,000</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="audit-link" className={labelCls}>Website / landing page / Facebook page link</label>
          <input id="audit-link" value={form.link} onChange={set("link")} className={inputCls} placeholder="https://yourstore.com" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="audit-problem" className={labelCls}>Your biggest problem right now *</label>
          <textarea id="audit-problem" required rows={4} value={form.problem} onChange={set("problem")} className={inputCls}
            placeholder="Example: Ads get clicks and add-to-carts, but orders stopped. Cost per order keeps rising…" />
        </div>
      </div>
      <button type="submit" disabled={state === "sending"} className="btn-primary mt-6 w-full justify-center disabled:opacity-60">
        {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {state === "sending" ? "Sending…" : "Request My Free Audit"}
      </button>
      <p className="mt-4 text-center text-xs leading-relaxed text-slate-500">
        No spam, no obligation. You get the findings either way — then decide.
      </p>
    </form>
  );
}
