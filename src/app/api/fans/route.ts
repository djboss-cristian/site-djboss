import { NextRequest, NextResponse } from "next/server";

type Fan = { name: string; whatsapp: string; city: string; uf: string };

function getDb() {
  const anyGlobal = globalThis as any;
  return anyGlobal?.process?.env?.DB || anyGlobal?.__env__?.DB || null;
}

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as Fan;
  const name = (body.name || "").trim().slice(0, 120);
  const whatsapp = (body.whatsapp || "").trim().slice(0, 40);
  const city = (body.city || "").trim().slice(0, 120);
  const uf = (body.uf || "").trim().toUpperCase().slice(0, 2);

  if (!name || !whatsapp || !city || !uf) {
    return NextResponse.json({ ok: false, error: "Preencha nome, WhatsApp, cidade e UF." }, { status: 400 });
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json({ ok: true, stored: false, message: "Cadastro recebido! (Configure o D1 para salvar permanentemente.)" });
  }

  try {
    await db.prepare(
      "CREATE TABLE IF NOT EXISTS fans (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, whatsapp TEXT, city TEXT, uf TEXT, created_at TEXT DEFAULT (datetime('now')))"
    ).run();
    await db.prepare(
      "INSERT INTO fans (name, whatsapp, city, uf) VALUES (?, ?, ?, ?)"
    ).bind(name, whatsapp, city, uf).run();
    return NextResponse.json({ ok: true, stored: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Falha ao salvar." }, { status: 500 });
  }
}