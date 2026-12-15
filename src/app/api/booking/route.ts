import { NextRequest, NextResponse } from "next/server";

function getDb() {
  const anyGlobal = globalThis as any;
  return anyGlobal?.process?.env?.DB || anyGlobal?.__env__?.DB || null;
}

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as any;
  const name = (body.name || "").trim().slice(0, 120);
  const whatsapp = (body.whatsapp || "").trim().slice(0, 40);
  const email = (body.email || "").trim().slice(0, 160);
  const city = (body.city || "").trim().slice(0, 120);
  const uf = (body.uf || "").trim().toUpperCase().slice(0, 2);
  const eventDate = (body.eventDate || "").trim().slice(0, 20);
  const eventType = (body.eventType || "").trim().slice(0, 60);
  const message = (body.message || "").trim().slice(0, 2000);

  if (!name || !whatsapp || !city || !uf) {
    return NextResponse.json({ ok: false, error: "Campos obrigatórios faltando." }, { status: 400 });
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json({ ok: true, stored: false, message: "Pedido recebido! (Configure o D1 para salvar permanentemente.)" });
  }

  try {
    await db.prepare(
      "CREATE TABLE IF NOT EXISTS booking_requests (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, whatsapp TEXT, email TEXT, city TEXT, uf TEXT, event_date TEXT, event_type TEXT, message TEXT, created_at TEXT DEFAULT (datetime('now')))"
    ).run();
    await db.prepare(
      "INSERT INTO booking_requests (name, whatsapp, email, city, uf, event_date, event_type, message) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    ).bind(name, whatsapp, email, city, uf, eventDate, eventType, message).run();
    return NextResponse.json({ ok: true, stored: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Falha ao salvar." }, { status: 500 });
  }
}