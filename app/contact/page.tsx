import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";
import ContactForm from "@/components/ContactForm";
import { Reveal } from "@/components/ui";
import { ContactDetails, socials } from "@/components/SectionsBottom";
import { contact } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Contact Mintaera Consulting LLP | Jaipur, Rajasthan",
  absoluteTitle: true,
  description: "Talk to Mintaera Consulting LLP in Jaipur about sales, business development, IT consulting, marketing or AI consulting. Start with a conversation, not a contract.",
  path: "/contact",
  keywords: ["contact Mintaera Consulting", "business consultant Jaipur", "IT consulting Jaipur", "AI consultancy contact"],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
      <section data-header="dark" className="relative overflow-hidden bg-ink-900 pb-24 pt-32 text-white md:pt-40">
        <div className="absolute inset-0 bg-cover bg-center opacity-60" style={{ backgroundImage: "url(/hero/hero-silk.webp)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(105deg, #0B2420 0%, rgba(11,36,32,.92) 45%, rgba(11,36,32,.7) 100%)" }} />
        <div className="container relative grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-brand-300">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-300" /> {contact.eyebrow}
            </p>
            <h1 className="mt-5 text-4xl font-light leading-[1.1] md:text-6xl">
              Start with a conversation, <span className="text-brand-300">not a contract.</span>
            </h1>
            <p className="mt-6 max-w-md text-base font-light leading-relaxed text-white/65">{contact.body}</p>

            <Reveal className="mt-10">
              <ol className="space-y-5">
                {contact.steps.map((s, i) => (
                  <li key={s.t} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand/50 text-xs text-brand-300">0{i + 1}</span>
                    <span>
                      <span className="block text-[15px] text-white">{s.t}</span>
                      <span className="block text-sm font-light text-white/55">{s.d}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className="mt-12">
              <p className="mb-6 text-xs uppercase tracking-[0.2em] text-white/40">Direct contact</p>
              <ContactDetails />
              <div className="mt-8 flex gap-3">
                {socials.map(({ Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/70 transition-all hover:border-brand hover:bg-brand hover:text-white">
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
