"use client";

import { useState, FormEvent, ChangeEvent } from "react";
import { useSearchParams } from "next/navigation";

export default function FanClubForm() {
  const params = useSearchParams();
  const [form, setForm] = useState({
    name: params.get("name") || "",
    whatsapp: params.get("whatsapp") || "",
    city: "",
    uf: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Nome é obrigatório";
    if (!form.whatsapp.trim()) newErrors.whatsapp = "WhatsApp é obrigatório";
    if (!form.city.trim()) newErrors.city = "Cidade é obrigatória";
    if (!form.uf.trim()) newErrors.uf = "UF é obrigatória";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    setMsg("");
    try {
      const res = await fetch("/api/fans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("fail");
      setStatus("ok");
      setMsg("Você tá dentro! Quando o DJ BOSS passar pela sua região, você vai saber primeiro. 🔥");
      setForm({ name: "", whatsapp: "", city: "", uf: "" });
    } catch {
      setStatus("error");
      setMsg("Não consegui salvar agora. Tenta de novo em instantes ou chama no WhatsApp.");
    }
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  }

  const inputBase = "w-full rounded-2xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#FF9F0A] focus-visible:ring-2 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black transition-colors disabled:opacity-50";
  const errorBase = `${inputBase} border-red-400 focus:border-red-400 focus-visible:ring-red-400/50`;

  return (
    <div className="rounded-3xl apple-glass border border-white/[0.1] p-6 sm:p-8">
      <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white">Cadastrar agora</h2>
      <p className="mt-2 text-white/60 text-sm">Leva menos de 30 segundos.</p>
      <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
        <div>
          <label htmlFor="fan-name" className="block text-sm font-medium text-white/80 mb-1.5">
            Seu nome <span className="text-red-400" aria-hidden="true">*</span>
          </label>
          <input
            id="fan-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={errors.name ? errorBase : inputBase}
            placeholder="Seu nome"
            value={form.name}
            onChange={handleChange}
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "fan-name-error" : undefined}
            disabled={status === "loading"}
          />
          {errors.name && <p id="fan-name-error" className="mt-1 text-sm text-red-400" role="alert">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="fan-whatsapp" className="block text-sm font-medium text-white/80 mb-1.5">
            WhatsApp (com DDD) <span className="text-red-400" aria-hidden="true">*</span>
          </label>
          <input
            id="fan-whatsapp"
            name="whatsapp"
            type="tel"
            required
            autoComplete="tel"
            className={errors.whatsapp ? errorBase : inputBase}
            placeholder="(11) 99999-9999"
            value={form.whatsapp}
            onChange={handleChange}
            aria-invalid={errors.whatsapp ? "true" : "false"}
            aria-describedby={errors.whatsapp ? "fan-whatsapp-error" : undefined}
            disabled={status === "loading"}
          />
          {errors.whatsapp && <p id="fan-whatsapp-error" className="mt-1 text-sm text-red-400" role="alert">{errors.whatsapp}</p>}
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-2">
            <label htmlFor="fan-city" className="block text-sm font-medium text-white/80 mb-1.5">
              Sua cidade <span className="text-red-400" aria-hidden="true">*</span>
            </label>
            <input
              id="fan-city"
              name="city"
              type="text"
              required
              className={errors.city ? errorBase : inputBase}
              placeholder="Sua cidade"
              value={form.city}
              onChange={handleChange}
              aria-invalid={errors.city ? "true" : "false"}
              aria-describedby={errors.city ? "fan-city-error" : undefined}
              disabled={status === "loading"}
            />
            {errors.city && <p id="fan-city-error" className="mt-1 text-sm text-red-400" role="alert">{errors.city}</p>}
          </div>
          <div>
            <label htmlFor="fan-uf" className="block text-sm font-medium text-white/80 mb-1.5">
              UF <span className="text-red-400" aria-hidden="true">*</span>
            </label>
            <input
              id="fan-uf"
              name="uf"
              type="text"
              required
              maxLength={2}
              className={errors.uf ? errorBase : inputBase}
              placeholder="SP"
              value={form.uf}
              onChange={(e) => {
                const value = e.target.value.toUpperCase().slice(0, 2);
                setForm((p) => ({ ...p, uf: value }));
                if (errors.uf) setErrors((p) => ({ ...p, uf: "" }));
              }}
              aria-invalid={errors.uf ? "true" : "false"}
              aria-describedby={errors.uf ? "fan-uf-error" : undefined}
              disabled={status === "loading"}
            />
            {errors.uf && <p id="fan-uf-error" className="mt-1 text-sm text-red-400" role="alert">{errors.uf}</p>}
          </div>
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full rounded-full bg-[#FF9F0A] px-8 py-4 font-semibold tracking-[-0.03em] text-black hover:bg-[#FFB347] disabled:opacity-60 transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50"
        >
          {status === "loading" ? "Cadastrando..." : "Entrar pro fã clube"}
        </button>
      </form>
      {msg && (
        <p className={`mt-4 text-sm ${status === "ok" ? "text-white" : "text-red-400"}`} role={status === "ok" ? "status" : "alert"} aria-live="polite">
          {msg}
        </p>
      )}
      <p className="mt-4 text-xs text-white/40">Sem spam. Você pode sair quando quiser.</p>
    </div>
  );
}