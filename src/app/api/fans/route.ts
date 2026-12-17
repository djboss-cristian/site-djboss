import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getClientIp, take } from "@/lib/rateLimit";

type Fan = { name: string; whatsapp: string; city: string; uf: string };

export async function POST(req: NextRequest) {
  // Anti-spam: 10 cadastros por IP a cada 10 minutos.
  const attempt = take(`fans:${getClientIp(req)}`, 10, 10 * 60 * 1000);
  if (!attempt.ok) {
    return NextResponse.json(
      { ok: false, error: "Muitos envios. Aguarde alguns minutos." },
      { status: 429, headers: { "Retry-After": String(attempt.retryAfter) } }
    );
  }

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
      "INSERT INTO fans (name, whatsapp, city, uf) VALUES (?, ?, ?, ?)"
    ).bind(name, whatsapp, city, uf).run();
    return NextResponse.json({ ok: true, stored: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Falha ao salvar." }, { status: 500 });
  }
}
