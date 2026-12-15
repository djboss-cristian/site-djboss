"use client";

import { useEffect, useMemo, useState } from "react";
import Counter from "@/components/Counter";
import citiesPlayed from "@/content/cities-played.json";
import settings from "@/content/settings.json";

type CityPoint = {
  city: string;
  state: string;
  count?: number;
  lastShow?: string;
  lat: number;
  lng: number;
  requested?: number;
};

type RequestItem = { city: string; uf: string; name?: string };

// World map bounds (Mercator-ish simple projection)
const WORLD = { minLat: -60, maxLat: 75, minLng: -180, maxLng: 180 };

function project(lat: number, lng: number, width: number, height: number) {
  const x = ((lng - WORLD.minLng) / (WORLD.maxLng - WORLD.minLng)) * width;
  const y = ((WORLD.maxLat - lat) / (WORLD.maxLat - WORLD.minLat)) * height;
  return { x, y };
}

export default function ShowRequestMap() {
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const [form, setForm] = useState({ name: "", whatsapp: "", city: "", uf: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mapSize, setMapSize] = useState({ width: 900, height: 500 });
  const [showPins, setShowPins] = useState(false);

  useEffect(() => {
    function handleResize() {
      const container = document.getElementById("map-container");
      if (container) {
        const w = Math.min(container.clientWidth, 900);
        const h = Math.round(w * (500 / 900));
        setMapSize({ width: w, height: h });
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    const t = window.setTimeout(() => setShowPins(true), 600);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    fetch("/api/show-request")
      .then((r) => (r.ok ? r.json() : { items: [] }))
      .then((data) => setRequests(Array.isArray(data.items) ? data.items : []))
      .catch(() => setRequests([]));
  }, []);

  const ranking = useMemo(() => {
    const map = new Map<string, { city: string; uf: string; count: number }>();
    for (const r of requests) {
      const key = `${r.city.trim().toLowerCase()}|${(r.uf || "").trim().toLowerCase()}`;
      if (!r.city.trim()) continue;
      const prev = map.get(key);
      if (prev) prev.count += 1;
      else map.set(key, { city: r.city.trim(), uf: (r.uf || "").trim().toUpperCase(), count: 1 });
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count).slice(0, 8);
  }, [requests]);

  const playedPoints = citiesPlayed as CityPoint[];
  const { width, height } = mapSize;

  function validateForm() {
    const newErrors: Record<string, string> = {};
    if (!form.city.trim()) newErrors.city = "Cidade é obrigatória";
    if (!form.uf.trim()) newErrors.uf = "UF é obrigatória";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateForm()) return;
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/show-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("fail");
      const data = await res.json().catch(() => ({}));
      setRequests((prev) => [{ city: form.city, uf: form.uf, name: form.name }, ...prev]);
      setStatus("ok");
      setMessage(data.message || "Pedido registrado! Vamos levar o DJ BOSS pra sua cidade.");
      setForm({ name: "", whatsapp: "", city: "", uf: "" });
    } catch {
      setStatus("error");
      setMessage("Não deu pra enviar agora. Tente pelo WhatsApp.");
    }
  }

  const inputBase = "w-full rounded-2xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#FF9F0A] focus-visible:ring-2 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black transition-colors disabled:opacity-50";
  const errorBase = `${inputBase} border-[#3A3A3C] focus:border-[#FF9F0A] focus-visible:ring-[#FF9F0A]/50`;

  return (
    <section className="bg-zinc-950 py-20 border-t border-white/[0.1]" id="pedir-show" aria-labelledby="map-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase">Missão pelo Brasil</p>
            <h2 id="map-title" className="mt-2 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-white">
              Peça o DJ BOSS na sua cidade
            </h2>
            <p className="mt-4 text-white/70 max-w-xl">
              O mapa mostra onde o show já passou e as cidades mais pedidas pelos fãs. Registre seu pedido — quanto mais gente da sua cidade pedir, mais forte fica a chance de entrar na rota.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 max-w-md">
              <div className="rounded-3xl apple-glass border border-white/[0.1] p-4">
                <div className="text-2xl font-semibold tracking-[-0.03em] text-[#FF9F0A]">{playedPoints.length}+</div>
                <div className="text-xs text-white/60 uppercase tracking-wider">cidades tocadas</div>
              </div>
              <div className="rounded-3xl bg-[#FF9F0A]/10 border border-[#FF9F0A]/30 p-4">
                <Counter value={requests.length.toString()} label="pedidos por cidade" />
              </div>
            </div>
            <p className="mt-3 text-sm text-white/60">
              <span className="font-bold text-[#FF9F0A]">{requests.length}</span> fã{requests.length === 1 ? "" : "s"} já pediram o DJ BOSS na sua região. Peça a sua cidade e entre na contagem.
            </p>

            {/* MAPA REAL PERSONALIZADO */}
            <div className="mt-8 rounded-3xl overflow-hidden border border-white/[0.1] bg-[#0A0A0A] relative" id="map-container">
              <div className="relative w-full" style={{ aspectRatio: "16 / 9" }}>
                {/* Mapa real (OpenStreetMap) com filtro dark + laranja */}
                <iframe
                  title="Mapa mundial DJ BOSS"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-180,-60,180,75&layer=mapnik"
                  className="absolute inset-0 w-full h-full border-0"
                  style={{
                    filter: "invert(0.92) hue-rotate(180deg) saturate(0.5) brightness(0.85) contrast(1.1)",
                    mixBlendMode: "screen",
                  }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                {/* Overlay laranja sutil para personalização */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "radial-gradient(ellipse at center, rgba(255,159,10,0.08) 0%, transparent 70%)",
                  }}
                  aria-hidden="true"
                />
                {/* Pins das cidades */}
                {showPins && playedPoints.map((p, i) => {
                  const pos = project(p.lat, p.lng, width, height);
                  return (
                    <div
                      key={i}
                      className="absolute rounded-full bg-[#FF9F0A] text-[10px] font-bold text-black px-2 py-1 shadow-lg z-20 cursor-pointer group hover:scale-110 transition-transform duration-200"
                      style={{ left: `${pos.x - 15}px`, top: `${pos.y - 12}px` }}
                      title={`${p.city} / ${p.state}`}
                    >
                      {p.count || 1}x
                    </div>
                  );
                })}
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl" aria-hidden="true" />
              </div>
              <div className="px-4 py-3 flex flex-wrap gap-4 text-xs text-white/60 bg-black/80 border-t border-white/[0.1]">
                <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#FF9F0A] inline-block" /> Cidades onde já tocou</span>
                <span className="ml-auto text-white/40">Arraste para explorar</span>
              </div>
            </div>

            {ranking.length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm font-bold text-white/80 uppercase tracking-wider mb-3">Cidades mais pedidas</h3>
                <div className="flex flex-wrap gap-2">
                  {ranking.map((r) => (
                    <span key={`${r.city}-${r.uf}`} className="rounded-full bg-[#FF9F0A]/10 border border-[#FF9F0A]/30 px-3 py-1 text-xs text-[#FFB347] font-medium tracking-[-0.02em]">
                      {r.city}/{r.uf} <span className="text-[#FF9F0A] font-bold">({r.count})</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="rounded-3xl apple-glass border border-white/[0.1] p-6 sm:p-8">
            <h3 className="text-2xl font-semibold tracking-[-0.03em] text-white">Quero o DJ BOSS aqui</h3>
            <p className="mt-2 text-white/60 text-sm">Preencha e seu pedido entra no mapa de demanda. A gente te avisa quando tiver show perto.</p>
            <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="map-name" className="block text-sm font-medium text-white/80 mb-1.5">
                  Seu nome
                </label>
                <input
                  id="map-name"
                  name="name"
                  type="text"
                  className={inputBase}
                  placeholder="Seu nome (opcional)"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  disabled={status === "loading"}
                />
              </div>
              <div>
                <label htmlFor="map-whatsapp" className="block text-sm font-medium text-white/80 mb-1.5">
                  WhatsApp (opcional)
                </label>
                <input
                  id="map-whatsapp"
                  name="whatsapp"
                  type="tel"
                  className={inputBase}
                  placeholder="(11) 99999-9999"
                  value={form.whatsapp}
                  onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                  disabled={status === "loading"}
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label htmlFor="map-city" className="block text-sm font-medium text-white/80 mb-1.5">
                    Sua cidade
                  </label>
                  <input
                    id="map-city"
                    name="city"
                    type="text"
                    required
                    className={errors.city ? errorBase : inputBase}
                    placeholder="Sua cidade"
                    value={form.city}
                    onChange={(e) => {
                      setForm({ ...form, city: e.target.value });
                      if (errors.city) setErrors((p) => ({ ...p, city: "" }));
                    }}
                    aria-invalid={errors.city ? "true" : "false"}
                    aria-describedby={errors.city ? "map-city-error" : undefined}
                    disabled={status === "loading"}
                  />
                  {errors.city && <p id="map-city-error" className="mt-1 text-sm text-[#FF9F0A]" role="alert">{errors.city}</p>}
                </div>
                <div>
                  <label htmlFor="map-uf" className="block text-sm font-medium text-white/80 mb-1.5">
                    UF
                  </label>
                  <input
                    id="map-uf"
                    name="uf"
                    type="text"
                    required
                    maxLength={2}
                    className={errors.uf ? errorBase : inputBase}
                    placeholder="SP"
                    value={form.uf}
                    onChange={(e) => {
                      const value = e.target.value.toUpperCase().slice(0, 2);
                      setForm({ ...form, uf: value });
                      if (errors.uf) setErrors((p) => ({ ...p, uf: "" }));
                    }}
                    aria-invalid={errors.uf ? "true" : "false"}
                    aria-describedby={errors.uf ? "map-uf-error" : undefined}
                    disabled={status === "loading"}
                  />
                  {errors.uf && <p id="map-uf-error" className="mt-1 text-sm text-[#FF9F0A]" role="alert">{errors.uf}</p>}
                </div>
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full rounded-full bg-[#FF9F0A] px-6 py-3 font-semibold tracking-[-0.03em] text-black hover:bg-[#FFB347] disabled:opacity-60 transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50"
              >
                {status === "loading" ? "Enviando..." : "Pedir show na minha cidade"}
              </button>
            </form>
            {message && (
              <p className={`mt-4 text-sm ${status === "ok" ? "text-[#FFB347]" : "text-[#F5F5F7]"}`} role={status === "ok" ? "status" : "alert"} aria-live="polite">
                {message}
              </p>
            )}
            <p className="mt-4 text-xs text-white/40">
              Dica: também dá pra chamar direto no WhatsApp.{" "}
              <a className="text-[#FF9F0A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F0A] focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded" href={`https://wa.me/${settings.site.whatsapp}?text=${encodeURIComponent("Quero o DJ BOSS na minha cidade!")}`} target="_blank" rel="noreferrer">
                Abrir WhatsApp
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
