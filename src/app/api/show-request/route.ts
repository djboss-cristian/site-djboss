import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getClientIp, take } from "@/lib/rateLimit";

type ShowRequest = { name?: string; whatsapp?: string; city: string; uf: string; created_at?: string };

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
  // Anti-spam: 10 pedidos por IP a cada 10 minutos.
  const attempt = take(`show-request:${getClientIp(req)}`, 10, 10 * 60 * 1000);
  if (!attempt.ok) {
    return NextResponse.json(
      { ok: false, error: "Muitos envios. Aguarde alguns minutos." },
      { status: 429, headers: { "Retry-After": String(attempt.retryAfter) } }
    );
  }

  const body = (await req.json().catch(() => ({}))) as ShowRequest;
  const city = (body.city || "").trim().slice(0, 120);
  const uf = (body.uf || "").trim().toUpperCase().slice(0, 2);
  const name = (body.name || "").trim().slice(0, 120);
  const whatsapp = (body.whatsapp || "").trim().slice(0, 40);

  if (!city || !uf) {
    return NextResponse.json({ ok: false, error: "Cidade e UF são obrigatórios." }, { status: 400 });
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json({ ok: true, stored: false, message: "Pedido recebido! (Configure o D1 para salvar permanentemente.)" });
  }

  try {
    await db.prepare(
      "INSERT INTO show_requests (city, uf, name, whatsapp) VALUES (?, ?, ?, ?)"
    ).bind(city, uf, name, whatsapp).run();
    return NextResponse.json({ ok: true, stored: true, message: "Pedido registrado! Vamos levar o DJ BOSS pra sua cidade." });
  } catch {
    return NextResponse.json({ ok: false, error: "Falha ao salvar." }, { status: 500 });
  }
}
