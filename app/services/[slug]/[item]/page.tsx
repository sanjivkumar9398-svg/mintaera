import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/seo";
import { PageHero, Heading } from "@/components/page";
import { Reveal } from "@/components/ui";
import Faq from "@/components/Faq";
import { PeekMascot, solutionPose } from "@/components/Mascot";
import { Contact } from "@/components/SectionsBottom";
import { solutions, findItem, itemSlug } from "@/content/services";

export const dynamicParams = false;
export function generateStaticParams() {
  return solutions.flatMap((s) => s.includes.map((t) => ({ slug: s.id, item: itemSlug(t) })));
}

type P = { params: Promise<{ slug: string; item: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug, item } = await params;
  const f = findItem(slug, item);
  if (!f) return {};
  return pageMeta({
    title: `${f.title} | ${f.solution.name}`,
    description: `${f.desc} Part of ${f.solution.name} (${f.solution.cat}) from Mintaera Consulting LLP.`,
    path: `/services/${slug}/${item}`,
    keywords: [f.title, f.solution.cat],
  });
}

export default async function ServiceItemPage({ params }: P) {
  const { slug, item } = await params;
  const f = findItem(slug, item);
  if (!f) notFound();
  const s = f.solution;
  const siblings = s.includes.map((t, i) => ({ t, d: s.inside[i] })).filter((x) => x.t !== f.title);
  const path = `/services/${s.id}/${item}`;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.id}` }, { name: f.title, path }]),
          serviceSchema({ name: f.title, description: f.desc, path, category: s.cat }),
          faqSchema(s.faqs),
        ]}
      />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: s.name, href: `/services/${s.id}` }, { label: f.title }]}
        eyebrow={`${s.name} · ${s.cat}`}
        title={f.title}
        intro={f.desc}
        primary={{ label: "Book a conversation", href: "#contact" }}
        secondary={{ label: `About ${s.name}`, href: `/services/${s.id}` }}
      />

      {/* what you get */}
      <section className="bg-white py-20 md:py-28">
        <div className="container grid gap-14 lg:grid-cols-2">
          <div>
            <Heading eyebrow="Where it fits" title={`Part of ${s.name},`} accent={s.cat.toLowerCase() + "."} intro={s.desc} />
            <Reveal className="-mt-4">
              <a href={`/services/${s.id}`} className="inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                {s.explore} <ArrowRight size={15} />
              </a>
            </Reveal>
          </div>
          <Reveal delay={100}>
            <div className="rounded-2xl bg-ink-900 p-8 text-white md:p-10">
              <p className="text-xs uppercase tracking-[0.18em] text-brand-300">What you walk away with</p>
              <ul className="mt-6 space-y-4">
                {s.outcomes.map((o) => (
                  <li key={o} className="flex gap-3 text-[15px] font-light text-white/85">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/30 text-brand-200"><Check size={12} /></span>
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* how it works */}
      <section className="py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="How it works" title="A clear path," accent="step by step." action={<PeekMascot pose={solutionPose[s.id]} bubble={`${f.title}, done in four clear steps.`} />} />
          <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-brand/0 via-brand/40 to-brand/0 lg:block" />
            {s.how.map((h, i) => (
              <Reveal key={h.t} delay={i * 90}>
                <div className="relative">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-brand-200 bg-white text-sm text-brand shadow-[0_0_0_6px_#FAFCFB]">0{i + 1}</div>
                  <h3 className="mt-5 text-lg font-normal text-ink">{h.t}</h3>
                  <p className="mt-1.5 text-sm font-light leading-relaxed text-ink/60">{h.d}</p>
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

      {/* related */}
      <section className="py-20 md:py-28">
        <div className="container">
          <Heading eyebrow={`More in ${s.name}`} title="Works well" accent="alongside." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siblings.map((x, i) => (
              <Reveal key={x.t} delay={i * 70}>
                <a href={`/services/${s.id}/${itemSlug(x.t)}`} className="card card-hover group flex h-full flex-col p-7">
                  <h3 className="text-lg font-normal text-ink group-hover:text-brand">{x.t}</h3>
                  <p className="mt-3 flex-1 text-sm font-light leading-relaxed text-ink/60">{x.d}</p>
                  <span className="mt-6 flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink/50 transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Contact service={s.name} title="Start with a conversation," accent="not a contract." />
    </>
  );
}
