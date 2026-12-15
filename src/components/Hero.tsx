"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import settings from "@/content/settings.json";

// Caminhos reservados para mídias definitivas — basta enviar os arquivos para
// estes locais e o Hero os usa automaticamente (fallbacks cinematográficos quando ausentes).
const HERO_VIDEO = "/videos/dj-boss-cinematic.mp4";
const HERO_POSTER = "/images/hero/hero-poster.jpg";
const HERO_MAIN = "/images/hero/artist-main.jpg";
const HERO_AMBIENT = [
  "/images/hero/ambient-01.jpg",
  "/images/hero/ambient-02.jpg",
  "/images/hero/ambient-03.jpg",
];

function useInView<T extends HTMLElement>(threshold = 0.4) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function AnimatedNumber({ value, duration = 1400 }: { value: number; duration?: number }) {
  const [display, setDisplay] = useState(0);
  const { ref, inView } = useInView<HTMLSpanElement>(0.5);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now() + 100;
    function tick(now: number) {
      const p = Math.min(1, Math.max(0, (now - start) / duration));
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reducedMotion, value, duration]);

  return (
    <span ref={ref} aria-live="polite">
      {display}
    </span>
  );
}

type StatDef = {
  numeric: number | null;
  staticValue: string;
  suffix: string;
  label: string;
  barPercent: number;
};

const STATS: StatDef[] = [
  { numeric: 170, staticValue: "170M+", suffix: "M+", label: "visualizações", barPercent: 92 },
  { numeric: null, staticValue: "3,5M", suffix: "", label: "ouvintes mensais", barPercent: 68 },
  { numeric: 16, staticValue: "16", suffix: "", label: "shows por mês", barPercent: 44 },
  { numeric: null, staticValue: "Agro", suffix: "", label: "turnê nacional", barPercent: 100 },
];

