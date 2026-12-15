"use client";

import { useState } from "react";
import siteConfig from "@/content/site-config.json";

export default function FaqSection() {
  const faq = (siteConfig as any).faq;
  const [open, setOpen] = useState<number | null>(0);
  if (!faq?.items?.length) return null;

  return (
    <section className="bg-black py-20 border-t border-white/[0.1]" aria-labelledby="faq-title">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase text-center">FAQ</p>
        <h2 id="faq-title" className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-white text-center">{faq.title}</h2>
        <p className="mt-3 text-white/60 text-center">{faq.subtitle}</p>

        <div className="mt-10 space-y-3">
          {faq.items.map((item: any, i: number) => {
            const isOpen = open === i;
            return (
              <div key={i} className="rounded-3xl apple-glass border border-white/[0.1] overflow-hidden">
                <button
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-white font-semibold hover:apple-glass transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-inset"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-btn-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span>{item.q}</span>
                  <span className={`text-[#FF9F0A] text-xl shrink-0 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`} aria-hidden="true">+</span>
                </button>
                {isOpen && (
                  <div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} className="px-5 pb-5 text-white/70 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}