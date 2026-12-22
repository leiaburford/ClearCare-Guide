import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

export const CHECKOUT_COOKIE = "ccg_checkout";

export function createCheckoutToken(): string {
  return randomBytes(24).toString("hex");
}

export function hashCheckoutToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function checkoutCookieValue(orderId: number, token: string): string {
  return `${orderId}.${token}`;
}

export function parseCheckoutCookie(value: string | undefined): { orderId: number; token: string } | null {
  if (!value) return null;
  const separator = value.indexOf(".");
  if (separator <= 0) return null;
  const orderId = Number(value.slice(0, separator));
  const token = value.slice(separator + 1);
  if (!Number.isInteger(orderId) || orderId <= 0 || !/^[a-f0-9]{48}$/.test(token)) {
    return null;
  }
  return { orderId, token };
}

export function checkoutTokenMatches(token: string, expectedHash: string | null): boolean {
  if (!expectedHash) return false;
  const actual = Buffer.from(hashCheckoutToken(token), "hex");
  const expected = Buffer.from(expectedHash, "hex");
  if (actual.length !== expected.length) {
    timingSafeEqual(actual, actual);
    return false;
  }
  return timingSafeEqual(actual, expected);
}

export function checkoutCookieOptions() {
  return {
    name: CHECKOUT_COOKIE,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60,
  };
}
