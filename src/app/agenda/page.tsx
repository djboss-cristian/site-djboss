import ShowRequestMap from "@/components/ShowRequestMap";
import Reveal from "@/components/Reveal";
import showsData from "@/content/shows.json";
import citiesPlayedData from "@/content/cities-played.json";

export const metadata = { title: "Agenda" };

export default function AgendaPage() {
  const shows = showsData as any[];
  const citiesPlayed = citiesPlayedData as any[];

  return (
    <>
      <section className="bg-black py-20" aria-labelledby="agenda-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase">Turnê</p>
            <h1 id="agenda-title" className="mt-2 text-[clamp(1.875rem,3.5vw,3rem)] font-semibold tracking-[-0.03em] text-white">Agenda de Shows</h1>
            <p className="mt-3 text-white/60 max-w-2xl">Acompanhe as próximas datas e peça o DJ BOSS na sua cidade.</p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {shows.map((show: any, i: number) => (
              <Reveal key={show.id} delay={i * 70}>
                <article className="h-full rounded-3xl apple-glass border border-white/[0.1] p-6 card-lift hover:bg-white/10 hover:border-[#FF9F0A]/20">
                  <div className="text-[#FF9F0A] font-semibold tracking-[-0.03em] text-xl">
                    {new Date(show.date + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}
                  </div>
                  <h3 className="mt-2 text-2xl font-bold text-white">{show.city} / {show.state}</h3>
                  <p className="text-white/60 mt-1">{show.venue}</p>
                  <div className="mt-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                      show.status === "confirmado" ? "bg-white/10 border border-white/20/20 text-white" :
                      show.status === "em-breve" ? "bg-[#FF9F0A]/15 text-[#FF9F0A]" :
                      "bg-red-500/20 text-red-400"
                    }`}>
                      {(show.status || "").toUpperCase()}
                    </span>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {show.ticketUrl && show.ticketUrl !== "#" && (
                      <a
                        href={show.ticketUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-press rounded-full bg-[#FF9F0A] px-4 py-2 text-sm font-bold text-black hover:bg-[#FFB347] transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50"
                      >
                        Ingressos
                      </a>
                    )}
                    <a
                      href="#pedir-show"
                      className="btn-press rounded-full border border-white/30 px-4 py-2 text-sm font-bold text-white hover:bg-white/10 hover:border-white/50 transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
                    >
                      Quero na minha cidade
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Onde já tocou */}
      <section className="bg-zinc-950 py-20 border-t border-white/[0.1]" aria-labelledby="historico-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase">Histórico</p>
            <h2 id="historico-title" className="mt-2 text-[clamp(1.875rem,3.5vw,2.5rem)] font-semibold tracking-[-0.03em] text-white">Onde o DJ BOSS já tocou</h2>
            <p className="mt-3 text-white/60 max-w-2xl">Marcas na estrada — e a próxima pode ser a sua cidade.</p>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4" role="list">
            {citiesPlayed.map((c: any, i: number) => (
              <Reveal key={i} delay={i * 50}>
                <article className="relative rounded-3xl apple-glass border border-white/[0.1] p-4 card-lift hover:border-[#FF9F0A]/30 group overflow-hidden">
                  <div className="text-white font-bold">{c.city}</div>
                  <div className="text-white/50 text-sm">{c.state}</div>
                  <div className="mt-2 text-[#FF9F0A] font-semibold tracking-[-0.03em] text-lg">{c.count}x</div>
                  <div className="text-[11px] text-white/40 uppercase tracking-wider">shows</div>
                  <div className="absolute inset-0 bg-[#FF9F0A]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-3xl" aria-hidden="true" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ShowRequestMap />
    </>
  );
}
