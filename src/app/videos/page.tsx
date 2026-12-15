import Reveal from "@/components/Reveal";
import videosData from "@/content/videos.json";
import settings from "@/content/settings.json";

export const metadata = { title: "Vídeos" };

function toEmbed(url: string) {
  if (!url) return "";
  if (url.includes("watch?v=")) return url.replace("watch?v=", "embed/");
  if (url.includes("youtu.be/")) return url.replace("youtu.be/", "www.youtube.com/embed/");
  if (url.includes("/shorts/")) return url.replace("/shorts/", "/embed/");
  return url;
}

export default function VideosPage() {
  const videos = videosData as any[];
  const categories = ["todos", ...Array.from(new Set(videos.map((v) => v.category).filter(Boolean)))];

  return (
    <section className="bg-black min-h-screen py-20" aria-labelledby="videos-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase">Assista</p>
          <h1 id="videos-title" className="mt-2 text-[clamp(1.875rem,3.5vw,3rem)] font-semibold tracking-[-0.03em] text-white">Vídeos</h1>
          <p className="mt-3 text-white/60 max-w-2xl">Clipes, aftermovies e bastidores. Atualize em <code className="text-[#FF9F0A]">src/content/videos.json</code>.</p>
        </Reveal>

        <div className="mt-6 flex flex-wrap gap-2" role="list" aria-label="Categorias">
          {categories.map((c) => (
            <span key={c} className="rounded-full apple-glass border border-white/[0.1] px-4 py-2 text-sm text-white/70 uppercase tracking-wider hover:border-[#FF9F0A]/30 hover:text-white transition-colors duration-200" role="listitem">
              {c}
            </span>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
          {videos.map((video: any, i: number) => (
            <Reveal key={video.id} delay={i * 60}>
              <article className="apple-glass border border-white/[0.1] rounded-3xl overflow-hidden card-lift hover:bg-white/10 hover:border-[#FF9F0A]/20" role="listitem">
                <div className="aspect-video bg-zinc-800">
                  {video.youtubeUrl ? (
                    <iframe
                      src={toEmbed(video.youtubeUrl)}
                      className="w-full h-full"
                      title={video.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/30">Sem vídeo</div>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-bold text-white">{video.title}</h2>
                    {video.category && <span className="text-[10px] uppercase tracking-wider text-[#FF9F0A] bg-[#FF9F0A]/10 px-2 py-1 rounded-full">{video.category}</span>}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 rounded-3xl apple-glass border border-white/[0.1] p-8 text-center">
          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white">Mais no YouTube</h2>
          <p className="mt-2 text-white/60">Inscreva-se para não perder os próximos lançamentos.</p>
          <a
            href={settings.social.youtube}
            target="_blank"
            rel="noreferrer"
            className="btn-press inline-block mt-5 rounded-full bg-red-600 px-8 py-3 font-bold text-white hover:bg-red-500 transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Abrir canal no YouTube
          </a>
        </div>
      </div>
    </section>
  );
}
