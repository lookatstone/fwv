import { NextResponse } from "next/server";
import { env } from "@/lib/env";

export async function GET() {
  return new NextResponse(
    `Datenschutzerklärung (${env.PRIVACY_POLICY_VERSION})\n\nEs werden nur für den Mitgliedsantrag notwendige Daten verarbeitet.`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } }
  );
}
