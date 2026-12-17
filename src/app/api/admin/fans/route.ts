import { NextRequest, NextResponse } from "next/server";
import { checkAdmin } from "@/lib/adminAuth";
import { getDb } from "@/lib/db";

export async function GET(req: NextRequest) {
  const denied = checkAdmin(req);
  if (denied) return denied;

  const db = getDb();
  if (!db) return NextResponse.json({ items: [], source: "no-db" });

  try {
    const { results } = await db.prepare(
      "SELECT name, whatsapp, city, uf, created_at FROM fans ORDER BY created_at DESC LIMIT 1000"
    ).all();
    return NextResponse.json({ items: results || [] });
  } catch {
    return NextResponse.json({ items: [], source: "error" });
  }
}
