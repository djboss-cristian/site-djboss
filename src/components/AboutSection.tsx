import siteConfig from "@/content/site-config.json";

export default function AboutSection() {
  const about = (siteConfig as any).about;
  if (!about) return null;

  return (
    <section className="bg-zinc-950 py-20 border-t border-white/[0.1]" aria-labelledby="about-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="rounded-3xl apple-glass border border-white/[0.1] aspect-[4/5] overflow-hidden flex items-center justify-center">
          <div className="text-center p-8 text-white/30">
            <div className="text-5xl mb-3">📸</div>
            <p className="text-sm">Foto do artista<br /><span className="text-[#FF9F0A]/70">{about.image}</span></p>
          </div>
        </div>
        <div>
          <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase">Sobre</p>
          <h2 id="about-title" className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-white">{about.title}</h2>
          <p className="mt-2 text-xl text-white/60">{about.subtitle}</p>
          <p className="mt-6 text-white/70 leading-relaxed">{about.bio}</p>
          <ul className="mt-8 space-y-3" role="list">
            {(about.highlights || []).map((h: string, i: number) => (
              <li key={i} className="flex gap-3 text-white/80">
                <span className="text-[#FF9F0A]" aria-hidden="true">★</span>{h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}