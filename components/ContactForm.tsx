"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { site } from "@/content/site";
import { solutions } from "@/content/services";

/**
 * Contact form. Each enquiry is posted to the same Google Apps Script (Google Sheet)
 * the previous mintaera.com used, with the same field names.
 */
export default function ContactForm({ service = "" }: { service?: string }) {
  const [sent, setSent] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const options = [...solutions.map((s) => s.name), "Not sure yet"];

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const name = get("name");
    if (get("hp")) {
      setSent(name.split(" ")[0]);
      return;
    }
    setSending(true);
    setError(false);
    const data = new URLSearchParams({
      name,
      email: get("email"),
      company: get("company"),
      website: get("website"),
      service: get("service"),
      message: get("message"),
      page: window.location.pathname.replace(/^\/+|\/+$/g, "") || "home",
      hp: "",
    });
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 15000);
      const res = await fetch(site.sheetUrl, { method: "POST", body: data, signal: ctrl.signal });
      clearTimeout(t);
      const text = await res.text();
      if (!/"ok"\s*:\s*true/.test(text)) throw new Error("not ok");
      form.reset();
      setSent(name.split(" ")[0]);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  }

  const field =
    "w-full rounded-xl border border-line bg-paper px-4 py-3.5 text-sm text-ink outline-none transition placeholder:text-ink/35 focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10";

  if (sent !== null) {
    return (
      <div role="status" className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-3xl bg-white p-10 text-center text-ink">
        <CheckCircle2 size={48} className="text-brand" strokeWidth={1.4} />
        <h3 className="mt-5 text-2xl font-light">Thanks{sent ? `, ${sent}` : ""}. We’ve received your message.</h3>
        <p className="mt-2 text-sm text-ink/55">We’ll read it carefully and get back to you soon.</p>
        <button onClick={() => setSent(null)} className="mt-6 text-sm text-brand">Send another message</button>
      </div>
    );
  }

  return (
    <form id="contact-form" onSubmit={onSubmit} className="relative scroll-mt-28 rounded-3xl bg-white p-7 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,.5)] md:p-10">
      <h3 className="text-2xl font-light">Tell us where growth feels stuck</h3>
      <p className="mt-1 text-sm text-ink/50">It takes less than a minute.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs text-ink/60">Full name *</span>
          <input name="name" required autoComplete="name" className={field} placeholder="Jane Smith" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs text-ink/60">Business email *</span>
          <input name="email" type="email" required autoComplete="email" className={field} placeholder="jane@company.com" />
        </label>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs text-ink/60">Company *</span>
          <input name="company" required autoComplete="organization" className={field} placeholder="Company name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs text-ink/60">Website (optional)</span>
          <input name="website" type="url" className={field} placeholder="https://" />
        </label>
      </div>
      <fieldset className="mt-5">
        <legend className="mb-2 text-xs text-ink/60">What would you like help with?</legend>
        <div className="flex flex-wrap gap-2">
          {options.map((o) => (
            <label key={o} className="cursor-pointer">
              <input type="radio" name="service" value={o} defaultChecked={o === service} className="peer sr-only" />
              <span className="inline-flex items-center rounded-full border border-line bg-paper px-3.5 py-2 text-xs text-ink/65 transition peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-brand/20 hover:border-brand/50">
                {o}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="mt-5 block">
        <span className="mb-1.5 block text-xs text-ink/60">Tell us about your business challenges *</span>
        <textarea name="message" required minLength={10} rows={5} className={`${field} resize-none`} placeholder="What’s holding growth back right now?" />
      </label>
      {/* honeypot: hidden from people, bots fill it in */}
      <input type="text" name="hp" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      {error && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          Something went wrong sending your message. Please try again, email <a href={`mailto:${site.email}`} className="font-medium underline">{site.email}</a> or call us on {site.phone}.
        </p>
      )}
      <button type="submit" disabled={sending} className="btn-primary mt-6 w-full !py-4 disabled:cursor-wait disabled:opacity-70">
        {sending ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            Let’s Talk <ArrowRight size={16} />
          </>
        )}
      </button>
      <p className="mt-4 text-center text-xs text-ink/40">We’ll only use your details to get back to you.</p>
    </form>
  );
}
