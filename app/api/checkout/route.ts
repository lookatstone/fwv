import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { stripe, getStripePriceId } from "@/lib/stripe";
import { env } from "@/lib/env";

export async function POST(request: NextRequest) {
  if (!stripe) {
    return NextResponse.json({ error: "Stripe ist nicht konfiguriert" }, { status: 400 });
  }

  const { applicationId } = await request.json();
  const app = await prisma.membershipApplication.findUnique({ where: { id: applicationId } });

  if (!app) return NextResponse.json({ error: "Antrag nicht gefunden" }, { status: 404 });

  const price = getStripePriceId(app.membershipType);
  if (!price) return NextResponse.json({ error: "Preis-ID fehlt" }, { status: 400 });

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: app.email,
    line_items: [{ price, quantity: 1 }],
    payment_method_types: ["card", "paypal"],
    success_url: `${env.NEXT_PUBLIC_APP_URL}/antrag/erfolg?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${env.NEXT_PUBLIC_APP_URL}/antrag/abgebrochen`,
    metadata: { applicationId: app.id }
  });

  await prisma.membershipApplication.update({
    where: { id: app.id },
    data: { stripeCheckoutSessionId: session.id }
  });

  return NextResponse.json({ url: session.url });
}
