import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { applicationSchema } from "@/lib/validation";
import { env } from "@/lib/env";
import { createApplicationPdf } from "@/lib/pdf";
import { sendMail } from "@/lib/mailer";

export async function POST(request: NextRequest) {
  const json = await request.json();
  const parsed = applicationSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json({ error: "Validierung fehlgeschlagen", details: parsed.error.flatten() }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null;
  const input = parsed.data;

  const application = await prisma.membershipApplication.create({
    data: {
      fullName: input.fullName,
      street: input.street,
      postalCode: input.postalCode,
      city: input.city,
      email: input.email,
      phone: input.phone || null,
      birthDate: input.birthDate ? new Date(input.birthDate) : null,
      membershipType: input.membershipType,
      startDate: new Date(input.startDate),
      paymentMethod: input.paymentMethod,
      privacyAccepted: input.privacyAccepted,
      contactConsent: input.contactConsent,
      privacyVersion: env.PRIVACY_POLICY_VERSION,
      termsVersion: env.TERMS_VERSION,
      consentTimestamp: new Date(),
      consentIp: ip,
      status: input.paymentMethod === "ONLINE" ? "CHECKOUT_PENDING" : "PENDING"
    }
  });

  const pdf = await createApplicationPdf(application);

  await sendMail({
    to: application.email,
    subject: `Eingangsbestätigung Mitgliedsantrag ${env.CLUB_NAME}`,
    html: `<p>Vielen Dank für Ihren Antrag. Ihre Antrags-ID: <b>${application.id}</b>.</p>`,
    attachments: [{ filename: `antrag-${application.id}.pdf`, content: pdf }]
  });

  await sendMail({
    to: env.ADMIN_EMAIL,
    subject: `Neuer Mitgliedsantrag ${application.fullName}`,
    html: `<p>Neuer Antrag eingegangen. ID: ${application.id}, Zahlart: ${application.paymentMethod}</p>`,
    attachments: [{ filename: `antrag-${application.id}.pdf`, content: pdf }]
  });

  return NextResponse.json({ applicationId: application.id });
}
