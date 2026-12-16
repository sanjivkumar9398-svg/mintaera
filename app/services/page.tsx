import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbSchema, serviceSchema } from "@/lib/seo";
import { PageHero, Heading, CtaBand } from "@/components/page";
import { Reveal } from "@/components/ui";
import { Process, Engagement } from "@/components/SectionsMid";
import { PeekMascot } from "@/components/Mascot";
import { solutions } from "@/content/services";
import { servicesIntro, site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Services: AI Consulting, Sales & Business Development",
  absoluteTitle: false,
  description: "Sales strategy, business development, revenue operations and AI consulting services for growing companies in India, delivered by Mintaera Consulting LLP.",
  path: "/services",
  keywords: ["AI consulting services India", "sales consulting services", "business development services", "B2B marketing consultancy", "revenue operations consulting"],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Services", path: "/services" }]),
          ...solutions.map((s) => serviceSchema({ name: s.name, description: s.desc, path: `/services/${s.id}`, category: s.cat })),
        ]}
      />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow={servicesIntro.eyebrow}
        title={servicesIntro.title}
        accent={servicesIntro.titleAccent}
        intro={servicesIntro.body}
        primary={{ label: "Let’s Talk Growth", href: site.contactUrl }}
        secondary={{ label: "How we work", href: "#process" }}
      />

      <section className="bg-white py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="Four solutions" title="Strengthen every stage of" accent="your revenue journey." action={<PeekMascot pose="happy" bubble="Four ways we can help your business grow." />} />
          <div className="grid gap-6 md:grid-cols-2">
            {solutions.map((s, i) => (
              <Reveal key={s.id} delay={(i % 2) * 100}>
                <a href={`/services/${s.id}`} className="card card-hover group flex h-full flex-col p-8 md:p-10">
                  <div className="flex items-center justify-between">
                    <span className="font-logo text-4xl font-semibold text-brand-200 transition group-hover:text-brand">0{i + 1}</span>
                    <span className="rounded-full bg-brand-50 px-3 py-1 text-[11px] text-brand-700">{s.cat}</span>
                  </div>
                  <h2 className="mt-6 text-2xl font-normal tracking-wide text-ink transition-colors group-hover:text-brand md:text-3xl">{s.name}</h2>
                  <p className="mt-3 text-[15px] font-light leading-relaxed text-ink/65">{s.desc}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
                    {s.includes.map((l) => (
                      <li key={l} className="flex items-center gap-2.5 text-sm text-ink/70">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand"><Check size={12} /></span>
                        {l}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                    {s.explore} <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Process />
      <Engagement />
      <CtaBand />
    </>
  );
}
