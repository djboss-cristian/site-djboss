"use client";

import { useState } from "react";

type Tab = "show-requests" | "fans" | "bookings";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [tab, setTab] = useState<Tab>("show-requests");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function load(selected: Tab, pass = password) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/${selected}`, {
        headers: { "x-admin-password": pass },
      });
      if (res.status === 401) {
        setAuthed(false);
        setError("Senha incorreta.");
        return;
      }
      const json = await res.json();
      setData(json);
      setAuthed(true);
      setTab(selected);
    } catch {
      setError("Erro ao carregar dados.");
    } finally {
      setLoading(false);
    }
  }

  function exportCsv() {
    const items: any[] = data?.items || [];
    if (!items.length) return;
    const keys = Object.keys(items[0]);
    const csv = [keys.join(","), ...items.map((row) => keys.map((k) => `"${String(row[k] ?? "").replace(/"/g, '""')}"`).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${tab}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!authed) {
    return (
      <section className="bg-black min-h-screen py-20" aria-labelledby="admin-login-title">
        <div className="mx-auto max-w-md px-4">
          <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase">DJ BOSS</p>
          <h1 id="admin-login-title" className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-white">Painel Admin</h1>
          <p className="mt-2 text-white/60 text-sm">Entre com a senha definida na variável <code className="text-[#FF9F0A]">ADMIN_PASSWORD</code>.</p>
          <form
            onSubmit={(e) => { e.preventDefault(); load("show-requests"); }}
            className="mt-6 space-y-4"
          >
            <div>
              <label htmlFor="admin-password" className="sr-only">Senha do admin</label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Senha do admin"
                autoComplete="current-password"
                required
                className="w-full rounded-2xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#FF9F0A] focus-visible:ring-2 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !password}
              className="w-full rounded-full bg-[#FF9F0A] px-6 py-3 font-semibold tracking-[-0.03em] text-black hover:bg-[#FFB347] disabled:opacity-60 transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              {loading ? "Entrando..." : "Entrar"}
            </button>
            {error && <p className="text-red-400 text-sm" role="alert">{error}</p>}
          </form>
        </div>
      </section>
    );
  }

  const items: any[] = data?.items || [];
  const ranking: any[] = data?.ranking || [];

  return (
    <section className="bg-black min-h-screen py-16" aria-labelledby="admin-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[#FF9F0A] font-bold tracking-widest text-sm uppercase">CRM</p>
            <h1 id="admin-title" className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-white">Painel DJ BOSS</h1>
            <p className="text-white/60 text-sm mt-1">Pedidos de show, fãs e orçamentos.</p>
          </div>
          <button
            onClick={exportCsv}
            disabled={items.length === 0}
            className="rounded-full border border-white/20 px-5 py-2 text-sm font-bold text-white hover:bg-white/10 hover:border-white/30 disabled:opacity-50 transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Exportar CSV
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Seções do painel">
          {([
            ["show-requests", "Pedidos por cidade"],
            ["fans", "Fã clube"],
            ["bookings", "Orçamentos"],
          ] as [Tab, string][]).map(([key, label]) => (
            <button
              key={key}
              role="tab"
              aria-selected={tab === key}
              aria-controls={`panel-${key}`}
              id={`tab-${key}`}
              onClick={() => load(key)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF9F0A]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black ${tab === key ? "bg-[#FF9F0A] text-black" : "apple-glass text-white/80 hover:bg-white/10 border border-white/[0.1]"}`}
            >
              {label}
            </button>
          ))}
        </div>

        {loading && <p className="text-white/60" role="status" aria-live="polite">Carregando…</p>}
        {error && <p className="text-red-400 text-sm mb-4" role="alert">{error}</p>}

        {tab === "show-requests" && ranking.length > 0 && (
          <div className="mb-8 rounded-3xl apple-glass border border-white/[0.1] p-6" aria-label="Ranking de cidades">
            <h2 className="text-lg font-semibold tracking-[-0.03em] text-white mb-4">Ranking de cidades mais pedidas</h2>
            <div className="flex flex-wrap gap-2" role="list">
              {ranking.map((r: any, i: number) => (
                <span key={i} className="rounded-full bg-[#FF9F0A]/10 border border-[#FF9F0A]/30 px-3 py-1 text-sm text-#FF914D" role="listitem">
                  #{i + 1} {r.city}/{r.uf} <span className="font-bold text-[#FF9F0A]">({r.count})</span>
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="rounded-3xl apple-glass border border-white/[0.1] overflow-x-auto" role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
          <table className="w-full text-sm">
            <thead className="apple-glass text-white/60 uppercase text-xs">
              <tr>
                {items.length > 0 ? Object.keys(items[0]).map((k) => (
                  <th key={k} scope="col" className="text-left px-4 py-3 font-bold">{k}</th>
                )) : <th scope="col" className="text-left px-4 py-3 font-bold">Dados</th>}
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr><td className="px-4 py-6 text-white/40" colSpan={1}>Nenhum registro ainda (ou D1 não configurado).</td></tr>
              ) : items.map((row: any, i: number) => (
                <tr key={i} className="border-t border-white/5 hover:apple-glass">
                  {Object.keys(row).map((k) => (
                    <td key={k} className="px-4 py-3 text-white/80 whitespace-nowrap">{String(row[k] ?? "")}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-white/40">Total: {items.length} registros.</p>
      </div>
    </section>
  );
}