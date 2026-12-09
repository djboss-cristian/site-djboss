"use client";

import { STATS } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Video hero (placeholder) */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black" />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 20%, rgba(212,175,55,0.35), transparent 45%), radial-gradient(circle at 70% 80%, rgba(239,68,68,0.25), transparent 50%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
        <p className="mb-4 text-sm font-bold tracking-[0.4em] text-yellow-400 uppercase">
          DJ GOS • MEGAFUNK • AGRONEJO
        </p>
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black leading-[0.95] tracking-tight text-white">
          O show que <span className="text-yellow-400">vira memória</span>
          <br />
          no agro.
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl mx-auto">
          Megafunk e Agronejo com energia de arena. 170M+ views, 3,5M ouvintes mensais,
          turnê nacional.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/contratante"
            className="rounded-full bg-yellow-400 px-8 py-4 text-base font-black text-black hover:bg-yellow-300 transition transform hover:scale-105"
          >
            Contratar show →
          </a>
          <a
            href="#musica"
            className="rounded-full border-2 border-white/30 px-8 py-4 text-base font-bold text-white hover:bg-white/10 transition"
          >
            Ouvir agora
          </a>
        </div>

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-black text-white">{s.value}</div>
              <div className="mt-1 text-xs text-white/60 uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 animate-bounce">
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
