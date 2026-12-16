import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { Logo, Reveal, SectionHead } from "./ui";
import ContactForm from "./ContactForm";
import Faq from "./Faq";
import { slugify, solutions } from "@/content/services";
import { LinkedinIcon, InstagramIcon } from "./SocialIcons";
import { industryList, industriesIntro, faqs, contact, footer, site } from "@/content/site";

export const socials = [
  { Icon: LinkedinIcon, href: site.socials.linkedin, label: "LinkedIn" },
  { Icon: InstagramIcon, href: site.socials.instagram, label: "Instagram" },
];

/** Photo card grid of the industries we serve. */
export function IndustryGrid({ limit }: { limit?: number }) {
  const list = limit ? industryList.slice(0, limit) : industryList;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((ind, i) => (
        <Reveal key={ind.title} delay={(i % 4) * 80}>
          <a
            href={`/industries/${ind.slug}`}
            className="group relative flex aspect-[4/5] scroll-mt-28 flex-col justify-end overflow-hidden rounded-2xl bg-ink-900 p-6 text-white"
          >
            <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${ind.img})` }} aria-hidden />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2420] via-[#0B2420]/55 to-[#0B2420]/5" aria-hidden />
            <div className="absolute inset-0 bg-brand/10 mix-blend-color" aria-hidden />
            <div className="relative">
              <span className="text-xs font-light tabular-nums text-brand-300">0{i + 1}</span>
              <h3 className="mt-2 text-lg font-normal leading-snug">{ind.title}</h3>
              <p className="mt-2 max-h-0 overflow-hidden text-sm font-light leading-relaxed text-white/70 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                {ind.desc}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-brand-200">
                Explore <ArrowRight size={13} className="transition group-hover:translate-x-1" />
              </span>
            </div>
          </a>
        </Reveal>
      ))}
    </div>
  );
}

export function Industries() {
  return (
    <section id="industries" className="scroll-mt-20 py-20 md:py-28">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow={industriesIntro.eyebrow} title={industriesIntro.title} accent={industriesIntro.titleAccent}>
            <p className="mt-5 max-w-xl text-[15px] font-light leading-relaxed text-ink/60">{industriesIntro.body}</p>
          </SectionHead>
          <Reveal>
            <a href="/industries" className="flex items-center gap-1.5 text-sm font-medium text-brand">All industries <ArrowRight size={15} /></a>
          </Reveal>
        </div>
        <div className="mt-14">
          <IndustryGrid />
        </div>
      </div>
    </section>
  );
}

export function HomeFaq() {
  return (
    <section id="faq" className="scroll-mt-24 bg-white py-20 md:py-28">
      <div className="container grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead eyebrow="FAQ" title="Questions," accent="answered." />
          <Reveal className="mt-6">
            <p className="max-w-sm text-[15px] font-light leading-relaxed text-ink/60">Can’t find what you’re looking for? Our team is happy to help.</p>
            <a href="/contact" className="btn-primary mt-7">Ask us anything <ArrowRight size={16} /></a>
          </Reveal>
        </div>
        <Reveal>
          <Faq items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}

export function ContactDetails() {
  return (
    <div className="space-y-4">
      <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-white/80 transition hover:text-brand-300">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5"><Mail size={17} /></span>{site.email}
      </a>
      <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-white/80 transition hover:text-brand-300">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5"><Phone size={17} /></span>{site.phone}
      </a>
      <p className="flex items-start gap-3 text-white/80">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5"><MapPin size={17} /></span>
        <span className="max-w-sm pt-2 leading-relaxed">{site.address}</span>
      </p>
    </div>
  );
}

export function Contact({ service, title, accent, body }: { service?: string; title?: string; accent?: string; body?: string }) {
  return (
    <section id="contact" data-header="dark" className="relative scroll-mt-20 overflow-hidden bg-ink-900 py-20 text-white md:py-28">
      <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-brand/20 blur-[140px]" />
      <div className="container relative grid gap-14 lg:grid-cols-2">
        <div>
          <SectionHead eyebrow={contact.eyebrow} title={title ?? contact.title} accent={accent ?? contact.titleAccent} dark>
            <p className="mt-6 max-w-md text-[15px] font-light leading-relaxed text-white/60">{body ?? contact.body}</p>
          </SectionHead>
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
          <Reveal className="mt-10 border-t border-white/10 pt-10">
            <ContactDetails />
          </Reveal>
          <Reveal className="mt-8 flex gap-3">
            {socials.map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Mintaera on ${label}`} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white">
                <Icon size={16} />
              </a>
            ))}
          </Reveal>
        </div>
        <Reveal delay={120}>
          <ContactForm service={service} />
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const cols = [
    { title: "Solutions", links: [...solutions.map((s) => ({ t: s.name, h: `/services/${s.id}` })), { t: "All solutions", h: "/services" }] },
    { title: "Industries", links: industryList.map((i) => ({ t: i.title, h: `/industries/${i.slug}` })) },
    {
      title: "Quick Links",
      links: [
        { t: "Home", h: "/" },
        { t: "About", h: "/about" },
        { t: "Our Approach", h: "/about#process" },
        { t: "Industries", h: "/industries" },
        { t: "FAQ", h: "/#faq" },
        { t: "Contact", h: "/contact" },
      ],
    },
  ];
  return (
    <footer data-header="dark" className="relative overflow-hidden border-t border-white/10 bg-[#081B18] text-white">
      <div className="pointer-events-none absolute inset-0 bg-contain bg-center bg-no-repeat opacity-[0.07]" style={{ backgroundImage: "url(/world-dots.webp)" }} aria-hidden />

      <div className="container relative">
        {/* top: brand + call to action */}
        <div className="grid gap-12 border-b border-white/10 py-16 md:py-20 lg:grid-cols-2">
          <div>
            <Logo dark className="text-[34px]" />
            <p className="mt-6 max-w-sm text-[15px] font-light leading-relaxed text-white/60">{footer.blurb}</p>
            <div className="mt-7 flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/70 transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white">
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>
          <div className="lg:pl-12">
            <p className="text-xs uppercase tracking-[0.22em] text-white/45">Let’s talk</p>
            <p className="mt-3 text-2xl font-light leading-snug text-white">{footer.ctaTitle}</p>
            <a href={site.contactUrl} className="btn-primary mt-7">Let’s Talk Growth <ArrowRight size={16} /></a>
          </div>
        </div>

        {/* link columns */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
          {cols.map((c) => (
            <div key={c.title}>
              <p className="text-xs uppercase tracking-[0.14em] text-white/45">{c.title}</p>
              <ul className="mt-6 space-y-3.5">
                {c.links.map((l) => (
                  <li key={l.t}>
                    <a href={l.h} className="text-[15px] font-light text-white/75 transition-colors hover:text-brand-300">{l.t}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-white/45">Contact</p>
            <ul className="mt-6 space-y-3.5 text-[15px] font-light text-white/75">
              <li><a href={`mailto:${site.email}`} className="transition-colors hover:text-brand-300">{site.email}</a></li>
              <li><a href={`tel:${site.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-brand-300">{site.phone}</a></li>
              <li className="leading-relaxed text-white/60">{site.address}</li>
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-sm font-light text-white/40 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
            <a href="/privacy" className="transition hover:text-white">Privacy Policy</a>
            <a href="/terms" className="transition hover:text-white">Terms &amp; Conditions</a>
          </div>
          <p className="flex items-center gap-2 text-[11px] sm:text-sm"><MapPin size={14} className="shrink-0 text-brand-300" />{site.addressShort}</p>
        </div>
      </div>
    </footer>
  );
}
