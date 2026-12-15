import Link from "next/link";
import SpotifyEmbed from "@/components/SpotifyEmbed";
import release from "@/content/release.json";
import settings from "@/content/settings.json";

export const metadata = { title: "Lançamento" };

const r = release as any;
const presave = r.presaveUrl || r.spotifyUrl || settings.social.spotify;
const wa = settings.site.whatsapp?.replace(/\D/g, "") || "5511999999999";
const waText = encodeURIComponent(`Me avisa quando lançar "${r.title}" do DJ BOSS!`);
const releaseDate = r.releaseDate ? new Date(r.releaseDate + "T12:00:00") : null;
const statusLabel = r.status === "upcoming" ? "EM BREVE" : "JÁ DISPONÍVEL";
const statusColor = r.status === "upcoming" ? "text-black bg-[#FF9F0A]" : "text-white bg-white/10 border border-white/20";

export default function LancamentoPage() {
  return (
    <section className="bg-black min-h-screen py-20" aria-labelledby="lancamento-title">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-[#FF6A1A]/20 via-zinc-900 to-red-500/20 border border-white/[0.1] overflow-hidden flex items-center justify-center">
              {r.coverUrl && !r.coverUrl.startsWith("/images/covers/") ? (
                <img src={r.coverUrl} alt={r.title} className="w-full h-full object-cover" loading="lazy" />
              ) : (
                <div className="text-center p-10">
                  <p className="text-[#FF9F0A] font-bold tracking-[0.3em] text-sm uppercase mb-4">DJ BOSS</p>
                  <h1 className="text-[clamp(2rem,6vw,3.5rem)] font-semibold tracking-[-0.03em] text-white leading-none">{r.title}</h1>
                  <p className="mt-4 text-white/60">{r.subtitle}</p>
                  <p className="mt-8 text-xs text-white/30">Suba a capa em <span className="text-[#FF9F0A]">public{r.coverUrl}</span></p>
                </div>
              )}
            </div>
            <div className={`absolute -bottom-4 -right-4 px-5 py-2 rounded-full text-sm font-bold shadow-lg rotate-3 ${statusColor}`}>
              {statusLabel}
            </div>
          </div>

          <div>
            <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase">Lançamento</p>
            <h1 id="lancamento-title" className="mt-3 text-[clamp(1.875rem,3.5vw,2.75rem)] font-semibold tracking-[-0.03em] text-white leading-tight">{r.title}</h1>
            <p className="mt-2 text-xl text-white/70">{r.subtitle}</p>
            <p className="mt-6 text-white/70 leading-relaxed">{r.description}</p>

            {releaseDate && (
              <div className="mt-6 inline-flex items-center gap-3 rounded-3xl apple-glass border border-white/[0.1] px-5 py-4">
                <div className="text-3xl" aria-hidden="true">📅</div>
                <div>
                  <div className="text-xs text-white/50 uppercase tracking-wider">Data de lançamento</div>
                  <div className="text-white font-bold text-lg">
                    {releaseDate.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}
                  </div>
                </div>
              </div>
            )}

            {/* Player tocável do Spotify */}
            {r.embedUrl && (
              <div className="mt-8 rounded-3xl overflow-hidden border border-white/[0.1] bg-black">
                <SpotifyEmbed url={r.embedUrl} />
              </div>
            )}

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href={presave}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-white/10 border border-white/20 px-8 py-4 font-semibold tracking-[-0.03em] text-black hover:bg-[#FFB347] transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                {r.status === "upcoming" ? "Fazer pré-save no Spotify" : "Ouvir no Spotify"}
              </a>
              <a
                href={`https://wa.me/${wa}?text=${waText}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border-2 border-white/30 px-8 py-4 font-bold text-white hover:bg-white/10 hover:border-white/50 transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Me avisa no WhatsApp
              </a>
            </div>

            <p className="mt-6 text-sm text-white/40">
              O pré-save salva a música automaticamente na sua biblioteca no dia do lançamento. Você não perde o drop.
            </p>

            <div className="mt-8 pt-6 border-t border-white/[0.1] flex flex-wrap gap-4 text-sm" role="list">
              <a href={settings.social.instagram} target="_blank" rel="noreferrer" className="text-white/60 hover:text-[#FF9F0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] rounded" aria-label="Instagram do DJ BOSS" role="listitem">Instagram</a>
              <a href={settings.social.tiktok} target="_blank" rel="noreferrer" className="text-white/60 hover:text-[#FF9F0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] rounded" aria-label="TikTok do DJ BOSS" role="listitem">TikTok</a>
              <a href={settings.social.youtube} target="_blank" rel="noreferrer" className="text-white/60 hover:text-[#FF9F0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] rounded" aria-label="YouTube do DJ BOSS" role="listitem">YouTube</a>
              <a href={settings.social.spotify} target="_blank" rel="noreferrer" className="text-white/60 hover:text-[#FF9F0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] rounded" aria-label="Spotify do DJ BOSS" role="listitem">Spotify</a>
            </div>
          </div>
        </div>

        {r.youtubeClipUrl && (
          <section className="mt-16" aria-labelledby="teaser-title">
            <h2 id="teaser-title" className="text-2xl font-semibold tracking-[-0.03em] text-white mb-6">Teaser</h2>
            <div className="aspect-video max-w-4xl rounded-3xl overflow-hidden border border-white/[0.1] apple-glass">
              <iframe
                src={r.youtubeClipUrl.replace("watch?v=", "embed/").replace("shorts/", "embed/")}
                className="w-full h-full"
                title={`Teaser ${r.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </section>
        )}

        <div className="mt-16 rounded-3xl apple-glass border border-white/[0.1] p-8 text-center">
          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white">Quer o DJ BOSS no seu evento?</h2>
          <p className="mt-2 text-white/60">Contratantes: press kit e orçamento em um clique.</p>
          <Link href="/contratante" className="inline-block mt-5 rounded-full bg-[#FF9F0A] px-8 py-3 font-semibold tracking-[-0.03em] text-black hover:bg-[#FFB347] transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black">
            Contratar show
          </Link>
        </div>
      </div>
    </section>
  );
}