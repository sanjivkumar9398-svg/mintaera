import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";
import { PageHero, Heading, CtaBand } from "@/components/page";
import { Reveal } from "@/components/ui";
import { IndustryGrid } from "@/components/SectionsBottom";
import { PeekMascot } from "@/components/Mascot";
import { solutions } from "@/content/services";
import { industriesIntro, site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Industries We Serve | IT, SaaS, Manufacturing & More",
  description: "Mintaera Consulting works with IT and SaaS companies, manufacturers, healthcare, real estate, logistics and professional services.",
  path: "/industries",
  keywords: ["IT consulting industries", "SaaS consultancy India", "B2B consulting by industry"],
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Industries", path: "/industries" }])} />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
        eyebrow={industriesIntro.eyebrow}
        title={industriesIntro.title}
        accent={industriesIntro.titleAccent}
        intro={industriesIntro.body}
        primary={{ label: "Let’s Talk Growth", href: site.contactUrl }}
        secondary={{ label: "Explore our solutions", href: "/services" }}
      />

      <section className="py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="Where we work" title="Eight industries," accent="one way of growing." action={<PeekMascot pose="wink" bubble="Don’t see your industry? Let’s talk." />} />
          <IndustryGrid />
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="container">
          <Heading eyebrow="Whatever you sell" title="The same four solutions" accent="work in every market." />
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {solutions.map((s, i) => (
              <Reveal key={s.id} delay={i * 70} className="bg-white">
                <a href={`/services/${s.id}`} className="group flex h-full flex-col p-8 transition-colors hover:bg-brand-50/60">
                  <span className="font-logo text-3xl font-semibold text-brand-200 transition group-hover:text-brand">0{i + 1}</span>
                  <h3 className="mt-5 text-lg font-normal tracking-wide text-ink group-hover:text-brand">{s.name}</h3>
                  <p className="mt-2 flex-1 text-sm font-light leading-relaxed text-ink/60">{s.short}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm text-brand">{s.explore} <ArrowRight size={14} /></span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Don’t see your industry?" accent="Let’s talk." />
    </>
  );
}
