import siteConfig from "@/content/site-config.json";

export default function TestimonialsSection() {
  const t = (siteConfig as any).testimonials;
  if (!t?.items?.length) return null;

  return (
    <section className="bg-zinc-950 py-20 border-t border-white/[0.1]" aria-labelledby="testimonials-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase text-center">Prova social</p>
        <h2 id="testimonials-title" className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-white text-center">{t.title}</h2>
        <p className="mt-3 text-white/60 text-center">{t.subtitle}</p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.items.map((item: any, i: number) => (
            <blockquote key={i} className="rounded-3xl apple-glass border border-white/[0.1] p-6">
              <div className="text-[#FF9F0A] text-2xl mb-3" aria-hidden="true">“</div>
              <p className="text-white/80 leading-relaxed">{item.quote}</p>
              <footer className="mt-5 pt-4 border-t border-white/[0.1]">
                <div className="font-bold text-white text-sm">{item.name}</div>
                <div className="text-white/50 text-xs mt-1">{item.city}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}