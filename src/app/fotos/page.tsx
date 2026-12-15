import Reveal from "@/components/Reveal";
import galleriesData from "@/content/galleries.json";

export const metadata = { title: "Fotos" };

export default function FotosPage() {
  const galleries = galleriesData as any[];

  return (
    <section className="bg-black min-h-screen py-20" aria-labelledby="fotos-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase">Na estrada</p>
          <h1 id="fotos-title" className="mt-2 text-[clamp(1.875rem,3.5vw,3rem)] font-semibold tracking-[-0.03em] text-white">Fotos</h1>
          <p className="mt-3 text-white/60 max-w-2xl">Bastidores, shows e a energia da pista. Para subir fotos: coloque os arquivos em <code className="text-[#FF9F0A]">public/images/galleries/</code> e referencie em <code className="text-[#FF9F0A]">src/content/galleries.json</code>.</p>
        </Reveal>

        <div className="mt-12 space-y-14">
          {galleries.map((gallery: any, gIdx: number) => (
            <Reveal key={gallery.id} delay={gIdx * 100}>
              <article aria-labelledby={`gallery-${gallery.id}-title`}>
                <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
                  <div>
                    <h2 id={`gallery-${gallery.id}-title`} className="text-2xl font-semibold tracking-[-0.03em] text-white">{gallery.title}</h2>
                    <p className="text-white/50 text-sm mt-1">
                      {gallery.city}{gallery.state ? ` / ${gallery.state}` : ""} • {new Date(gallery.date + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}
                    </p>
                  </div>
                  <span className="text-xs text-white/40 uppercase tracking-wider">{(gallery.photos || []).length} fotos</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" role="list">
                  {(gallery.photos || []).map((url: string, i: number) => (
                    <Reveal key={i} delay={i * 30}>
                      <figure className="aspect-square bg-zinc-900 rounded-3xl overflow-hidden border border-white/[0.1] group relative card-lift">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#FF6A1A]/0 to-[#FF6A1A]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" aria-hidden="true" />
                        <div className="w-full h-full flex items-center justify-center text-white/20 text-sm p-4 text-center">
                          <span>Foto {i + 1}<br /><span className="text-[11px] text-white/30 break-all">{url.split("/").pop()}</span></span>
                        </div>
                        <figcaption className="sr-only">{gallery.title} — foto {i + 1}</figcaption>
                      </figure>
                    </Reveal>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
