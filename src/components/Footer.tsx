"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  const [year, setYear] = useState<number>(2026);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);

  return (
    <footer className="relative bg-[#080808] text-white border-t border-white/[0.08]" role="contentinfo">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6A1A]/45 to-transparent" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <p className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FF9F0A]/50 bg-[#FF9F0A]/10 text-[13px] font-semibold tracking-[-0.03em] text-[#FF9F0A]">
                B
              </span>
              <span className="text-xl font-semibold tracking-[-0.03em] tracking-tight text-[#F7F5F2]">
                DJ <span className="text-[#FF9F0A]">BOSS</span>
              </span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              Megafunk • Agronejo • Energia de arena.
              <br />
              O show que vira memória.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold tracking-[-0.03em] tracking-[0.2em] uppercase text-white/80">Navegação</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/55">
              {NAV_LINKS.slice(0, 6).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#FFB347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold tracking-[-0.03em] tracking-[0.2em] uppercase text-white/80">Fã &amp; Business</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/55">
              <li>
                <Link href="/faclube" className="transition-colors hover:text-[#FFB347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] rounded">
                  Fã Clube
                </Link>
              </li>
              <li>
                <Link href="/contratante" className="transition-colors hover:text-[#FFB347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] rounded">
                  Contratar show
                </Link>
              </li>
              <li>
                <Link href="/lancamento" className="transition-colors hover:text-[#FFB347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] rounded">
                  Lançamento
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold tracking-[-0.03em] tracking-[0.2em] uppercase text-white/80">Contato</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/55">
              <li>
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#FFB347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] rounded"
                >
                  WhatsApp Booking
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition-colors hover:text-[#FFB347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] rounded"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#FFB347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] rounded">
                  Instagram
                </a>
              </li>
              <li>
                <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#FFB347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] rounded">
                  TikTok
                </a>
              </li>
              <li>
                <a href={SITE.youtube} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#FFB347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] rounded">
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-7 text-xs text-white/40 sm:flex-row">
          <p>© {year} DJ BOSS. Todos os direitos reservados.</p>
          <p className="flex items-center gap-3">
            <span>Privacidade</span>
            <span className="h-1 w-1 rounded-full bg-[#FF9F0A]" aria-hidden="true" />
            <span>LGPD</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
