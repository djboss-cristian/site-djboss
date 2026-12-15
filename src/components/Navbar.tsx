"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header
      className="fixed top-0 inset-x-0 z-[200] bg-[#080808]/85 backdrop-blur-xl border-b border-white/[0.07] shadow-[0_1px_0_0_rgba(255,106,26,0.12)]"
      role="banner"
    >
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#FF6A1A]/35 to-transparent" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] rounded-md -m-2 p-2"
            aria-label="DJ BOSS - Início"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#FF9F0A]/50 bg-[#FF9F0A]/10 text-[13px] font-semibold tracking-[-0.03em] tracking-tight text-[#FF9F0A] transition-all duration-200 group-hover:bg-[#FF9F0A] group-hover:text-black">
              B
            </span>
            <span className="text-lg font-semibold tracking-[-0.03em] tracking-tight text-[#F7F5F2]">
              DJ <span className="text-[#FF9F0A]">BOSS</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Navegação principal">
            {NAV_LINKS.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`relative pb-1 text-[13px] font-bold tracking-wider uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] rounded-md -m-1 p-1 ${active ? "text-[#FF9F0A]" : "text-white/65 hover:text-white"}`}
                  aria-current={active ? "page" : undefined}
                >
                  {l.label}
                  <span
                    className={`absolute -bottom-0.5 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-[#FF9F0A] transition-all duration-300 ${active ? "w-6 opacity-100" : "w-0 opacity-0"}`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
            <Link
              href="/contratante"
              className="btn-press ml-2 rounded-full bg-[#FF9F0A] px-5 py-2.5 text-sm font-semibold tracking-[-0.03em] text-black shadow-[0_10px_30px_-10px_rgba(255,106,26,0.5)] hover:bg-[#FFB347] transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
            >
              Contratar show
            </Link>
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden inline-flex items-center justify-center p-2 text-white hover:text-[#FF9F0A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] rounded-lg"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`lg:hidden bg-[#080808]/98 border-t border-white/[0.07] backdrop-blur-xl overflow-hidden transition-all duration-300 ease-out ${open ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0 pointer-events-none border-transparent"}`}
        role="navigation"
        aria-label="Menu mobile"
        aria-hidden={!open}
      >
        <div className="px-4 py-4 space-y-1">
          {NAV_LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-bold tracking-wide uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] ${active ? "text-[#FF9F0A] bg-[#FF9F0A]/10 border border-[#FF9F0A]/25" : "text-white/75 hover:text-white hover:bg-white/[0.04] border border-transparent"}`}
              >
                <span>{l.label}</span>
                {active && <span className="h-1.5 w-1.5 rounded-full bg-[#FF9F0A]" aria-hidden="true" />}
              </Link>
            );
          })}
          <Link
            href="/contratante"
            onClick={() => setOpen(false)}
            className="btn-press mt-3 block rounded-full bg-[#FF9F0A] px-5 py-3.5 text-center text-sm font-semibold tracking-[-0.03em] text-black shadow-[0_12px_35px_-10px_rgba(255,106,26,0.55)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50"
          >
            Contratar show →
          </Link>
        </div>
      </div>
    </header>
  );
}
