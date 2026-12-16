import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, X, Quote, ChevronRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/seo";
import { Heading } from "@/components/page";
import { Reveal } from "@/components/ui";
import Faq from "@/components/Faq";
import { PeekMascot, solutionPose } from "@/components/Mascot";
import { Contact } from "@/components/SectionsBottom";
import { solutions, findSolution, research, itemSlug } from "@/content/services";
import { testimonials } from "@/content/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = findSolution((await params).slug);
  if (!s) return {};
  return pageMeta({
    title: `${s.name} | ${s.cat}`,
    description: `${s.short} Mintaera Consulting LLP, Jaipur.`,
    path: `/services/${s.id}`,
    keywords: [s.cat, ...s.includes],
  });
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = findSolution((await params).slug);
  if (!s) notFound();
  const t = testimonials[s.testimonial];
  const lead = research[s.stats[0]];
  const others = solutions.filter((o) => o.id !== s.id);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.id}` }]),
          serviceSchema({ name: s.name, description: s.desc, path: `/services/${s.id}`, category: s.cat }),
          faqSchema(s.faqs),
        ]}
      />

      {/* hero */}
      <section data-header="dark" className="relative overflow-hidden bg-ink-900 pb-20 pt-32 text-white md:pb-24 md:pt-40">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(/hero/hero-silk.webp)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(105deg, #0B2420 0%, rgba(11,36,32,.9) 45%, rgba(11,36,32,.55) 100%)" }} />
        <div className="container relative">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-white/45">
            <a href="/" className="transition hover:text-white">Home</a>
            <ChevronRight size={12} />
            <a href="/services" className="transition hover:text-white">Services</a>
            <ChevronRight size={12} />
            <span className="text-white/75">{s.name}</span>
          </nav>
          <div className="grid items-end gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-brand-300">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-300" />
                {s.name} · {s.cat}
              </p>
              <h1 className="mt-5 text-4xl font-light leading-[1.1] tracking-tight [text-wrap:balance] md:text-5xl lg:text-6xl">{s.hook}</h1>
              <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-white/65 md:text-lg">{s.sub}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#contact" className="btn-white">Book a conversation <ArrowRight size={16} /></a>
                <a href="#way" className="btn-ghost-dark">See how it works</a>
              </div>
              <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-light text-white/55">
                {["Start with a conversation", "Tailored to your business", "Works with your team"].map((x) => (
                  <span key={x} className="flex items-center gap-1.5"><Check size={14} className="text-brand-300" />{x}</span>
                ))}
              </p>
            </div>
            <Reveal>
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-8 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.18em] text-brand-300">Did you know?</p>
                <p className="mt-4 font-num text-6xl font-light text-white">{lead.n}</p>
                <p className="mt-3 text-[15px] font-light leading-relaxed text-white/75">{lead.t}</p>
                <p className="mt-5 text-xs text-white/40">{lead.s}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* sound familiar */}
      <section className="py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="Sound familiar?" title="If you’re nodding along," accent="you’re not alone." intro="These are the things we hear from founders and sales leaders again and again. They’re fixable, and they’re rarely about effort." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.thoughts.map((q, i) => (
              <Reveal key={q} delay={(i % 3) * 80}>
                <figure className="relative h-full rounded-2xl rounded-bl-sm border border-line bg-white p-7 transition hover:border-brand-200">
                  <Quote size={22} className="text-brand-200" />
                  <blockquote className="mt-4 text-lg font-light leading-snug text-ink">“{q}”</blockquote>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* research */}
      <section className="bg-white py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="What the research says" title="The numbers behind" accent="the frustration." />
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
            {s.stats.map((k, i) => {
              const r = research[k];
              return (
                <Reveal key={k} delay={i * 90} className="bg-white">
                  <div className="h-full p-8">
                    <p className="font-num text-5xl font-light text-brand">{r.n}</p>
                    <p className="mt-4 text-[15px] font-light leading-relaxed text-ink/70">{r.t}</p>
                    <p className="mt-5 text-xs text-ink/40">{r.s}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <p className="mt-5 text-xs text-ink/45">Figures come from published research and vary by report edition and region.</p>
        </div>
      </section>

      {/* two paths */}
      <section className="py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="Two paths" title="Where does this go" accent="if nothing changes?" />
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-line bg-white p-8 md:p-10">
                <h3 className="text-xl font-light text-ink/70">If nothing changes</h3>
                <ul className="mt-6 space-y-4">
                  {s.without.map((x) => (
                    <li key={x} className="flex gap-3 text-[15px] font-light text-ink/60">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500"><X size={12} /></span>{x}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="h-full rounded-2xl bg-ink-900 p-8 text-white md:p-10">
                <h3 className="text-xl font-light">With <span className="text-brand-300">{s.name}</span></h3>
                <ul className="mt-6 space-y-4">
                  {s.withIt.map((x) => (
                    <li key={x} className="flex gap-3 text-[15px] font-light text-white/85">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/30 text-brand-200"><Check size={12} /></span>{x}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* what's inside + how it works */}
      <section id="way" className="scroll-mt-20 bg-white py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="The way forward" title="What’s inside" accent={`${s.name}.`} action={<PeekMascot pose={solutionPose[s.id]} bubble={`Five ways ${s.name} helps your business grow.`} />} />
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {s.includes.map((it, i) => (
              <Reveal key={it} delay={(i % 3) * 70} className="bg-white">
                <a href={`/services/${s.id}/${itemSlug(it)}`} className="group block h-full p-8 transition-colors duration-300 hover:bg-brand-50/60">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/20 text-xs font-light tabular-nums text-ink/50 transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-5 text-lg font-light text-ink transition-colors group-hover:text-brand">{it}</h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-ink/60">{s.inside[i]}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs text-brand">Learn more <ArrowRight size={12} /></span>
                </a>
              </Reveal>
            ))}
            <Reveal delay={140} className="bg-ink-900">
              <a href="#contact" className="group flex h-full flex-col justify-between p-8 text-white">
                <p className="text-lg font-light">Start with the part you need most.</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-brand-300">Book a conversation <ArrowRight size={14} className="transition group-hover:translate-x-1" /></span>
              </a>
            </Reveal>
          </div>

          <h3 className="mt-20 text-2xl font-light text-ink">How it works</h3>
          <div className="relative mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-brand/0 via-brand/40 to-brand/0 lg:block" />
            {s.how.map((h, i) => (
              <Reveal key={h.t} delay={i * 90}>
                <div className="relative">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-brand-200 bg-white text-sm text-brand shadow-[0_0_0_6px_#fff]">0{i + 1}</div>
                  <h4 className="mt-5 text-lg font-normal text-ink">{h.t}</h4>
                  <p className="mt-1.5 text-sm font-light leading-relaxed text-ink/60">{h.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* picture the next quarter */}
      <section data-header="dark" className="relative overflow-hidden bg-ink-900 py-20 text-white md:py-28">
        <div className="grid-lines absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="container relative">
          <Heading
            eyebrow="Picture the next quarter"
            title="What changes when"
            accent="this is working."
            intro="Imagine your next quarter looking like this. These are illustrative targets we’d set together during discovery, not guarantees."
            dark
          />
          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {s.metrics.map((m, i) => (
              <Reveal key={m.label} delay={i * 80} className="bg-ink-900">
                <div className="h-full p-8">
                  <p className="font-num text-4xl font-light text-brand-300 md:text-5xl">{m.value}</p>
                  <p className="mt-3 text-sm font-light leading-relaxed text-white/65">{m.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 grid gap-10 lg:grid-cols-2">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.18em] text-white/45">What you walk away with</p>
              <ul className="mt-6 space-y-4">
                {s.outcomes.map((o) => (
                  <li key={o} className="flex gap-3 text-[15px] font-light text-white/85">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/30 text-brand-200"><Check size={12} /></span>{o}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120}>
              <figure className="border-l-2 border-brand pl-7">
                <p className="text-xs uppercase tracking-[0.18em] text-white/45">In a client’s words</p>
                <blockquote className="mt-5 text-lg font-light leading-relaxed text-white/85">“{t.quote}”</blockquote>
                <figcaption className="mt-5">
                  <p className="text-[15px] text-white">{t.name}</p>
                  <p className="text-sm font-light text-white/45">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* fit */}
      <section className="py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="Is it right for you?" title="Be honest" accent="with yourself." action={<PeekMascot pose="wink" bubble="Not sure? Start with a conversation." />} />
          <div className="grid gap-5 md:grid-cols-2">
            {[
              { h: "A good fit if…", items: s.fitYes, ok: true },
              { h: "Probably not if…", items: s.fitNo, ok: false },
            ].map((c, i) => (
              <Reveal key={c.h} delay={i * 100}>
                <div className="h-full rounded-2xl border border-line bg-white p-8 md:p-10">
                  <h3 className={`text-xl font-light ${c.ok ? "text-brand" : "text-ink/60"}`}>{c.h}</h3>
                  <ul className="mt-6 space-y-4">
                    {c.items.map((x) => (
                      <li key={x} className="flex gap-3 text-[15px] font-light text-ink/70">
                        <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${c.ok ? "bg-brand/10 text-brand" : "bg-ink/5 text-ink/40"}`}>
                          {c.ok ? <Check size={12} /> : <X size={12} />}
                        </span>
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* faq */}
      <section className="bg-white py-20 md:py-28">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Heading eyebrow="Questions" title="Good to know" accent="before you reach out." />
          </div>
          <Reveal>
            <Faq items={s.faqs} />
          </Reveal>
        </div>
      </section>

      {/* other solutions */}
      <section className="py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="Explore more" title="Other ways" accent="we can help." />
          <div className="grid gap-5 md:grid-cols-3">
            {others.map((o, i) => (
              <Reveal key={o.id} delay={i * 90}>
                <a href={`/services/${o.id}`} className="card card-hover group flex h-full flex-col p-7">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-ink/45">{o.cat}</span>
                  <h3 className="mt-3 text-xl font-normal tracking-wide text-ink group-hover:text-brand">{o.name}</h3>
                  <p className="mt-3 flex-1 text-sm font-light leading-relaxed text-ink/60">{o.short}</p>
                  <span className="mt-6 flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink/50 transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Contact
        service={s.name}
        title="Start with a conversation,"
        accent="not a contract."
        body={`Tell us about your business and where it feels stuck. We’ll listen, ask the right questions and tell you honestly whether ${s.name} can help.`}
      />
    </>
  );
}
