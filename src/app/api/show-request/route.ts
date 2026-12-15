import { NextRequest, NextResponse } from "next/server";

type ShowRequest = { name?: string; whatsapp?: string; city: string; uf: string; created_at?: string };

function getDb() {
  // Cloudflare Pages D1 binding is exposed via process.env.DB in next-on-pages,
  // or via (globalThis as any).__env__?.DB in some setups. We handle gracefully.
  const anyGlobal = globalThis as any;
  return anyGlobal?.process?.env?.DB || anyGlobal?.__env__?.DB || null;
}

export async function GET() {
  const db = getDb();
  if (!db) {
    return NextResponse.json({ items: [], source: "no-db" });
  }
  try {
    const { results } = await db.prepare(
      "SELECT city, uf, name, created_at FROM show_requests ORDER BY created_at DESC LIMIT 500"
    ).all();
    return NextResponse.json({ items: results || [] });
  } catch {
    return NextResponse.json({ items: [], source: "error" });
  }
}

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as ShowRequest;
  const city = (body.city || "").trim();
  const uf = (body.uf || "").trim().toUpperCase().slice(0, 2);
  const name = (body.name || "").trim().slice(0, 120);
  const whatsapp = (body.whatsapp || "").trim().slice(0, 40);

  if (!city || !uf) {
    return NextResponse.json({ ok: false, error: "Cidade e UF são obrigatórios." }, { status: 400 });
  }

  const db = getDb();
  if (!db) {
    // No DB bound yet: accept the request so the UI works; data will be stored once D1 is configured.
    return NextResponse.json({ ok: true, stored: false, message: "Pedido recebido! (Configure o D1 para salvar permanentemente.)" });
  }

  try {
    await db.prepare(
      "CREATE TABLE IF NOT EXISTS show_requests (id INTEGER PRIMARY KEY AUTOINCREMENT, city TEXT, uf TEXT, name TEXT, whatsapp TEXT, created_at TEXT DEFAULT (datetime('now')))"
    ).run();
    await db.prepare(
      "INSERT INTO show_requests (city, uf, name, whatsapp) VALUES (?, ?, ?, ?)"
    ).bind(city, uf, name, whatsapp).run();
    return NextResponse.json({ ok: true, stored: true, message: "Pedido registrado! Vamos levar o DJ BOSS pra sua cidade." });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: "Falha ao salvar." }, { status: 500 });
  }
}