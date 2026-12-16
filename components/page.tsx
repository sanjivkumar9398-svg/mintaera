import { ArrowRight, ChevronRight } from "lucide-react";
import { Reveal } from "./ui";
import { site } from "@/content/site";

/** Dark page hero with the satin background, breadcrumbs and an optional slot (e.g. facts table). */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  accent,
  intro,
  titleClass,
  primary,
  secondary,
  children,
}: {
  crumbs?: { label: string; href?: string }[];
  eyebrow?: string;
  title: string;
  accent?: string;
  intro?: string;
  titleClass?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  children?: React.ReactNode;
}) {
  return (
    <section data-header="dark" className="relative overflow-hidden bg-ink-900 pb-20 pt-32 text-white md:pb-24 md:pt-40">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(/hero/hero-silk.webp)" }} />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(105deg, #0B2420 0%, rgba(11,36,32,.9) 40%, rgba(11,36,32,.5) 100%)" }}
      />
      <div className="container relative">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-white/45">
            {crumbs.map((c, i) => (
              <span key={c.label} className="flex items-center gap-1.5">
                {c.href ? <a href={c.href} className="transition hover:text-white">{c.label}</a> : <span className="text-white/75">{c.label}</span>}
                {i < crumbs.length - 1 && <ChevronRight size={12} />}
              </span>
            ))}
          </nav>
        )}
        <div className="max-w-4xl">
          {eyebrow && (
            <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-brand-300">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-300" />
              {eyebrow}
            </p>
          )}
          <h1 className={`mt-5 font-light leading-[1.1] tracking-tight [text-wrap:balance] ${titleClass ?? "text-4xl md:text-5xl lg:text-6xl"}`}>
            {title} {accent && <span className="text-brand-300">{accent}</span>}
          </h1>
          {intro && <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-white/65 md:text-lg">{intro}</p>}
          {(primary || secondary) && (
            <div className="mt-9 flex flex-wrap gap-3">
              {primary && (
                <a href={primary.href} className="btn-white" {...(primary.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {primary.label} <ArrowRight size={16} />
                </a>
              )}
              {secondary && <a href={secondary.href} className="btn-ghost-dark">{secondary.label}</a>}
            </div>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

/** SolveJet-style section heading: short line + eyebrow, big light title with teal accent. */
export function Heading({
  eyebrow,
  title,
  accent,
  intro,
  dark = false,
  center = false,
  action,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  intro?: string;
  dark?: boolean;
  center?: boolean;
  action?: React.ReactNode;
}) {
  return (
    <Reveal className={`mb-12 flex flex-col gap-6 md:mb-16 ${center ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between"}`}>
      <div className={`space-y-4 ${center ? "max-w-3xl" : "max-w-3xl"}`}>
        <div className={`flex items-center gap-2 ${center ? "justify-center" : ""}`}>
          <span className={`h-px w-6 ${dark ? "bg-white/60" : "bg-ink"}`} />
          <p className={`text-sm uppercase tracking-wider ${dark ? "text-white/70" : "text-ink"}`}>{eyebrow}</p>
        </div>
        <h2 className={`text-3xl font-light leading-tight md:text-4xl lg:text-5xl [text-wrap:balance] ${dark ? "text-white" : "text-ink"}`}>
          {title}
          {accent && (
            <>
              {" "}
              <span className={dark ? "text-brand-300" : "text-brand"}>{accent}</span>
            </>
          )}
        </h2>
        {intro && <p className={`max-w-2xl text-base font-light leading-relaxed ${dark ? "text-white/60" : "text-ink/60"}`}>{intro}</p>}
      </div>
      {action}
    </Reveal>
  );
}

/** Numbered card grid used for offers / why-us lists. */
export function CardGrid({ items, cols = 3, numbered = true }: { items: { t: string; d: string }[]; cols?: 2 | 3; numbered?: boolean }) {
  return (
    <div className={`grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map((it, i) => (
        <Reveal key={it.t} delay={(i % 3) * 70} className="bg-white">
          <div className="group h-full p-8 transition-colors duration-300 hover:bg-brand-50/60">
            {numbered && (
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/20 text-xs font-light tabular-nums text-ink/50 transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                {String(i + 1).padStart(2, "0")}
              </span>
            )}
            <h3 className="mt-5 text-lg font-light text-ink transition-colors group-hover:text-brand">{it.t}</h3>
            <p className="mt-2 text-sm font-light leading-relaxed text-ink/60">{it.d}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Horizontal numbered process steps. */
export function ProcessSteps({ steps }: { steps: { t: string; d: string }[] }) {
  return (
    <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 xl:gap-6">
      <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-brand/0 via-brand/40 to-brand/0 xl:block" />
      {steps.map((s, i) => (
        <Reveal key={s.t} delay={i * 80}>
          <div className="relative">
            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-brand-200 bg-white text-sm text-brand shadow-[0_0_0_6px_#FAFCFB]">
              {String(i + 1).padStart(2, "0")}
            </div>
            <h3 className="mt-5 text-lg font-light text-ink">{s.t}</h3>
            <p className="mt-1.5 text-sm font-light leading-relaxed text-ink/60">{s.d}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Closing call-to-action band used at the bottom of inner pages. */
export function CtaBand({ title = "Ready to rethink", accent = "your growth?", text }: { title?: string; accent?: string; text?: string }) {
  return (
    <section data-header="dark" className="relative overflow-hidden bg-ink-900 py-20 text-white md:py-24">
      <div className="absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-brand/25 blur-[140px]" />
      <div className="container relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-light leading-tight md:text-5xl">
            {title} <span className="text-brand-300">{accent}</span>
          </h2>
          <p className="mt-4 text-base font-light text-white/60">
            {text ?? "Let’s identify what’s holding your business back and build a smarter path toward sustainable revenue growth."}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={site.contactUrl} className="btn-white">
            Let’s Talk Growth <ArrowRight size={16} />
          </a>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="btn-ghost-dark">{site.phone}</a>
        </div>
      </div>
    </section>
  );
}
