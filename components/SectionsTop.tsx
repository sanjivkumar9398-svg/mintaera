import { ArrowRight, ArrowUpRight, Handshake, Target, Users, BarChart3, Search, Settings2, TrendingUp } from "lucide-react";
import { Reveal } from "./ui";
import { solutions, findSolution, itemSlug } from "@/content/services";
import { hero, stats, clients, challenges, servicesIntro, site } from "@/content/site";

export function Hero() {
  const floats = [
    { Icon: Handshake, cls: "left-[24%] top-[6%]" },
    { Icon: Target, cls: "left-[76%] top-[14%]" },
    { Icon: Users, cls: "left-[2%] top-[58%]" },
    { Icon: BarChart3, cls: "left-[88%] top-[80%]" },
  ];
  const tiles = [
    { Icon: Search, k: "Strategy", v: "Before execution" },
    { Icon: Handshake, k: "Relationships", v: "That drive growth" },
    { Icon: Settings2, k: "Systems", v: "Built for scale" },
  ];
  return (
    <section id="top" data-header="dark" className="relative overflow-hidden bg-ink-900 pb-20 pt-32 text-white md:pb-28 md:pt-40">
      {/* team photo, tinted to the brand teal */}
      <div className="absolute inset-0 bg-cover bg-[center_right] opacity-70 grayscale" style={{ backgroundImage: "url(/img/hero-team.webp)" }} aria-hidden />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(100deg,#0B2420 0%,rgba(11,36,32,.93) 40%,rgba(11,36,32,.72) 100%), rgba(14,156,142,.18)" }}
        aria-hidden
      />

      <div className="container relative grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <span className="eyebrow eyebrow-dark">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-300" />
            Business Growth Consultants
          </span>
          <h1 className="mt-7 text-[40px] font-light leading-[1.06] tracking-tight sm:text-6xl lg:text-[64px]">
            Your business has potential. Let’s turn it into <span className="font-normal text-brand-300">revenue.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-white/70">{hero.body}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {solutions.map((s) => (
              <li key={s.id}>
                <a href={`/services/${s.id}`} className="inline-flex rounded-full border border-white/20 px-3 py-1.5 text-[11px] text-white/80 transition hover:border-brand-300 hover:text-white">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={site.contactUrl} className="btn-white">
              {hero.primaryCta} <ArrowRight size={16} />
            </a>
            <a href="#services" className="btn-ghost-dark">{hero.secondaryCta}</a>
          </div>
          <div className="mt-10 hidden max-w-2xl grid-cols-3 gap-3 sm:grid">
            {tiles.map(({ Icon, k, v }) => (
              <div key={k} className="rounded-xl border border-white/[0.12] bg-white/[0.05] p-4 backdrop-blur-sm">
                <Icon size={20} strokeWidth={1.7} className="text-brand-300" />
                <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-white/50">{k}</p>
                <p className="mt-0.5 text-sm text-white">{v}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[420px] lg:max-w-[520px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/mascot.webp"
            alt="The Mintaera elephant"
            width={800}
            height={800}
            className="absolute inset-0 h-full w-full [mask-image:radial-gradient(circle,#000_55%,transparent_71%)]"
          />
          <div className="absolute left-[66%] top-[64%] flex h-[18%] w-[18%] items-center justify-center rounded-[24%] border-4 border-[#E6F5F2] bg-brand text-white shadow-[0_14px_30px_rgba(0,0,0,.35)]">
            <TrendingUp className="h-[55%] w-[55%]" strokeWidth={2} />
          </div>
          {floats.map(({ Icon, cls }, i) => (
            <span key={i} className={`absolute hidden h-11 w-11 items-center justify-center rounded-full border border-brand-300/35 bg-ink-900/60 text-brand-300 sm:flex ${cls}`} aria-hidden>
              <Icon size={19} strokeWidth={1.7} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="relative z-10 -mt-10">
      <div className="container">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-[0_30px_60px_-30px_rgba(11,36,32,.35)] md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="bg-white px-6 py-8 md:px-8">
              <p className="text-3xl font-light text-ink md:text-4xl">{s.value}</p>
              <p className="mt-2 text-sm text-ink/55">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Clients() {
  // repeat the list so the marquee loops seamlessly, even with only a few clients
  const row = [...clients, ...clients, ...clients, ...clients];
  return (
    <section className="pb-8 pt-20 md:pt-24">
      <div className="container">
        <div className="flex items-center gap-4">
          <span className="h-px flex-1 bg-line" />
          <p className="text-xs uppercase tracking-[0.2em] text-ink/45">Trusted by our clients</p>
          <span className="h-px flex-1 bg-line" />
        </div>
        <div className="group relative mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-marquee items-center gap-16 group-hover:[animation-play-state:paused] md:gap-24">
            {row.map((c, i) => (
              <span key={i} className="shrink-0" title={c.name}>
                {c.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.logo} alt={c.name} className="h-9 w-auto opacity-50 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0" />
                ) : (
                  <span className="whitespace-nowrap font-logo text-xl font-semibold tracking-tight text-ink/30 transition-colors duration-300 hover:text-brand md:text-2xl">
                    {c.name}
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** "Recognise any of these?" — each challenge links to the solution that fixes it. */
export function Challenges() {
  return (
    <section id="challenges" className="scroll-mt-20 py-16 md:py-24">
      <div className="container">
        <Reveal className="flex flex-col justify-between gap-8 border-b border-line pb-12 sm:flex-row sm:items-end md:pb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="h-px w-6 bg-ink" />
              <p className="text-sm uppercase tracking-wider text-ink">{challenges.eyebrow}</p>
            </div>
            <h2 className="text-3xl font-light leading-tight text-ink md:text-4xl lg:text-5xl">
              {challenges.title} <span className="text-brand">{challenges.titleAccent}</span>
            </h2>
          </div>
          <p className="max-w-xs shrink-0 text-sm font-light leading-relaxed text-ink/65">{challenges.side}</p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {challenges.items.map((c, i) => {
            const s = findSolution(c.slug)!;
            return (
              <Reveal key={c.title} delay={(i % 3) * 100} className="border-b border-line">
                <a href={`/services/${s.id}`} className="group flex h-full flex-col gap-5 py-10 sm:pr-10 md:py-12">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/25 transition-colors duration-300 group-hover:border-brand group-hover:bg-brand">
                    <span className="text-xs font-light tabular-nums text-ink/50 transition-colors duration-300 group-hover:text-white">0{i + 1}</span>
                  </div>
                  <h3 className="text-xl font-light leading-snug text-ink transition-colors group-hover:text-brand">{c.title}</h3>
                  <p className="mt-auto flex items-center gap-1.5 text-sm text-ink/55">
                    See how <span className="text-brand">{s.name}</span> helps
                    <ArrowRight size={14} className="text-brand transition-transform group-hover:translate-x-1" />
                  </p>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-white py-20 md:py-28">
      <div className="container">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end md:mb-16">
          <Reveal className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="h-px w-6 bg-ink" />
              <p className="text-sm uppercase tracking-wider text-ink">{servicesIntro.eyebrow}</p>
            </div>
            <h2 className="text-3xl font-light leading-tight text-ink md:text-4xl lg:text-5xl">
              {servicesIntro.title}
              <br />
              <span className="text-brand">{servicesIntro.titleAccent}</span>
            </h2>
            <p className="max-w-xl text-base font-light leading-relaxed text-ink/60">{servicesIntro.body}</p>
          </Reveal>
          <Reveal>
            <a href="/services" className="group inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-light text-ink transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white">
              View All Solutions
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <div className="border-t border-line">
          {solutions.map((s, i) => (
            <Reveal key={s.id} className="group border-b border-line">
              <div className="flex flex-col py-10 md:py-12 lg:flex-row lg:items-start">
                <div className="flex shrink-0 items-start gap-6 lg:w-80 lg:pr-12 xl:w-96">
                  <span className="w-8 shrink-0 pt-1.5 text-xs font-light tracking-widest text-ink/45">0{i + 1}</span>
                  <div>
                    <h3 className="text-xl font-normal leading-snug tracking-wide text-ink transition-colors duration-300 group-hover:text-brand md:text-2xl">
                      <a href={`/services/${s.id}`}>{s.name}</a>
                    </h3>
                    <p className="mt-1.5 text-sm font-light text-ink/50">{s.cat}</p>
                  </div>
                </div>
                <div className="mt-4 flex-1 pl-14 lg:mt-0 lg:px-8 lg:pl-8 xl:px-12">
                  <p className="max-w-xl text-base font-light leading-relaxed text-ink/70">{s.desc}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {s.includes.map((p) => (
                      <li key={p}>
                        <a href={`/services/${s.id}/${itemSlug(p)}`} className="inline-flex h-7 items-center rounded-full border border-ink/20 px-2.5 text-xs text-ink/55 transition-colors hover:border-brand/50 hover:text-brand">
                          {p}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="hidden shrink-0 items-start pl-8 pt-1 lg:flex">
                  <a href={`/services/${s.id}`} aria-label={s.explore} className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink/50 transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white group-hover:border-brand group-hover:text-brand">
                    <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
