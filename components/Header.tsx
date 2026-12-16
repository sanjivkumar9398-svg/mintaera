"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronDown, Menu, X, ArrowRight, Search, Megaphone, CalendarCheck, Workflow, Handshake, Compass, Rocket, BarChart3,
  Target, Settings2, GraduationCap, BookOpen, Mic, ShieldCheck, Gauge, Database, Bot, Route, LayoutDashboard, TrendingUp,
  Monitor, Factory, HeartPulse, Building2, Briefcase, Truck, Sparkles, Info, Mail, Layers, HelpCircle,
} from "lucide-react";
import { Logo } from "./ui";
import { megaServices, megaIndustries, site } from "@/content/site";
import { LinkedinIcon, InstagramIcon } from "./SocialIcons";
import { itemSlug } from "@/content/services";

const ICONS: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>> = {
  search: Search, megaphone: Megaphone, calendar: CalendarCheck, workflow: Workflow, handshake: Handshake,
  compass: Compass, rocket: Rocket, chart: BarChart3, target: Target, settings: Settings2,
  graduation: GraduationCap, book: BookOpen, mic: Mic, shield: ShieldCheck, gauge: Gauge,
  database: Database, bot: Bot, route: Route, dashboard: LayoutDashboard, trending: TrendingUp,
  monitor: Monitor, factory: Factory, heart: HeartPulse, building: Building2, briefcase: Briefcase, truck: Truck, sparkles: Sparkles,
};

type MenuKey = "services" | "industries" | "company" | null;

/** One menu entry: tinted icon + title + description (SolveJet-style). */
function MegaItem({ title, desc, icon, href, i }: { title: string; desc: string; icon: string; href: string; i: number }) {
  const Icon = ICONS[icon] ?? Target;
  return (
    <a href={href} className="mega-item group flex h-full items-start gap-3.5 p-5 transition-colors duration-200 hover:bg-brand-50/70" style={{ animationDelay: `${60 + i * 35}ms` }}>
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand/[0.08] text-brand transition-all duration-300 group-hover:scale-110 group-hover:bg-brand group-hover:text-white">
        <Icon size={17} strokeWidth={1.7} />
      </span>
      <span className="min-w-0">
        <span className="flex items-center gap-1.5 text-[14px] leading-snug text-ink transition-colors group-hover:text-brand">
          {title}
          <ArrowRight size={13} className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
        </span>
        <span className="mt-1 line-clamp-2 block text-xs font-light leading-relaxed text-ink/45">{desc}</span>
      </span>
    </a>
  );
}

