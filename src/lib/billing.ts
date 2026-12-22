import Stripe from "stripe";
import { TIER_PLANS, type PaidTier } from "@/lib/types";

export function stripeConfigured(): boolean {
  return (process.env.STRIPE_SECRET_KEY?.trim() ?? "") !== "";
}

export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY?.trim() ?? "";
  if (!key) return null;
  return new Stripe(key);
}

export function parsePaidTier(value: string): PaidTier | null {
  if (value === "verified" || value === "featured" || value === "sponsor") {
    return value;
  }
  return null;
}

export function planFor(tier: PaidTier) {
  return TIER_PLANS[tier];
}
