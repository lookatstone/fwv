import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/auth";
import { stringify } from "csv-stringify/sync";

export async function GET() {
  if (!isAdminAuthenticated()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const rows = await prisma.membershipApplication.findMany({ orderBy: { createdAt: "desc" } });
  const csv = stringify(rows.map((r) => ({
    id: r.id,
    name: r.fullName,
    email: r.email,
    typ: r.membershipType,
    status: r.status,
    zahlung: r.lastPaymentStatus || "",
    erstellt: r.createdAt.toISOString()
  })), { header: true });

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": "attachment; filename=antraege.csv"
    }
  });
}
