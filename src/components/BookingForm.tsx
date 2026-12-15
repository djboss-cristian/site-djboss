"use client";

import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import settings from "@/content/settings.json";

export default function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    whatsapp: "",
    email: "",
    city: "",
    uf: "",
    eventDate: "",
    eventType: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  function validate() {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Nome é obrigatório";
    if (!form.whatsapp.trim()) newErrors.whatsapp = "WhatsApp é obrigatório";
    if (!form.city.trim()) newErrors.city = "Cidade é obrigatória";
    if (!form.uf.trim()) newErrors.uf = "UF é obrigatória";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Erro");
      setStatus("ok");
      setFeedback("Recebido! Vamos te responder com disponibilidade e valores.");
      setForm({ name: "", whatsapp: "", email: "", city: "", uf: "", eventDate: "", eventType: "", message: "" });
    } catch {
      const text = encodeURIComponent(
        `Oi! Quero contratar o DJ BOSS.\nNome: ${form.name}\nCidade: ${form.city}/${form.uf}\nData: ${form.eventDate}\nTipo: ${form.eventType}\nContato: ${form.whatsapp} ${form.email}\n${form.message}`
      );
      window.open(`https://wa.me/${settings.site.whatsapp}?text=${text}`, "_blank");
      setStatus("error");
      setFeedback("O formulário não pôde ser salvo agora, mas abri seu WhatsApp com a mensagem pronta.");
    }
  }

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  }

  const inputBase = "w-full rounded-2xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#FF9F0A] focus-visible:ring-2 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black transition-colors disabled:opacity-50";
  const errorBase = `${inputBase} border-red-400 focus:border-red-400 focus-visible:ring-red-400/50`;

  return (
    <div className="rounded-3xl apple-glass border border-white/[0.1] p-6 sm:p-8">
      <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white">Solicitar orçamento</h2>
      <p className="mt-2 text-white/60 text-sm">Preencha e retornamos rápido com disponibilidade e valores.</p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-1.5">
              Seu nome <span className="text-red-400" aria-hidden="true">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              className={errors.name ? errorBase : inputBase}
              placeholder="Seu nome"
              value={form.name}
              onChange={handleChange}
              aria-invalid={errors.name ? "true" : "false"}
              aria-describedby={errors.name ? "name-error" : undefined}
              disabled={status === "loading"}
            />
            {errors.name && <p id="name-error" className="mt-1 text-sm text-red-400" role="alert">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="whatsapp" className="block text-sm font-medium text-white/80 mb-1.5">
              WhatsApp <span className="text-red-400" aria-hidden="true">*</span>
            </label>
            <input
              id="whatsapp"
              name="whatsapp"
              type="tel"
              required
              autoComplete="tel"
              className={errors.whatsapp ? errorBase : inputBase}
              placeholder="(11) 99999-9999"
              value={form.whatsapp}
              onChange={handleChange}
              aria-invalid={errors.whatsapp ? "true" : "false"}
              aria-describedby={errors.whatsapp ? "whatsapp-error" : undefined}
              disabled={status === "loading"}
            />
            {errors.whatsapp && <p id="whatsapp-error" className="mt-1 text-sm text-red-400" role="alert">{errors.whatsapp}</p>}
          </div>
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-1.5">
            E-mail (opcional)
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={inputBase}
            placeholder="seu@email.com"
            value={form.email}
            onChange={handleChange}
            disabled={status === "loading"}
          />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2">
            <label htmlFor="city" className="block text-sm font-medium text-white/80 mb-1.5">
              Cidade do evento <span className="text-red-400" aria-hidden="true">*</span>
            </label>
            <input
              id="city"
              name="city"
              type="text"
              required
              className={errors.city ? errorBase : inputBase}
              placeholder="Ribeirão Preto"
              value={form.city}
              onChange={handleChange}
              aria-invalid={errors.city ? "true" : "false"}
              aria-describedby={errors.city ? "city-error" : undefined}
              disabled={status === "loading"}
            />
            {errors.city && <p id="city-error" className="mt-1 text-sm text-red-400" role="alert">{errors.city}</p>}
          </div>
          <div>
            <label htmlFor="uf" className="block text-sm font-medium text-white/80 mb-1.5">
              UF <span className="text-red-400" aria-hidden="true">*</span>
            </label>
            <input
              id="uf"
              name="uf"
              type="text"
              required
              maxLength={2}
              className={errors.uf ? errorBase : inputBase}
              placeholder="SP"
              value={form.uf}
              onChange={(e) => handleChange({ ...e, target: { ...e.target, value: e.target.value.toUpperCase().slice(0, 2) } })}
              aria-invalid={errors.uf ? "true" : "false"}
              aria-describedby={errors.uf ? "uf-error" : undefined}
              disabled={status === "loading"}
            />
            {errors.uf && <p id="uf-error" className="mt-1 text-sm text-red-400" role="alert">{errors.uf}</p>}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="eventDate" className="block text-sm font-medium text-white/80 mb-1.5">
              Data do evento
            </label>
            <input
              id="eventDate"
              name="eventDate"
              type="date"
              className={inputBase}
              value={form.eventDate}
              onChange={handleChange}
              disabled={status === "loading"}
              min={minDate}
            />
          </div>
          <div>
            <label htmlFor="eventType" className="block text-sm font-medium text-white/80 mb-1.5">
              Tipo de evento
            </label>
            <select
              id="eventType"
              name="eventType"
              className={inputBase}
              value={form.eventType}
              onChange={handleChange}
              disabled={status === "loading"}
            >
              <option value="" className="bg-zinc-900">Selecione o tipo</option>
              <option value="rodeio" className="bg-zinc-900">Rodeio / Festa agro</option>
              <option value="feira" className="bg-zinc-900">Feira / Exposição</option>
              <option value="casa-noturna" className="bg-zinc-900">Casa noturna / Balada</option>
              <option value="show" className="bg-zinc-900">Show / Festival</option>
              <option value="corporativo" className="bg-zinc-900">Corporativo</option>
              <option value="particular" className="bg-zinc-900">Particular</option>
              <option value="outro" className="bg-zinc-900">Outro</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-1.5">
            Detalhes do evento
          </label>
          <textarea
            id="message"
            name="message"
            className={`${inputBase} min-h-[120px] resize-y`}
            placeholder="Estrutura, público esperado, horário, necessidades técnicas..."
            value={form.message}
            onChange={handleChange}
            disabled={status === "loading"}
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full rounded-full bg-[#FF9F0A] px-8 py-4 font-semibold tracking-[-0.03em] text-black hover:bg-[#FFB347] disabled:opacity-60 transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50"
        >
          {status === "loading" ? "Enviando..." : "Pedir orçamento"}
        </button>
      </form>
      {feedback && (
        <p
          id="form-feedback"
          className={`mt-4 text-sm ${status === "ok" ? "text-white" : "text-[#FF914D]"}`}
          role={status === "ok" ? "status" : "alert"}
          aria-live="polite"
        >
          {feedback}
        </p>
      )}
      <p className="mt-4 text-xs text-white/40">Seus dados são usados apenas para retorno do orçamento.</p>
    </div>
  );
}