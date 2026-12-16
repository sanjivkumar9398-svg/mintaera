"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Floating "back to top" button (bottom-right). Appears after scrolling; ring shows page progress. */
export default function BackToTop() {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setShow(window.scrollY > 400);
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  const r = 22;
  const c = 2 * Math.PI * r;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      title="Back to top"
      className={`group fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand shadow-[0_10px_30px_-8px_rgba(11,36,32,.45)] ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:bg-brand hover:text-white md:bottom-8 md:right-8 ${
        show ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {/* scroll progress ring */}
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden>
        <circle cx="24" cy="24" r={r} fill="none" stroke="rgba(14,156,142,.15)" strokeWidth="2" />
        <circle
          cx="24"
          cy="24"
          r={r}
          fill="none"
          stroke="#0E9C8E"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - progress)}
          className="transition-[stroke-dashoffset] duration-150 group-hover:stroke-white"
        />
      </svg>
      <ArrowUp size={18} strokeWidth={2.2} className="relative transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}
