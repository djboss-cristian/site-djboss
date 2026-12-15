export const SITE = {
  name: "DJ BOSS",
  tagline: "Megafunk • Agronejo • Energia de Arena",
  description:
    "DJ BOSS — Megafunk e Agronejo. 170M+ views, 3,5M ouvintes mensais, 16 shows por mês. Contrate o show que vira memória no agro.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://djboss.com.br",
  author: "DJ BOSS",
  email: "booking@djboss.com.br",
  whatsapp: "5511999999999",
  instagram: "https://instagram.com/djboss",
  tiktok: "https://tiktok.com/@djboss",
  youtube: "https://youtube.com/@djboss",
  spotify: "https://open.spotify.com/artist/djboss",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/agenda", label: "Agenda" },
  { href: "/musica", label: "Música" },
  { href: "/lancamento", label: "Lançamento" },
  { href: "/videos", label: "Vídeos" },
  { href: "/fotos", label: "Fotos" },
  { href: "/faclube", label: "Fã Clube" },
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