function ServicesMenu() {
  const [tab, setTab] = useState(0);
  const g = megaServices[tab];
  return (
    <div className="flex">
      <aside className="flex w-[250px] shrink-0 flex-col border-r border-line bg-paper/60 p-4">
        <p className="px-4 pb-3 pt-2 text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">Our solutions</p>
        {megaServices.map((s, i) => (
          <a
            key={s.group}
            href={`/services/${s.slug}`}
            onMouseEnter={() => setTab(i)}
            onFocus={() => setTab(i)}
            className={`relative flex items-center justify-between rounded-xl px-4 py-3 text-left text-[15px] transition-all duration-200 ${
              tab === i ? "bg-white text-ink shadow-[0_4px_14px_-6px_rgba(11,36,32,.18)]" : "text-ink/55 hover:text-ink"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <span className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${tab === i ? "bg-brand scale-100" : "scale-0 bg-brand"}`} />
              {s.group}
            </span>
          </a>
        ))}
        <div className="mt-auto border-t border-line px-4 pt-5">
          <p className="text-xs leading-relaxed text-ink/40">Not sure where to start? Talk to our team.</p>
          <a href="/services" className="mt-3 inline-flex items-center gap-1.5 text-sm text-ink/60 transition hover:text-brand">
            View all solutions <ArrowRight size={13} />
          </a>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <div key={tab} className="mega-tab">
          <div className="border-b border-line px-6 py-5">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-brand">{g.group}</p>
                <p className="mt-1 text-[15px] font-light text-ink/60">{g.blurb}</p>
              </div>
              <a href={`/services/${g.slug}`} className="mt-1 inline-flex shrink-0 items-center gap-1.5 text-sm text-brand transition hover:text-brand-700">Explore <ArrowRight size={13} /></a>
            </div>
          </div>
          <ul className="grid grid-cols-2">
            {g.items.map((it, i) => (
              <li key={it.title} className={`border-line ${i % 2 === 0 ? "border-r" : ""} ${i < g.items.length - (g.items.length % 2 ? 1 : 2) ? "border-b" : ""}`}>
                <MegaItem {...it} href={`/services/${g.slug}/${itemSlug(it.title)}`} i={i} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function IndustriesMenu() {
  return (
    <div className="flex">
      <div className="min-w-0 flex-1">
        <div className="border-b border-line px-6 py-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-brand">Industries</p>
          <p className="mt-1 text-[15px] font-light text-ink/60">Industry-agnostic: finding, winning and keeping customers works the same way wherever you operate.</p>
        </div>
        <ul className="grid grid-cols-2">
          {megaIndustries.map((it, i) => (
            <li key={it.title} className={`border-line ${i % 2 === 0 ? "border-r" : ""} ${i < megaIndustries.length - 2 ? "border-b" : ""}`}>
              <MegaItem {...it} href={`/industries/${it.slug}`} i={i} />
            </li>
          ))}
        </ul>
      </div>
      <aside className="relative flex w-[260px] shrink-0 flex-col justify-between overflow-hidden bg-ink-900 p-6 text-white">
        {/* glass-tower photo with a teal tint so the text stays readable */}
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(/img/n0.webp)" }} aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B2420]/90 via-[#0B2420]/40 to-[#0B2420]/85" aria-hidden />
        <div className="absolute inset-0 bg-brand/10 mix-blend-color" aria-hidden />
        <div className="relative">
          <p className="text-[11px] uppercase tracking-[0.16em] text-brand-300">Not listed?</p>
          <p className="mt-3 text-lg font-light leading-snug">Built for any industry that sells.</p>
        </div>
        <a href="/contact" className="btn-primary relative mt-6 !py-2.5">Talk to us <ArrowRight size={14} /></a>
      </aside>
    </div>
  );
}

function SmallMenu({ items }: { items: { t: string; d: string; href: string; icon: React.ComponentType<{ size?: number; strokeWidth?: number }> }[] }) {
  return (
    <ul className="p-2">
      {items.map((it, i) => (
        <li key={it.t}>
          <a href={it.href} className="mega-item group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-brand-50/70" style={{ animationDelay: `${50 + i * 35}ms` }}>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand/[0.08] text-brand transition group-hover:bg-brand group-hover:text-white">
              <it.icon size={15} strokeWidth={1.7} />
            </span>
            <span>
              <span className="block text-sm text-ink group-hover:text-brand">{it.t}</span>
              <span className="block text-xs font-light text-ink/45">{it.d}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

const companyItems = [
  { t: "About Us", d: "Who we are and how we think", href: "/about", icon: Info },
  { t: "Our Approach", d: "Discover, strategize, implement, optimize, scale", href: "/about#process", icon: Route },
  { t: "Ways to Work", d: "Project, advisory or embedded support", href: "/services#engage", icon: Layers },
  { t: "FAQ", d: "Questions, answered", href: "/#faq", icon: HelpCircle },
  { t: "Contact", d: "Start a conversation", href: "/contact", icon: Mail },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [onDark, setOnDark] = useState(true);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<MenuKey>(null);
  const [openMobile, setOpenMobile] = useState<string | null>(null);
  const closeT = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Is the header currently over a dark section? (sections marked data-header="dark")
    const on = () => {
      setScrolled(window.scrollY > 40);
      const y = 36;
      const dark = [...document.querySelectorAll<HTMLElement>('[data-header="dark"]')].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= y && r.bottom >= y;
      });
      setOnDark(dark);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("keydown", esc);
    };
  }, []);

  const enter = (k: MenuKey) => {
    if (closeT.current) clearTimeout(closeT.current);
    setMenu(k);
  };
  const leave = () => {
    if (closeT.current) clearTimeout(closeT.current);
    closeT.current = setTimeout(() => setMenu(null), 140);
  };

  const links: { label: string; key: MenuKey; href?: string }[] = [
    { label: "Services", key: "services", href: "/services" },
    { label: "Industries", key: "industries", href: "/industries" },
    { label: "Why Mintaera", key: null, href: "/#why" },
    { label: "Company", key: "company", href: "/about" },
  ];

  const solid = open || menu !== null; // menu open → solid white for readability
  const light = solid || !onDark; // dark text whenever the header sits over a light area
  const headerStyle = solid
    ? "border-b border-line bg-white/95 backdrop-blur-xl"
    : !scrolled
    ? "border-b border-transparent bg-transparent"
    : onDark
    ? "glass-dark border-b border-white/10"
    : "glass-light border-b border-white/60";
  const wide = menu === "services" || menu === "industries";

  return (
    <>
      {/* dim the page behind an open menu */}
      <div
        className={`fixed inset-0 z-40 bg-ink-900/20 backdrop-blur-[2px] transition-opacity duration-300 ${menu ? "opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden
      />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ${headerStyle}`}
        onMouseLeave={leave}
      >
        <div className="container relative flex h-[72px] items-center justify-between">
          <a href="/" aria-label="Mintaera home" onMouseEnter={() => enter(null)}>
            <Logo dark={!light} className="text-[26px] transition-colors" />
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <div key={l.label} className="relative">
                <a
                  href={l.href ?? "#"}
                  onMouseEnter={() => enter(l.key)}
                  onFocus={() => enter(l.key)}
                  onClick={(e) => {
                    // first tap (touch) opens the menu; a click while it is open goes to the page
                    if (l.key && menu !== l.key) {
                      e.preventDefault();
                      setMenu(l.key);
                    }
                  }}
                  aria-expanded={l.key ? menu === l.key : undefined}
                  className={`relative flex items-center gap-1 px-4 py-2 text-[14px] transition-colors ${
                    light
                      ? menu === l.key && l.key
                        ? "text-ink"
                        : "text-ink/60 hover:text-ink"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  {l.label}
                  {l.key && <ChevronDown size={14} className={`transition-transform duration-200 ${menu === l.key ? "rotate-180" : ""}`} />}
                  <span className={`absolute inset-x-4 -bottom-[17px] h-[2px] origin-left rounded bg-brand transition-transform duration-300 ${menu === l.key && l.key ? "scale-x-100" : "scale-x-0"}`} />
                </a>
                {l.key === "company" && menu === l.key && (
                  <div className="mega-panel absolute left-1/2 top-[calc(100%+17px)] w-[300px] -translate-x-1/2" onMouseEnter={() => enter(l.key)}>
                    <div className="overflow-hidden rounded-b-2xl border border-t-0 border-line bg-white shadow-[0_40px_80px_-30px_rgba(11,36,32,.35)]">
                      <SmallMenu items={companyItems} />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3" onMouseEnter={() => enter(null)}>
            <a href="/contact" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">Let’s Talk Growth</a>
            <button className={`rounded-full p-2 lg:hidden ${light ? "text-ink" : "text-white"}`} onClick={() => setOpen(!open)} aria-label="Toggle menu">
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Desktop mega panel — unrolls from under the header */}
          {wide && (
            <div
              key={menu}
              onMouseEnter={() => enter(menu)}
              className="mega-panel absolute left-1/2 top-full hidden w-[min(1080px,calc(100vw-48px))] -translate-x-1/2 lg:block"
            >
              <div className="overflow-hidden rounded-b-2xl border border-t-0 border-line bg-white shadow-[0_40px_80px_-30px_rgba(11,36,32,.35)]">
                {menu === "services" && <ServicesMenu />}
                {menu === "industries" && <IndustriesMenu />}
              </div>
            </div>
          )}
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-line bg-white lg:hidden">
            <div className="container py-4">
              {[
                { label: "Services", href: "/services", list: [...megaServices.map((g) => ({ t: g.group, h: `/services/${g.slug}` })), { t: "All solutions", h: "/services" }] },
                { label: "Industries", href: "/industries", list: [...megaIndustries.map((i) => ({ t: i.title, h: `/industries/${i.slug}` })), { t: "All industries", h: "/industries" }] },
                { label: "Why Mintaera", href: "/#why" },
                { label: "Company", href: "/about", list: companyItems.map((i) => ({ t: i.t, h: i.href })) },
              ].map((m) => (
                <div key={m.label} className="border-b border-line">
                  {m.list ? (
                    <button className="flex w-full items-center justify-between py-4 text-left text-base" onClick={() => setOpenMobile(openMobile === m.label ? null : m.label)}>
                      {m.label}
                      <ChevronDown size={18} className={`transition ${openMobile === m.label ? "rotate-180" : ""}`} />
                    </button>
                  ) : (
                    <a href={m.href} onClick={() => setOpen(false)} className="block py-4 text-base">{m.label}</a>
                  )}
                  {m.list && openMobile === m.label && (
                    <div className="mega-tab grid grid-cols-2 gap-x-3 gap-y-2.5 pb-4">
                      {m.list.map((i) => (
                        <a key={i.t} href={i.h} onClick={() => setOpen(false)} className="text-sm text-ink/60">{i.t}</a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <a href="/contact" onClick={() => setOpen(false)} className="btn-primary mt-5 w-full">Let’s Talk Growth</a>
              <div className="mt-6 flex justify-center gap-3 pb-2">
                {[
                  { Icon: LinkedinIcon, href: site.socials.linkedin, label: "LinkedIn" },
                  { Icon: InstagramIcon, href: site.socials.instagram, label: "Instagram" },
                ].map(({ Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Mintaera on ${label}`} className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink/60 transition hover:border-brand hover:bg-brand hover:text-white">
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
