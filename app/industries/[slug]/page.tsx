import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronRight, AlertCircle } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";
import { Heading } from "@/components/page";
import { Reveal } from "@/components/ui";
import { Process } from "@/components/SectionsMid";
import { PeekMascot } from "@/components/Mascot";
import { Contact } from "@/components/SectionsBottom";
import { findSolution } from "@/content/services";
import { industryList, findIndustry, site } from "@/content/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return industryList.map((i) => ({ slug: i.slug }));
}

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const ind = findIndustry((await params).slug);
  if (!ind) return {};
  return pageMeta({
    title: `${ind.title} | Sales & Business Development`,
    description: `${ind.intro.split(". ")[0]}. Mintaera Consulting LLP helps ${ind.title.toLowerCase()} businesses grow revenue.`,
    path: `/industries/${ind.slug}`,
    keywords: [`${ind.title} sales consulting`, `${ind.title} business development`],
  });
}

export default async function IndustryPage({ params }: P) {
  const ind = findIndustry((await params).slug);
  if (!ind) notFound();
  const others = industryList.filter((i) => i.slug !== ind.slug);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Industries", path: "/industries" }, { name: ind.title, path: `/industries/${ind.slug}` }])} />

      <section data-header="dark" className="relative overflow-hidden bg-ink-900 pb-20 pt-32 text-white md:pb-24 md:pt-40">
        <div className="absolute inset-0 bg-cover bg-center opacity-60 grayscale" style={{ backgroundImage: `url(${ind.img})` }} aria-hidden />
        <div className="absolute inset-0" style={{ background: "linear-gradient(100deg,#0B2420 0%,rgba(11,36,32,.92) 45%,rgba(11,36,32,.6) 100%), rgba(14,156,142,.15)" }} aria-hidden />
        <div className="container relative">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-white/45">
            <a href="/" className="transition hover:text-white">Home</a>
            <ChevronRight size={12} />
            <a href="/industries" className="transition hover:text-white">Industries</a>
            <ChevronRight size={12} />
            <span className="text-white/75">{ind.title}</span>
          </nav>
          <div className="max-w-3xl">
            <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-brand-300">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-300" /> Industries we serve
            </p>
            <h1 className="mt-5 text-4xl font-light leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">{ind.title}</h1>
            <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-white/70 md:text-lg">{ind.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#contact" className="btn-white">Let’s Talk Growth <ArrowRight size={16} /></a>
              <a href="/industries" className="btn-ghost-dark">All industries</a>
            </div>
          </div>
        </div>
      </section>

      {/* challenges */}
      <section className="bg-white py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="Sound familiar?" title="Common growth challenges" accent={`in ${ind.title.toLowerCase()}.`} />
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
            {ind.challenges.map((c, i) => (
              <Reveal key={c} delay={i * 80} className="bg-white">
                <div className="flex h-full gap-4 p-8">
                  <AlertCircle size={20} className="mt-0.5 shrink-0 text-brand" strokeWidth={1.7} />
                  <p className="text-lg font-light leading-snug text-ink">{c}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* how we help */}
      <section className="py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="How we help" title="The solutions that" accent="fit best." intro="Every engagement is shaped in discovery. These are usually the best place to start." action={<PeekMascot pose="happy" bubble={`Three good places to start in ${ind.title.toLowerCase()}.`} />} />
          <div className="grid gap-5 md:grid-cols-3">
            {ind.fit.map((f, i) => {
              const s = findSolution(f.id)!;
              return (
                <Reveal key={f.id} delay={i * 90}>
                  <a href={`/services/${s.id}`} className="card card-hover group flex h-full flex-col p-8">
                    <span className="text-[11px] uppercase tracking-[0.14em] text-ink/45">{s.cat}</span>
                    <h3 className="mt-3 text-xl font-normal tracking-wide text-ink group-hover:text-brand">{s.name}</h3>
                    <p className="mt-3 flex-1 text-[15px] font-light leading-relaxed text-ink/65">{f.why}</p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-brand">{s.explore} <ArrowRight size={14} /></span>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <div className="bg-white">
        <Process />
      </div>

      {/* other industries */}
      <section className="py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="Other industries" title="Built for any industry" accent="that sells." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <a key={o.slug} href={`/industries/${o.slug}`} className="card card-hover group flex items-center justify-between gap-4 p-5">
                <span className="text-[15px] text-ink group-hover:text-brand">{o.title}</span>
                <ArrowUpRight size={16} className="shrink-0 text-ink/40 group-hover:text-brand" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <Contact title="Let’s talk about growth" accent={`in ${ind.title.toLowerCase()}.`} body={`Tell us where growth feels stuck. We’ll listen and tell you honestly how ${site.name.replace(" LLP", "")} can help.`} />
    </>
  );
}
