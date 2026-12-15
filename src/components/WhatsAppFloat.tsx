"use client";

import settings from "@/content/settings.json";

export default function WhatsAppFloat() {
  const phone = settings.site.whatsapp?.replace(/\D/g, "") || "5511999999999";
  const text = encodeURIComponent("Oi DJ BOSS! Vim pelo site e quero mais informações.");
  const href = `https://wa.me/${phone}?text=${text}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 border border-white/20 text-white shadow-lg shadow-[#FF9F0A]/30 transition-all duration-200 hover:scale-110 hover:bg-[#FFB347] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7 fill-current" aria-hidden="true">
        <path d="M16.02 5.32c-5.87 0-10.64 4.77-10.64 10.64 0 1.87.49 3.7 1.43 5.31L5.3 26.7l5.58-1.47a10.6 10.6 0 0 0 5.12 1.31h.01c5.86 0 10.63-4.77 10.63-10.64 0-2.84-1.1-5.52-3.12-7.53a10.56 10.56 0 0 0-7.5-3.05zm0 19.43h-.01a8.83 8.83 0 0 1-4.5-1.23l-.32-.19-3.31.87.88-3.23-.21-.33a8.82 8.82 0 0 1-1.35-4.68c0-4.87 3.97-8.84 8.85-8.84 2.36 0 4.58.92 6.25 2.6a8.78 8.78 0 0 1 2.59 6.25c0 4.87-3.97 8.84-8.84 8.84zm4.85-6.62c-.27-.13-1.58-.78-1.83-.87-.25-.09-.43-.13-.61.13-.18.27-.7.87-.86 1.05-.16.18-.31.2-.58.07-.27-.13-1.12-.41-2.14-1.32-.79-.7-1.33-1.58-1.48-1.84-.16-.27-.02-.41.12-.54.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.61-1.48-.84-2.02-.22-.53-.44-.46-.61-.47h-.52c-.18 0-.47.07-.72.34-.25.27-.95.93-.95 2.27 0 1.34.97 2.64 1.11 2.82.13.18 1.91 2.92 4.64 4.1.65.28 1.16.45 1.55.58.65.21 1.24.18 1.71.11.52-.08 1.58-.65 1.8-1.28.22-.63.22-1.16.16-1.28-.07-.11-.25-.18-.52-.31z" />
      </svg>
    </a>
  );
}