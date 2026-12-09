import Hero from "@/components/Hero";
import { STATS } from "@/lib/constants";

const upcomingShows = [
  { date: "2026-04-17", city: "Ribeirão Preto", state: "SP", venue: "Rodeio Show" },
  { date: "2026-04-18", city: "Barretos", state: "SP", venue: "Arena Barretos" },
  { date: "2026-04-24", city: "Goiânia", state: "GO", venue: "Agro Show" },
  { date: "2026-04-25", city: "Uberlândia", state: "MG", venue: "Mega Festa" },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Próximos shows */}
      <section className="bg-black py-20 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <h2 className="text-3xl sm:text-4xl font-black text-white">Próximos shows</h2>
            <a href="/agenda" className="text-yellow-400 font-bold hover:text-yellow-300">Ver agenda →</a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {upcomingShows.map((s) => (
              <div key={s.date + s.city} className="rounded-2xl bg-white/5 border border-white/10 p-5 hover:bg-white/10 transition">
                <div className="text-yellow-400 font-black text-lg">{new Date(s.date).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })}</div>
                <div className="mt-2 text-xl font-bold text-white">{s.city} / {s.state}</div>
                <div className="text-sm text-white/60">{s.venue}</div>
                <a href="/contratante" className="mt-4 inline-block text-sm text-yellow-400 font-bold hover:text-yellow-300">Quero na minha cidade →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Música destaque */}
      <section id="musica" className="bg-zinc-950 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-black text-white">Último lançamento</h2>
            <p className="mt-4 text-white/70">
              Megafunk que coloca o agro pra dançar. Ouça nas plataformas e salve no seu perfil.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#" className="rounded-full bg-yellow-400 px-6 py-3 font-bold text-black hover:bg-yellow-300">Spotify</a>
              <a href="#" className="rounded-full border border-white/30 px-6 py-3 font-bold text-white hover:bg-white/10">YouTube</a>
            </div>
          </div>
          <div className="aspect-video rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40">
            [ Player / embed YouTube ]
          </div>
        </div>
      </section>

      {/* Press / Contratante */}
      <section className="bg-black py-20 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white">Quer o DJ Gos no seu evento?</h2>
          <p className="mt-4 text-white/70 max-w-2xl mx-auto">
            Press kit completo, rider técnico e orçamento em até 24h. Festa, rodeio, feira agro, casa noturna ou corporativo.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contratante" className="rounded-full bg-yellow-400 px-8 py-4 font-black text-black hover:bg-yellow-300">Solicitar orçamento →</a>
            <a href="/contratante/presskit" className="rounded-full border-2 border-white/30 px-8 py-4 font-bold text-white hover:bg-white/10">Baixar press kit</a>
          </div>
        </div>
      </section>

      {/* Fan club */}
      <section className="bg-zinc-950 py-20">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white">Entre pro Fã Clube DJ Gos</h2>
          <p className="mt-4 text-white/70">
            Wallpapers exclusivos, aviso de show na sua cidade, sorteios e pré-saves. Sem spam.
          </p>
          <form className="mt-8 flex flex-col sm:flex-row gap-3">
            <input type="text" placeholder="Seu nome" className="flex-1 rounded-full bg-white/10 border border-white/20 px-5 py-3 text-white placeholder-white/40 focus:outline-none focus:border-yellow-400" />
            <input type="tel" placeholder="WhatsApp" className="flex-1 rounded-full bg-white/10 border border-white/20 px-5 py-3 text-white placeholder-white/40 focus:outline-none focus:border-yellow-400" />
            <button className="rounded-full bg-yellow-400 px-8 py-3 font-black text-black hover:bg-yellow-300">Cadastrar</button>
          </form>
          <p className="mt-3 text-xs text-white/40">Ao cadastrar você concorda com a Política de Privacidade (LGPD).</p>
        </div>
      </section>
    </>
  );
}
