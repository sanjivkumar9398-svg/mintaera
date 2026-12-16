"use client";

import { useEffect, useRef } from "react";

/** Mintaera wordmark: "Minta" in charcoal (or white on dark), "era" in teal. */
export function Logo({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <span
      className={`font-logo font-semibold tracking-[-0.03em] leading-none select-none ${className}`}
      aria-label="Mintaera"
    >
      <span className={dark ? "text-white" : "text-ink"}>Minta</span>
      <span className="text-brand">era</span>
    </span>
  );
}

/** Fades children in when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function SectionHead({
  eyebrow,
  title,
  accent,
  dark = false,
  center = false,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  dark?: boolean;
  center?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <span className={`eyebrow ${dark ? "eyebrow-dark" : "eyebrow-light"}`}>
        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
        {eyebrow}
      </span>
      <h2 className={`h-section mt-5 ${dark ? "text-white" : "text-ink"}`}>
        {title} {accent && <span className="text-brand">{accent}</span>}
      </h2>
      {children}
    </Reveal>
  );
}

/** The rising bar chart from the Mintaera banner, animated. */
export function GrowthBars({ className = "" }: { className?: string }) {
  const bars = [
    { h: "22%", c: "bg-brand-100/80" },
    { h: "40%", c: "bg-brand-200" },
    { h: "58%", c: "bg-brand-300" },
    { h: "76%", c: "bg-brand-400" },
    { h: "94%", c: "bg-brand" },
  ];
  return (
    <div className={`relative flex h-full items-end gap-[6%] ${className}`} aria-hidden>
      {bars.map((b, i) => (
        <div key={i} className="relative flex h-full flex-1 items-end">
          <div
            className={`w-full origin-bottom rounded-t-md ${b.c} animate-grow`}
            style={{ height: b.h, animationDelay: `${300 + i * 140}ms` }}
          />
          {i === bars.length - 1 && (
            <span
              className="absolute left-1/2 -translate-x-1/2 animate-pop"
              style={{ bottom: `calc(${b.h} + 14px)`, animationDelay: "1.2s" }}
            >
              <span className="block h-5 w-5 animate-float rounded-full bg-white shadow-[0_0_30px_rgba(127,207,196,.9)]" />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
