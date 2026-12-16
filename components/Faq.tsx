"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

/** Accordion FAQ list (one open at a time). */
export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-t border-line">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="border-b border-line">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <h3 className={`text-lg font-light transition-colors md:text-xl ${isOpen ? "text-brand" : "text-ink"}`}>{f.q}</h3>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  isOpen ? "rotate-45 border-brand bg-brand text-white" : "border-ink/20 text-ink/50"
                }`}
              >
                <Plus size={16} />
              </span>
            </button>
            <div className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p className="max-w-3xl text-[15px] font-light leading-relaxed text-ink/65">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
