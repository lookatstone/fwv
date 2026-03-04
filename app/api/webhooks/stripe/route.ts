import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { env } from "@/lib/env";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  if (!stripe || !env.STRIPE_WEBHOOK_SECRET) return NextResponse.json({ error: "Stripe fehlt" }, { status: 400 });

  const sig = req.headers.get("stripe-signature");
  if (!sig) return NextResponse.json({ error: "Signatur fehlt" }, { status: 400 });

  const body = await req.text();
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, env.STRIPE_WEBHOOK_SECRET);
  } catch {
    return NextResponse.json({ error: "Ungültige Signatur" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const appId = session.metadata?.applicationId;
    if (appId) {
      await prisma.membershipApplication.update({
        where: { id: appId },
        data: {
          status: "ACTIVE",
          stripeCustomerId: String(session.customer || ""),
          stripeSubscriptionId: String(session.subscription || ""),
          lastPaymentStatus: "paid"
        }
      });
    }
  }

  if (event.type === "invoice.payment_failed") {
    const invoice = event.data.object as Stripe.Invoice;
    const subId = String(invoice.subscription || "");
    await prisma.membershipApplication.updateMany({
      where: { stripeSubscriptionId: subId },
      data: { status: "PAYMENT_FAILED", lastPaymentStatus: "failed" }
    });
  }

  if (event.type === "customer.subscription.deleted") {
    const sub = event.data.object as Stripe.Subscription;
    await prisma.membershipApplication.updateMany({
      where: { stripeSubscriptionId: sub.id },
      data: { status: "CANCELED", lastPaymentStatus: "canceled" }
    });
  }

  return NextResponse.json({ received: true });
}
