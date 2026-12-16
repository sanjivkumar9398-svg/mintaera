import { ArrowRight, Quote, Check, Search, Map, Wrench, LineChart, Expand, Globe2 } from "lucide-react";
import { Reveal, SectionHead } from "./ui";
import { evolution, testimonials, process, why, engagement, site } from "@/content/site";

/** Dark band: "The market has changed" — evolution timeline, global reach, what we help with. */
export function Evolution() {
  return (
    <section id="approach" data-header="dark" className="relative scroll-mt-20 overflow-hidden bg-ink-900 py-20 text-white md:py-28">
      <div className="grid-lines absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-brand/20 blur-[140px]" />
      <div className="container relative">
        <SectionHead eyebrow={evolution.eyebrow} title={evolution.title} accent={evolution.titleAccent} dark />

        {/* evolution timeline */}
        <Reveal className="mt-14">
          <ol className="relative grid grid-cols-2 gap-6 md:grid-cols-4">
            <span className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-white/10 via-brand/60 to-brand-300 md:block" aria-hidden />
            {evolution.stages.map((st, i) => {
              const last = i === evolution.stages.length - 1;
              return (
                <li key={st} className="relative">
                  <span
                    className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full text-sm ${
                      last ? "bg-brand text-white shadow-[0_0_40px_rgba(14,156,142,.7)]" : "border border-white/20 bg-ink-900 text-white/60"
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <p className={`mt-4 text-lg font-light ${last ? "text-brand-300" : "text-white/80"}`}>{st}</p>
                </li>
              );
            })}
          </ol>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <Reveal className="space-y-5">
            {evolution.paragraphs.map((p) => (
              <p key={p} className="text-base font-light leading-relaxed text-white/65 md:text-lg">{p}</p>
            ))}
            <div className="flex flex-wrap gap-2 pt-3">
              {evolution.regions.map((r) => (
                <span key={r} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs text-white/75">
                  <Globe2 size={12} className="text-brand-300" /> {r}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8">
              <p className="text-xs uppercase tracking-[0.18em] text-brand-300">{evolution.helpTitle}</p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {evolution.help.map((h) => (
                  <li key={h} className="flex gap-3 text-[15px] font-light leading-snug text-white/85">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/25 text-brand-200"><Check size={12} /></span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <figure className="flex flex-col gap-8 border-l-2 border-brand pl-7 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <blockquote className="text-xl font-light leading-relaxed text-white/90 md:text-2xl">“{evolution.quote}”</blockquote>
              <figcaption className="mt-5 text-sm text-brand-300">{evolution.quoteBy}</figcaption>
            </div>
            <a href={site.contactUrl} className="btn-white shrink-0">Let’s Talk Growth <ArrowRight size={16} /></a>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" data-header="dark" className="relative scroll-mt-20 overflow-hidden bg-ink-900 py-20 text-white md:py-28">
      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-brand/60 to-transparent" />
      <div className="container relative">
        <SectionHead eyebrow="Testimonials" title="In our" accent="clients’ words." dark center />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-8 transition hover:border-brand/40 hover:bg-white/[0.06]">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] uppercase tracking-wider text-brand-200">{t.tag}</span>
                  <Quote size={28} className="text-white/10" />
                </div>
                <blockquote className="mt-6 flex-1 text-[15px] font-light leading-relaxed text-white/80">“{t.quote}”</blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/25 text-sm text-brand-200">
                    {t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-white">{t.name}</span>
                    <span className="block text-xs text-white/45">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const stepIcons = [Search, Map, Wrench, LineChart, Expand];

export function Process() {
  return (
    <section id="process" className="scroll-mt-20 py-20 md:py-28">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow={process.eyebrow} title={process.title} accent={process.titleAccent} />
          <Reveal>
            <a href={site.contactUrl} className="btn-primary">Start with a conversation <ArrowRight size={16} /></a>
          </Reveal>
        </div>
        <div className="relative mt-16 grid gap-10 sm:grid-cols-2 md:grid-cols-5 md:gap-6">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-brand/0 via-brand/40 to-brand/0 md:block" />
          {process.steps.map((s, i) => {
            const Icon = stepIcons[i];
            return (
              <Reveal key={s.title} delay={i * 110}>
                <div className="relative">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-brand-200 bg-white text-brand shadow-[0_0_0_6px_#FAFCFB]">
                    <Icon size={20} strokeWidth={1.6} />
                  </div>
                  <p className="mt-6 text-xs uppercase tracking-[0.16em] text-brand">Step 0{i + 1}</p>
                  <h3 className="mt-2 text-xl font-normal text-ink">{s.title}</h3>
                  <p className="mt-2 text-[15px] font-light leading-relaxed text-ink/60">{s.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Engagement() {
  return (
    <section id="engage" className="scroll-mt-20 bg-white py-16 md:py-24">
      <div className="container">
        <Reveal className="flex flex-col justify-between gap-8 border-b border-line pb-12 sm:flex-row sm:items-end md:pb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="h-px w-6 bg-ink" />
              <p className="text-sm uppercase tracking-wider text-ink">{engagement.eyebrow}</p>
            </div>
            <h2 className="text-3xl font-light leading-tight text-ink md:text-4xl lg:text-5xl">
              {engagement.title}
              <br />
              <span className="text-brand">{engagement.titleAccent}</span>
            </h2>
          </div>
          <p className="max-w-xs shrink-0 text-sm font-light leading-relaxed text-ink/65">{engagement.side}</p>
        </Reveal>
        <div className="grid grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {engagement.items.map((a, i) => (
            <Reveal key={a.title} delay={i * 100} className="group flex flex-col gap-5 py-10 first:pl-0 last:pr-0 sm:px-10 md:py-14 lg:px-14">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/25 transition-colors duration-300 group-hover:border-brand group-hover:bg-brand">
                <span className="text-xs font-light tabular-nums text-ink/50 transition-colors duration-300 group-hover:text-white">0{i + 1}</span>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-light leading-snug text-ink">{a.title}</h3>
                <p className="text-sm font-light leading-relaxed text-ink/70">{a.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section id="why" className="scroll-mt-20 py-20 md:py-28">
      <div className="container grid gap-14 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead eyebrow={why.eyebrow} title={why.title} accent={why.titleAccent}>
            <p className="mt-6 max-w-md text-[15px] font-light leading-relaxed text-ink/60">{why.body}</p>
            <a href={site.contactUrl} className="btn-primary mt-8">Talk to our team <ArrowRight size={16} /></a>
          </SectionHead>
        </div>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {why.items.map((w, i) => (
            <Reveal key={w.title} delay={i * 80} className="bg-white">
              <div className="group h-full p-8 transition hover:bg-brand-50/60">
                <span className="font-logo text-4xl font-semibold text-brand-200 transition group-hover:text-brand">0{i + 1}</span>
                <h3 className="mt-5 text-lg font-normal text-ink">{w.title}</h3>
                <p className="mt-2 text-[15px] font-light leading-relaxed text-ink/60">{w.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
