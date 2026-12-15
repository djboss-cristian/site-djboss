import BookingForm from "@/components/BookingForm";
import presskit from "@/content/presskit.json";
import settings from "@/content/settings.json";

export const metadata = { title: "Contratar" };

export default function ContratantePage() {
  const pk = presskit as any;
  const wa = settings.site.whatsapp?.replace(/\D/g, "") || "5511999999999";
  const waLink = `https://wa.me/${wa}?text=${encodeURIComponent("Oi! Quero contratar o DJ BOSS para um evento. Pode me passar valores e disponibilidade?")}`;

  return (
    <section className="bg-black min-h-screen py-20" aria-labelledby="contratar-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase">Contratantes</p>
          <h1 id="contratar-title" className="mt-3 text-[clamp(1.875rem,3.5vw,3rem)] font-semibold tracking-[-0.03em] text-white">Leve o DJ BOSS pro seu evento</h1>
          <p className="mt-4 text-white/70 text-lg leading-relaxed">
            Megafunk e Agronejo com energia de arena. Show formatado para festas, rodeios, feiras agro, casas noturnas e eventos corporativos.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <BookingForm />
          </div>

          <div className="lg:col-span-2 space-y-6">
            <aside className="rounded-3xl apple-glass border border-white/[0.1] p-6" aria-labelledby="presskit-title">
              <h2 id="presskit-title" className="text-xl font-semibold tracking-[-0.03em] text-white">Press kit</h2>
              <p className="mt-2 text-white/60 text-sm">Fotos em alta, logo, release e rider técnico.</p>
              <div className="mt-5 space-y-3">
                <a
                  href={pk.fileUrl || "/presskit/presskit-djboss.pdf"}
                  download
                  className="flex items-center justify-between rounded-2xl bg-[#FF9F0A] px-5 py-3 font-bold text-black hover:bg-[#FFB347] transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  <span>Baixar press kit (PDF)</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <a
                  href={pk.riderUrl || "/presskit/rider-tecnico-djboss.pdf"}
                  download
                  className="flex items-center justify-between rounded-2xl border border-white/20 px-5 py-3 font-bold text-white hover:bg-white/10 hover:border-white/30 transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  <span>Rider técnico</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
              <p className="mt-4 text-xs text-white/40">
                Para atualizar: coloque os arquivos em <code className="text-[#FF9F0A]">public/presskit/</code>.
              </p>
            </aside>

            <aside className="rounded-3xl apple-glass border border-white/[0.1] p-6" aria-labelledby="contato-title">
              <h2 id="contato-title" className="text-xl font-semibold tracking-[-0.03em] text-white">Contato direto</h2>
              <p className="mt-2 text-white/60 text-sm">Prefere falar agora? Chama no WhatsApp.</p>
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-white/10 border border-white/20 px-6 py-3 font-bold text-black hover:bg-[#FFB347] transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Chamar no WhatsApp
              </a>
              <div className="mt-5 space-y-2 text-sm text-white/70">
                <p><span className="text-white/40">E-mail:</span> <a href={`mailto:${settings.site.email}`} className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded">{settings.site.email}</a></p>
                <p><span className="text-white/40">WhatsApp:</span> +{settings.site.whatsapp}</p>
              </div>
            </aside>

            <aside className="rounded-3xl apple-glass border border-white/[0.1] p-6" aria-labelledby="porque-title">
              <h2 id="porque-title" className="text-xl font-semibold tracking-[-0.03em] text-white">Por que o DJ BOSS?</h2>
              <ul className="mt-4 space-y-3 text-white/80 text-sm" role="list">
                {(pk.achievements || []).map((a: string, i: number) => (
                  <li key={i} className="flex gap-2"><span className="text-[#FF9F0A]" aria-hidden="true">★</span>{a}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}