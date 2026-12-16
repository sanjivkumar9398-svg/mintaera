import type { Metadata } from "next";
import { Check, Globe2 } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { PageHero, Heading, CtaBand } from "@/components/page";
import { Reveal } from "@/components/ui";
import Faq from "@/components/Faq";
import { Process, Testimonials, Why } from "@/components/SectionsMid";
import { about } from "@/content/company";
import { evolution, faqs, site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "About Mintaera Consulting | Sales & Business Growth Consultants Jaipur",
  absoluteTitle: true,
  description: "Learn about Mintaera Consulting LLP, a Jaipur team helping businesses with sales strategy, business development, IT consulting, marketing and AI adoption.",
  path: "/about",
  keywords: ["about Mintaera Consulting", "sales consultancy Jaipur", "business growth consultants India", "AI consultancy Jaipur"],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([{ name: "About", path: "/about" }]), faqSchema(faqs)]} />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="About Mintaera"
        title={about.hero.title}
        accent={about.hero.accent}
        intro={about.hero.intro}
        primary={{ label: "Let’s Talk Growth", href: site.contactUrl }}
        secondary={{ label: "Our approach", href: "#process" }}
      />

      {/* story + photo */}
      <section className="bg-white py-20 md:py-28">
        <div className="container grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/about.webp" alt="The Mintaera Consulting team at work" width={900} height={600} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-brand/10 mix-blend-color" aria-hidden />
            </div>
          </Reveal>
          <div>
            <Heading eyebrow="Who we are" title={about.story.title} accent={about.story.accent} />
            <Reveal className="-mt-4 space-y-5">
              {about.story.paragraphs.map((p) => (
                <p key={p} className="text-base font-light leading-relaxed text-ink/70 md:text-lg">{p}</p>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* principles */}
      <section className="py-20 md:py-24">
        <div className="container">
          <Heading eyebrow="What we stand on" title="Three principles," accent="every engagement." />
          <div className="grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {about.principles.map((p, i) => (
              <Reveal key={p} delay={i * 100} className="group flex flex-col gap-6 py-10 first:pl-0 last:pr-0 sm:px-10">
                <span className="font-logo text-5xl font-semibold text-brand-200 transition group-hover:text-brand">0{i + 1}</span>
                <h3 className="text-2xl font-light leading-snug text-ink">{p}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* global + what we help with */}
      <section data-header="dark" className="relative overflow-hidden bg-ink-900 py-20 text-white md:py-28">
        <div className="grid-lines absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="container relative grid gap-14 lg:grid-cols-2">
          <div>
            <Heading eyebrow="Global experience" title="Creativity, strategy" accent="and execution." dark />
            <Reveal className="-mt-4 space-y-5">
              {evolution.paragraphs.map((p) => (
                <p key={p} className="text-base font-light leading-relaxed text-white/65">{p}</p>
              ))}
              <div className="flex flex-wrap gap-2 pt-3">
                {evolution.regions.map((r) => (
                  <span key={r} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs text-white/75">
                    <Globe2 size={12} className="text-brand-300" /> {r}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal delay={120} className="lg:pt-12">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8">
              <p className="text-xs uppercase tracking-[0.18em] text-brand-300">{evolution.helpTitle}</p>
              <ul className="mt-6 space-y-4">
                {evolution.help.map((h) => (
                  <li key={h} className="flex gap-3 text-[15px] font-light text-white/85">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/25 text-brand-200"><Check size={12} /></span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <figure className="mt-10 border-l-2 border-brand pl-7">
              <blockquote className="text-lg font-light leading-relaxed text-white/85">“{evolution.quote}”</blockquote>
              <figcaption className="mt-4 text-sm text-brand-300">{evolution.quoteBy}</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <div className="bg-white">
        <Process />
      </div>
      <Why />
      <Testimonials />

      <section id="faq" className="scroll-mt-24 bg-white py-20 md:py-28">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Heading eyebrow="FAQ" title="Questions," accent="answered." />
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
