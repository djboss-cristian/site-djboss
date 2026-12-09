export const SITE = {
  name: "DJ Gos",
  tagline: "Megafunk • Agronejo • Energia de Arena",
  description:
    "DJ Gos — Megafunk e Agronejo. 170M+ views, 3,5M ouvintes mensais, 16 shows por mês. Contrate o show que vira memória no agro.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://djgos.com",
  author: "DJ Gos",
  email: "booking@djgos.com",
  whatsapp: "5511999999999",
  instagram: "https://instagram.com/djgos",
  tiktok: "https://tiktok.com/@djgos",
  youtube: "https://youtube.com/@djgos",
  spotify: "https://open.spotify.com/artist/djgos",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/agenda", label: "Agenda" },
  { href: "/musica", label: "Música" },
  { href: "/videos", label: "Vídeos" },
  { href: "/fotos", label: "Fotos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contratante", label: "Contratar" },
];

export const STATS = [
  { label: "Views", value: "170M+" },
  { label: "Ouvintes mensais (Spotify)", value: "3,5M" },
  { label: "Shows por mês", value: "16" },
  { label: "Turnê nacional", value: "Agro" },
];

export const COLORS = {
  primary: "#0B0D17", // quase preto / night
  secondary: "#D4AF37", // ouro
  accent: "#EF4444", // vermelho energia
  dark: "#020205",
  light: "#FFFFFF",
} as const;
