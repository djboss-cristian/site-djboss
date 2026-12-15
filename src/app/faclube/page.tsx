import { Suspense } from "react";
import FanClubForm from "@/components/FanClubForm";
import settings from "@/content/settings.json";

export const metadata = { title: "Fã Clube" };

export default function FaClubePage() {
  return (
    <section className="bg-black min-h-screen py-20" aria-labelledby="faclube-title">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase">Comunidade</p>
            <h1 id="faclube-title" className="mt-3 text-[clamp(1.875rem,3.5vw,3rem)] font-semibold tracking-[-0.03em] text-white">{settings.cta.fanclubTitle}</h1>
            <p className="mt-4 text-white/70 text-lg leading-relaxed">{settings.cta.fanclubDescription}</p>

            <div className="mt-8 space-y-4" role="list">
              {[
                { icon: "📍", title: "Aviso de show na sua cidade", desc: "Fique sabendo antes quando o DJ BOSS chegar perto de você." },
                { icon: "🎵", title: "Pré-save e lançamentos", desc: "Receba o link do próximo drop e seja o primeiro a ouvir." },
                { icon: "🎁", title: "Wallpapers e sorteios", desc: "Materiais exclusivos e chances de ganhar ingressos/camarote." },
                { icon: "🔥", title: "Bastidores", desc: "Conteúdo que não vai pro feed." },
              ].map((item, i) => (
                <article
                  key={i}
                  className="flex gap-4 rounded-3xl apple-glass border border-white/[0.1] p-4 card-lift hover:bg-white/10 hover:border-[#FF9F0A]/20"
                  role="listitem"
                >
                  <div className="text-2xl" aria-hidden="true">{item.icon}</div>
                  <div>
                    <div className="font-bold text-white">{item.title}</div>
                    <div className="text-sm text-white/60">{item.desc}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <Suspense fallback={<div className="text-white/60">Carregando…</div>}>
              <FanClubForm />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}