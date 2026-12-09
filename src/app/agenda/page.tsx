import { client } from "@/lib/sanity";
import { showsQuery } from "@/lib/queries";

export default async function AgendaPage() {
  const shows = await client.fetch(showsQuery);

  return (
    <section className="bg-black py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl font-black text-white mb-12">Agenda de Shows</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shows.map((show: any) => (
            <div key={show._id} className="rounded-2xl bg-white/5 border border-white/10 p-6 hover:bg-white/10 transition">
              <div className="text-yellow-400 font-black text-xl">
                {new Date(show.date).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}
              </div>
              <h3 className="mt-2 text-2xl font-bold text-white">{show.city} / {show.state}</h3>
              <p className="text-white/60 mt-1">{show.venue}</p>
              <div className="mt-4">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                  show.status === "confirmado" ? "bg-green-500/20 text-green-400" :
                  show.status === "em-breve" ? "bg-yellow-500/20 text-yellow-400" :
                  "bg-red-500/20 text-red-400"
                }`}>
                  {show.status?.toUpperCase()}
                </span>
              </div>
              <div className="mt-6 flex gap-3">
                {show.ticketUrl && (
                  <a href={show.ticketUrl} target="_blank" className="rounded-full bg-yellow-400 px-4 py-2 text-sm font-bold text-black hover:bg-yellow-300">
                    Ingressos
                  </a>
                )}
                <a href="/contratante" className="rounded-full border border-white/30 px-4 py-2 text-sm font-bold text-white hover:bg-white/10">
                  Contratar este show
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
