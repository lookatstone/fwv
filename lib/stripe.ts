import Stripe from "stripe";
import { env } from "./env";

export const stripe = env.STRIPE_SECRET_KEY
  ? new Stripe(env.STRIPE_SECRET_KEY, {
      apiVersion: "2024-06-20"
    })
  : null;

export function getStripePriceId(membershipType: "EINZEL" | "FAMILIE" | "ERMAESSIGT") {
  const map = {
    EINZEL: env.STRIPE_PRICE_ID_EINZEL,
    FAMILIE: env.STRIPE_PRICE_ID_FAMILIE,
    ERMAESSIGT: env.STRIPE_PRICE_ID_ERMAESSIGT
  };

  return map[membershipType];
}
