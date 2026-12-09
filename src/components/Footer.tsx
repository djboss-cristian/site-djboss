import Link from "next/link";
import { SITE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-black">DJ <span className="text-yellow-400">GOS</span></h3>
            <p className="mt-3 text-sm text-white/60">
              Megafunk • Agronejo • Energia de arena. Turnê nacional.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-white/80">Navegação</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/60">
              <li><Link href="/agenda" className="hover:text-white">Agenda</Link></li>
              <li><Link href="/musica" className="hover:text-white">Música</Link></li>
              <li><Link href="/videos" className="hover:text-white">Vídeos</Link></li>
              <li><Link href="/fotos" className="hover:text-white">Fotos</Link></li>
              <li><Link href="/sobre" className="hover:text-white">Sobre</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-white/80">Fã & Business</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/60">
              <li><Link href="/fan-club" className="hover:text-white">Fã Clube</Link></li>
              <li><Link href="/wallpapers" className="hover:text-white">Wallpapers</Link></li>
              <li><Link href="/sorteios" className="hover:text-white">Sorteios</Link></li>
              <li><Link href="/loja" className="hover:text-white">Loja</Link></li>
              <li><Link href="/contratante" className="hover:text-white">Contratar show</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-white/80">Contato</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/60">
              <li><a href={`https://wa.me/${SITE.whatsapp}`} className="hover:text-white">WhatsApp Booking</a></li>
              <li><a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a></li>
              <li><a href={SITE.instagram} target="_blank" rel="noopener" className="hover:text-white">Instagram</a></li>
              <li><a href={SITE.tiktok} target="_blank" rel="noopener" className="hover:text-white">TikTok</a></li>
              <li><a href={SITE.youtube} target="_blank" rel="noopener" className="hover:text-white">YouTube</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} DJ Gos. Todos os direitos reservados.</p>
          <p>Privacy • Terms • LGPD</p>
        </div>
      </div>
    </footer>
  );
}
