import Link from "next/link";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import ShowRequestMap from "@/components/ShowRequestMap";
import Banner from "@/components/Banner";
import AboutSection from "@/components/AboutSection";
import FaqSection from "@/components/FaqSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import settings from "@/content/settings.json";
import siteConfig from "@/content/site-config.json";
import shows from "@/content/shows.json";
import tracks from "@/content/tracks.json";
import release from "@/content/release.json";
import galleries from "@/content/galleries.json";

const sections = (siteConfig as any).sections || {};

export default function Home() {
  const upcomingShows = [...(shows as any[])]
    .sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 4);
  const focusTrack = (tracks as any[]).find((t) => t.isFocus) || (tracks as any[])[0];
  const latestGallery = (galleries as any[])[0];
  const wa = ((settings as any).site?.whatsapp || "").replace(/\D/g, "") || "5511999999999";
  const waLink = `https://wa.me/${wa}?text=${encodeURIComponent("Oi DJ BOSS! Quero contratar um show.")}`;

  return (
    <>
      <Banner />
      {sections.hero !== false && <Hero />}

      {sections.upcomingShows && (
        <section className="bg-black py-20 border-t border-white/[0.1]" aria-labelledby="proximos-shows-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
                <div>
                  <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase">Agenda</p>
                  <h2 id="proximos-shows-title" className="text-4xl font-semibold tracking-[-0.03em] text-white mt-2">Próximos shows</h2>
                </div>
                <Link href="/agenda" className="text-[#FF9F0A] font-bold hover:text-[#FFB347] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded">
                  Ver agenda →
                </Link>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {upcomingShows.map((s: any, i: number) => (
                <Reveal key={s.id} delay={i * 70}>
                  <article className="h-full rounded-3xl apple-glass border border-white/[0.1] p-5 card-lift hover:bg-white/10 hover:border-[#FF9F0A]/30">
                    <div className="text-[#FF9F0A] font-semibold tracking-[-0.03em] text-lg">
                      {new Date(s.date + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })}
                    </div>
                    <div className="mt-2 text-xl font-bold text-white">
                      {s.city} / {s.state}
                    </div>
                    <div className="text-sm text-white/60">{s.venue}</div>
                    <div className="mt-3">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        s.status === "confirmado" ? "bg-[#FF9F0A]/20 text-[#FF9F0A]" :
                        s.status === "em-breve" ? "bg-[#FF9F0A]/15 text-[#FF9F0A]" :
                        "bg-red-500/20 text-red-400"
                      }`}>{s.status}</span>
                    </div>
                    <a href="#pedir-show" className="mt-4 inline-block text-sm text-[#FF9F0A] font-bold hover:text-[#FFB347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded">
                      Quero na minha cidade →
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {sections.release && (
        <section id="musica" className="bg-zinc-950 py-20" aria-labelledby="lancamento-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <div>
                <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase">Lançamento</p>
                <h2 id="lancamento-title" className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-white">
                  {(release as any)?.title || focusTrack?.title || "Novo som"}
                </h2>
                <p className="mt-4 text-white/70 text-lg leading-relaxed">
                  {(release as any)?.description || "Megafunk que coloca o agro pra dançar. Ouça nas plataformas e salve no seu perfil."}
                </p>
                {(release as any)?.releaseDate && (
                  <p className="mt-3 text-sm text-[#FF9F0A] font-semibold">
                    Lançamento: {new Date((release as any).releaseDate + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}
                  </p>
                )}
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={(release as any)?.presaveUrl || (release as any)?.spotifyUrl || (settings as any).social?.spotify}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-press rounded-full bg-[#FF9F0A] px-6 py-3 font-bold text-black hover:bg-[#FFB347] transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    {(release as any)?.status === "upcoming" ? "Pré-save no Spotify" : "Ouvir no Spotify"}
                  </a>
                  <a
                    href={focusTrack?.youtubeUrl || (settings as any).social?.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-press rounded-full border border-white/30 px-6 py-3 font-bold text-white hover:bg-white/10 hover:border-white/50 transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    Ver no YouTube
                  </a>
                  <Link href="/lancamento" className="btn-press rounded-full border border-[#FF9F0A]/50 px-6 py-3 font-bold text-[#FF9F0A] hover:bg-[#FF9F0A]/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black">
                    Página do lançamento
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="aspect-video rounded-3xl apple-glass border border-white/[0.1] overflow-hidden flex items-center justify-center relative">
                {(release as any)?.youtubeClipUrl ? (
                  <iframe
                    src={(release as any).youtubeClipUrl.replace("watch?v=", "embed/").replace("shorts/", "embed/")}
                    className="w-full h-full"
                    title={(release as any).title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="text-center p-8">
                    <div className="text-6xl mb-4">🎵</div>
                    <p className="text-white/50">Adicione o link do teaser em <code className="text-[#FF9F0A]">content/release.json</code></p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {sections.map && <ShowRequestMap />}

      {sections.bookingCta && (
        <section className="bg-black py-20 border-t border-white/[0.1]" aria-labelledby="contratante-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <Reveal>
                <div>
                  <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase">Contratantes</p>
                  <h2 id="contratante-title" className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-white">Leve o DJ BOSS pro seu evento</h2>
                  <p className="mt-4 text-white/70 text-lg max-w-xl leading-relaxed">
                    Press kit completo, rider técnico e orçamento rápido. Festa, rodeio, feira agro, casa noturna ou corporativo — a energia de arena que o público lembra.
                  </p>
                  <ul className="mt-6 space-y-2 text-white/80" role="list">
                    <li className="flex gap-2"><span className="text-[#FF9F0A]">✓</span> Press kit e fotos em alta</li>
                    <li className="flex gap-2"><span className="text-[#FF9F0A]">✓</span> Rider técnico pronto</li>
                    <li className="flex gap-2"><span className="text-[#FF9F0A]">✓</span> Resposta rápida pelo WhatsApp</li>
                    <li className="flex gap-2"><span className="text-[#FF9F0A]">✓</span> Show formatado pro circuito agro</li>
                  </ul>
                  <div className="mt-8 flex flex-col sm:flex-row gap-4">
                    <Link href="/contratante" className="btn-press rounded-full bg-[#FF9F0A] px-8 py-4 font-semibold tracking-[-0.03em] text-black hover:bg-[#FFB347] text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black">
                      Solicitar orçamento →
                    </Link>
                    <a href={waLink} target="_blank" rel="noreferrer" className="btn-press rounded-full border-2 border-white/30 px-8 py-4 font-bold text-white hover:bg-white/10 hover:border-white/50 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black">
                      Chamar no WhatsApp
                    </a>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div className="rounded-3xl bg-gradient-to-br from-[#FF6A1A]/20 via-transparent to-red-500/10 border border-white/[0.1] p-8">
                  <div className="text-sm text-white/50 uppercase tracking-wider mb-4">Números reais</div>
                  <div className="grid grid-cols-2 gap-6">
                    <div><div className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.03em] text-white">{(settings as any).stats?.views || "170M+"}</div><div className="text-white/60 text-sm mt-1">views</div></div>
                    <div><div className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.03em] text-white">{(settings as any).stats?.monthlyListeners || "3,5M"}</div><div className="text-white/60 text-sm mt-1">ouvintes/mês no Spotify</div></div>
                    <div><div className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.03em] text-white">{(settings as any).stats?.showsPerMonth || "16"}</div><div className="text-white/60 text-sm mt-1">shows por mês</div></div>
                    <div><div className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.03em] text-white">{(settings as any).stats?.tour || "Agro"}</div><div className="text-white/60 text-sm mt-1">turnê nacional</div></div>
                  </div>
                  <p className="mt-6 text-white/60 text-sm border-t border-white/[0.1] pt-4">
                    "O show que vira memória no agro."
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {sections.galleryPreview && latestGallery && (
        <section className="bg-zinc-950 py-20 border-t border-white/[0.1]" aria-labelledby="galeria-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
                <div>
                  <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase">Bastidores &amp; Shows</p>
                  <h2 id="galeria-title" className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-white">Na estrada</h2>
                </div>
                <Link href="/fotos" className="text-[#FF9F0A] font-bold hover:text-[#FFB347] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded">Ver fotos →</Link>
              </div>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4" role="list">
              {((latestGallery as any).photos || []).slice(0, 4).map((src: string, i: number) => (
                <Reveal key={i} delay={i * 60}>
                  <article className="relative aspect-square rounded-3xl apple-glass border border-white/[0.1] overflow-hidden group">
                    <div className="w-full h-full bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center text-white/20 text-sm p-4 text-center">
                      <span>Foto {i + 1}<br /><span className="text-xs">(suba em /public/images/galleries)</span></span>
                    </div>
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                      <span className="text-[#FF9F0A] font-bold text-sm">Ver foto</span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {sections.fanclub && (
        <section className="bg-black py-20 border-t border-white/[0.1]" aria-labelledby="faclube-title">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <Reveal>
              <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase">Fã Clube</p>
              <h2 id="faclube-title" className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-white">{(settings as any).cta?.fanclubTitle || "Entre pro Fã Clube DJ BOSS"}</h2>
              <p className="mt-4 text-white/70 leading-relaxed">
                {(settings as any).cta?.fanclubDescription || "Cadastre-se para receber novidades."}
              </p>
              <FanClubInlineForm />
              <p className="mt-3 text-xs text-white/40">{(settings as any).fanclub?.consentText || "Ao cadastrar você concorda em receber novidades do DJ BOSS. Sem spam."}</p>
            </Reveal>
          </div>
        </section>
      )}

      {sections.about && <AboutSection />}
      {sections.faq && <FaqSection />}
      {sections.testimonials && <TestimonialsSection />}
    </>
  );
}

function FanClubInlineForm() {
  const fan = (settings as any).fanclub || {};
  return (
    <form action="/faclube" method="get" className="mt-8 flex flex-col sm:flex-row gap-3 justify-center" role="search">
      <label htmlFor="inline-name" className="sr-only">Seu nome</label>
      <input id="inline-name" name="name" type="text" placeholder={fan.inlinePlaceholderName || "Seu nome"} className="flex-1 max-w-xs rounded-full bg-white/10 border border-white/20 px-5 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#FF9F0A] focus-visible:ring-2 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black transition-colors" />
      <label htmlFor="inline-whatsapp" className="sr-only">WhatsApp</label>
      <input id="inline-whatsapp" name="whatsapp" type="tel" placeholder={fan.inlinePlaceholderWhatsapp || "WhatsApp"} className="flex-1 max-w-xs rounded-full bg-white/10 border border-white/20 px-5 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#FF9F0A] focus-visible:ring-2 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black transition-colors" />
      <button type="submit" className="btn-press rounded-full bg-[#FF9F0A] px-8 py-3 font-semibold tracking-[-0.03em] text-black hover:bg-[#FFB347] transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50">{fan.inlineButtonText || "Entrar pro fã clube"}</button>
    </form>
  );
}
