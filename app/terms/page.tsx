import type { Metadata } from "next";
import { breadcrumbSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/page";

export const metadata: Metadata = pageMeta({ title: "Terms & Conditions", description: "Terms & Conditions for the Mintaera Consulting LLP website and services.", path: "/terms" });

const sections = [
  { h: "Agreement", p: "By using this website you agree to these terms. If you do not agree, please do not use the site." },
  { h: "Use of the website", p: "You may use this website for lawful purposes only and must not attempt to disrupt or misuse it." },
  { h: "Content", p: "All content on this site belongs to Mintaera Consulting LLP unless stated otherwise and may not be reproduced without permission." },
  { h: "Services", p: "Any services we provide are governed by a separate written agreement between you and Mintaera." },
  { h: "No warranty", p: "The website is provided as is. We aim to keep information accurate but make no guarantees." },
  { h: "Limitation of liability", p: "To the extent permitted by law, we are not liable for any loss arising from use of this website." },
  { h: "Governing law", p: "These terms are governed by the laws of India, with courts in Jaipur having jurisdiction." },
  { h: "Contact", p: "Questions about these terms? Email hello@mintaera.com." },
];

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Terms & Conditions", path: "/terms" }])} />
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]} eyebrow="Legal" title="Terms & Conditions" intro="Last updated: December 2026" />
      <section className="bg-white py-16 md:py-24">
        <div className="container max-w-3xl">
          {sections.map((s) => (
            <div key={s.h} className="mb-10">
              <h2 className="text-2xl font-light text-ink">{s.h}</h2>
              <p className="mt-3 text-[16px] font-light leading-[1.8] text-ink/70">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
