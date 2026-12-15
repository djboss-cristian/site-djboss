import { NextRequest, NextResponse } from "next/server";

function getDb() {
  const anyGlobal = globalThis as any;
  return anyGlobal?.process?.env?.DB || anyGlobal?.__env__?.DB || null;
}

function unauthorized() {
  return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
}

export async function GET(req: NextRequest) {
  const password = process.env.ADMIN_PASSWORD || "";
  const header = req.headers.get("x-admin-password") || "";
  if (!password || header !== password) return unauthorized();

  const db = getDb();
  if (!db) return NextResponse.json({ items: [], source: "no-db" });

  try {
    const { results } = await db.prepare(
      "SELECT name, whatsapp, email, city, uf, event_date, event_type, message, created_at FROM booking_requests ORDER BY created_at DESC LIMIT 1000"
    ).all();
    return NextResponse.json({ items: results || [] });
  } catch {
    return NextResponse.json({ items: [], source: "error" });
  }
}