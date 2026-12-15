import Link from "next/link";
import Reveal from "@/components/Reveal";
import SpotifyEmbed from "@/components/SpotifyEmbed";
import tracksData from "@/content/tracks.json";
import releaseData from "@/content/release.json";
import settings from "@/content/settings.json";

export const metadata = { title: "Música" };

export default function MusicaPage() {
  const tracks = tracksData as any[];
  const release = releaseData as any;
  const music = (settings as any).music || {};

  return (
    <section className="bg-black min-h-screen py-20" aria-labelledby="musica-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase">Som</p>
          <h1 id="musica-title" className="mt-2 text-[clamp(1.875rem,3.5vw,3rem)] font-semibold tracking-[-0.03em] text-white">Música</h1>
          <p className="mt-3 text-white/60 max-w-2xl">Megafunk e Agronejo — o som que faz o agro dançar.</p>
        </Reveal>

        {/* Playlist oficial (tocável) */}
        {(music.playlistEmbedUrl || settings.social.spotify) && (
          <Reveal delay={100}>
            <div className="mt-10">
              <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white">{music.playlistTitle || "Playlist oficial"}</h2>
              <p className="mt-2 text-white/60">{music.playlistDescription || "Ouça direto no site."}</p>
              <div className="mt-4 max-w-3xl">
                <SpotifyEmbed url={music.playlistEmbedUrl || ""} />
              </div>
            </div>
          </Reveal>
        )}

        {/* Destaque / lançamento — player tocável */}
        <article className="mt-10 rounded-3xl bg-gradient-to-r from-[#FF6A1A]/10 via-white/5 to-red-500/10 border border-white/[0.1] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center card-lift">
          <div className="aspect-square md:aspect-video rounded-3xl border border-white/[0.1] bg-black overflow-hidden">
            <SpotifyEmbed url={release.embedUrl} />
          </div>
          <div className="md:col-span-2">
            <p className="text-[#FF9F0A] font-bold text-sm uppercase tracking-wider">
              {release.status === "upcoming" ? "Próximo lançamento" : "Lançamento em destaque"}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-white">{release.title}</h2>
            <p className="mt-3 text-white/70 leading-relaxed">{release.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={release.presaveUrl || release.spotifyUrl} target="_blank" rel="noreferrer" className="btn-press rounded-full bg-white/10 border border-white/20 px-6 py-3 font-bold text-black hover:bg-[#FFB347] transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black">
                {release.status === "upcoming" ? "Pré-save no Spotify" : "Ouvir no Spotify"}
              </a>
              <Link href="/lancamento" className="btn-press rounded-full border border-white/30 px-6 py-3 font-bold text-white hover:bg-white/10 hover:border-white/50 transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black">
                Ver página do lançamento
              </Link>
            </div>
          </div>
        </article>

        <Reveal>
          <h2 className="mt-14 mb-6 text-2xl font-semibold tracking-[-0.03em] text-white">Todas as faixas</h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" role="list">
          {tracks.map((track: any, i: number) => (
            <Reveal key={track.id} delay={i * 40}>
              <article className="apple-glass border border-white/[0.1] rounded-3xl p-4 card-lift hover:bg-white/10 hover:border-[#FF9F0A]/20 group" role="listitem">
                <div className="aspect-square rounded-2xl mb-4 overflow-hidden">
                  {track.embedUrl ? (
                    <SpotifyEmbed url={track.embedUrl} />
                  ) : (
                    <div className="w-full h-full bg-zinc-800 rounded-2xl flex items-center justify-center relative group">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#FF6A1A]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" aria-hidden="true" />
                      <div className="text-center p-4">
                        <div className="text-4xl mb-2" aria-hidden="true">🎧</div>
                        <p className="text-white/40 text-xs">Capa em<br /><span className="text-[#FF9F0A]/70">{track.coverUrl}</span></p>
                      </div>
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-bold text-white">{track.title}</h3>
                <p className="text-sm text-white/50 mb-4">
                  {new Date(track.releaseDate + "T12:00:00").toLocaleDateString("pt-BR", { month: "short", year: "numeric" })}
                </p>
                <div className="flex gap-3">
                  {track.spotifyUrl && (
                    <a href={track.spotifyUrl} target="_blank" rel="noreferrer" className="text-xs font-bold text-white hover:text-[#FFB347] uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded px-1 -mx-1">
                      Spotify
                    </a>
                  )}
                  {track.youtubeUrl && (
                    <a href={track.youtubeUrl} target="_blank" rel="noreferrer" className="text-xs font-bold text-red-400 hover:text-red-300 uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded px-1 -mx-1">
                      YouTube
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