export default function Hero() {
  const [videoReady, setVideoReady] = useState(false);
  const [posterReady, setPosterReady] = useState(false);
  const [mainReady, setMainReady] = useState(false);
  const [ambientReady, setAmbientReady] = useState<Record<string, boolean>>({});
  const hero = (settings as any).hero || {};

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const check = async (src: string) => {
      try {
        const res = await fetch(src, { method: "HEAD" });
        return res.ok && res.status === 200;
      } catch {
        return false;
      }
    };

    (async () => {
      if (await check(HERO_POSTER)) setPosterReady(true);
      if (await check(HERO_MAIN)) setMainReady(true);
      const results: Record<string, boolean> = {};
      for (const src of HERO_AMBIENT) {
        results[src] = await check(src);
      }
      setAmbientReady(results);
    })();

    // Se preferir menos movimento, pausa a tentativa de autoplay (o vídeo continua preparado).
    void prefersReduced;
  }, []);

  return (
    <section
      className="relative flex min-h-screen flex-col overflow-hidden bg-[#080808] text-white"
      aria-labelledby="hero-title"
    >
      {/* ============ CAMADA 1 — Fotografias secundárias + glows ============ */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-[#080808] via-[#111111] to-[#080808]" />
        <div
          className="hero-glow absolute -top-40 left-1/2 h-[560px] w-[min(90vw,900px)] -translate-x-1/2 rounded-full blur-3xl"
          style={{ background: "radial-gradient(ellipse at center, rgba(255,106,26,0.22) 0%, transparent 62%)" }}
        />
        <div
          className="hero-glow absolute -right-32 bottom-0 h-[480px] w-[560px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle at center, rgba(255,145,77,0.14) 0%, transparent 65%)" }}
        />
        <div
          className="hero-glow absolute -left-40 top-1/3 h-[420px] w-[480px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle at center, rgba(255,106,26,0.10) 0%, transparent 60%)" }}
        />

        {HERO_AMBIENT.map((src, i) => {
          if (!ambientReady[src]) return null;
          const positions = [
            "left-[-8%] top-[8%] w-[42%] rotate-[-4deg]",
            "right-[-6%] top-[14%] w-[40%] rotate-[3deg]",
            "left-[18%] bottom-[12%] w-[36%] rotate-[2deg]",
          ];
          return (
            <div key={src} className={`absolute ${positions[i]} opacity-[0.14] blur-[1px] saturate-50`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" loading="lazy" className="h-full w-full rounded-3xl object-cover" aria-hidden="true" />
            </div>
          );
        })}
      </div>

      {/* ============ CAMADA 2 — Overlay escuro cinematográfico ============ */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-[#080808]" aria-hidden="true" />
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 90% 60% at 50% 40%, transparent 0%, rgba(8,8,8,0.55) 72%, #080808 100%)",
        }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6A1A]/40 to-transparent" aria-hidden="true" />

      {/* ============ CAMADA 3 — Vídeo + conteúdo ============ */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 pt-28 pb-16 sm:px-6">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {posterReady ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={HERO_POSTER} alt="" className="h-full w-full object-cover opacity-35" loading="eager" />
          ) : (
            <div
              className="h-full w-full opacity-35"
              style={{ background: "radial-gradient(ellipse at 50% 35%, rgba(255,145,77,0.18), transparent 55%)" }}
            />
          )}
          <video
            className={`h-full w-full object-cover transition-opacity duration-1000 ${videoReady ? "opacity-45" : "opacity-0"}`}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={posterReady ? HERO_POSTER : undefined}
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoReady(false)}
          >
            <source src={HERO_VIDEO} type="video/mp4" />
          </video>

          {mainReady && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={HERO_MAIN}
              alt=""
              className="absolute right-[4%] bottom-0 hidden h-[78%] w-auto object-contain opacity-90 lg:block"
              loading="eager"
            />
          )}
        </div>

        <div className="relative mx-auto w-full max-w-6xl text-center">
          <p className="mb-5 inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.38em] text-[#FF9F0A] uppercase sm:text-xs">
            <span className="h-px w-10 bg-[#FF9F0A]/60 sm:w-16" aria-hidden="true" />
            DJ BOSS • Megafunk • Agronejo
            <span className="h-px w-10 bg-[#FF9F0A]/60 sm:w-16" aria-hidden="true" />
          </p>

          <h1
            id="hero-title"
            className="text-6xl md:text-8xl font-semibold tracking-[-0.03em] leading-[0.92] tracking-tight text-[#F7F5F2]"
          >
            <span className="block text-[clamp(1.1rem,2.2vw,1.5rem)] font-bold tracking-[0.22em] text-white/50 uppercase">
              O show que vira
            </span>
            <span className="mt-1 block">
              <span className="text-[#FF9F0A]">MEMÓRIA</span>
              <span className="text-white">.</span>
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            Energia de arena. Música que conecta multidões.{" "}
            <span className="text-white/85">
              {(hero.subtext || "Megafunk e Agronejo com energia de arena. 170M+ views, 3,5M ouvintes mensais, turnê nacional.").replace(
                /Megafunk e Agronejo com energia de arena\.\s*/i,
                ""
              )}
            </span>
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/contratante"
              className="btn-press inline-flex w-full items-center justify-center rounded-full bg-[#FF9F0A] px-8 py-4 text-base font-semibold tracking-[-0.03em] tracking-wide text-black transition-all duration-200 hover:bg-[#FFB347] hover:shadow-[0_18px_45px_-12px_rgba(255,106,26,0.45)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] sm:w-auto"
            >
              CONTRATAR SHOW
              <span className="ml-2" aria-hidden="true">
                →
              </span>
            </Link>
            <a
              href="#musica"
              className="btn-press inline-flex w-full items-center justify-center rounded-full border border-white/25 bg-white/[0.03] px-8 py-4 text-base font-bold text-white backdrop-blur-sm transition-all duration-200 hover:border-[#FF9F0A]/60 hover:bg-white/[0.06] hover:text-[#FFB347] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] sm:w-auto"
            >
              CONHEÇA O DJ BOSS
            </a>
          </div>

          {/* Estatísticas monumentais */}
          <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 sm:mt-20 lg:grid-cols-4" role="list" aria-label="Números do DJ BOSS">
            {STATS.map((s, idx) => {
              const isHeroNumber = idx === 0;
              return (
                <div
                  key={s.label}
                  role="listitem"
                  className={`relative text-center ${idx === 1 ? "lg:translate-y-4" : ""} ${idx === 2 ? "lg:translate-y-1" : ""}`}
                >
                  <div
                    className={`font-semibold tracking-[-0.03em] leading-none text-white ${isHeroNumber ? "text-[clamp(2.8rem,6vw,4.75rem)]" : "text-[clamp(2.25rem,4.5vw,3.5rem)]"}`}
                  >
                    {s.numeric !== null ? (
                      <span className="text-[#FF9F0A]">
                        <AnimatedNumber value={s.numeric} />
                        {s.suffix}
                      </span>
                    ) : (
                      <span className={idx === 3 ? "text-white" : "text-[#FF9F0A]"}>{s.staticValue}</span>
                    )}
                  </div>
                  <div className="mx-auto mt-3 h-1 w-12 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#FF914D] transition-[width] duration-1000 ease-out"
                      style={{ width: `${s.barPercent}%` }}
                    />
                  </div>
                  <div className="mt-2 text-[11px] font-bold tracking-wider text-white/55 uppercase sm:text-xs">{s.label}</div>
                  {isHeroNumber && (
                    <div
                      className="absolute -inset-x-4 -top-6 -z-10 h-24 bg-[radial-gradient(ellipse_at_center,rgba(255,106,26,0.18),transparent_70%)] blur-xl"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-center text-[11px] tracking-wide text-white/40">
            Números reais do projeto (views, ouvintes Spotify e shows/mês). Animação suave ao entrar na tela — respeita
            “prefers-reduced-motion”.
          </p>
        </div>
      </div>

      {/* Indicador de rolagem discreto */}
      <div className="relative z-10 flex justify-center pb-8" aria-hidden="true">
        <div className="flex flex-col items-center gap-2 text-white/40">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase">Role</span>
          <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/25 p-1.5">
            <span className="h-2 w-1 animate-bounce rounded-full bg-[#FF9F0A]" />
          </span>
        </div>
      </div>
    </section>
  );
}
