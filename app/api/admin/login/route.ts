import { NextRequest, NextResponse } from "next/server";
import { env } from "@/lib/env";
import { createAdminSession } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const { password } = await request.json();
  if (password !== env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Ungültiges Passwort" }, { status: 401 });
  }
  createAdminSession();
  return NextResponse.json({ ok: true });
}
