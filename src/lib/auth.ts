import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { sql } from "@/lib/db";

const COOKIE = "ccg_admin";
const MAX_AGE_SECONDS = 60 * 60 * 12;

export function configuredAdminToken(): string {
  return process.env.CLEARCARE_ADMIN_TOKEN?.trim() ?? "";
}

export function adminAccessReady(): boolean {
  return configuredAdminToken() !== "";
}

function expectedToken(): string {
  return configuredAdminToken();
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) {
    timingSafeEqual(left, left);
    return false;
  }
  return timingSafeEqual(left, right);
}

export function verifyAdminToken(input: string): boolean {
  const expected = expectedToken();
  if (!expected || !input) return false;
  return safeEqual(input, expected);
}

async function sessionSecret(): Promise<string> {
  const existing = await sql<{ value: string }>("select value from app_runtime where key = $1", [
    "session_secret",
  ]);
  if (existing[0]?.value) return existing[0].value;
  const secret = randomBytes(32).toString("hex");
  await sql(
    "insert into app_runtime (key, value) values ($1, $2) on conflict (key) do nothing",
    ["session_secret", secret],
  );
  const again = await sql<{ value: string }>("select value from app_runtime where key = $1", [
    "session_secret",
  ]);
  return again[0]?.value ?? secret;
}

function sign(secret: string, payload: string): string {
  return createHmac("sha256", secret).update(payload).digest("hex");
}

export async function createAdminSessionCookie(): Promise<string> {
  const secret = await sessionSecret();
  const expires = Date.now() + MAX_AGE_SECONDS * 1000;
  const payload = `admin.${expires}`;
  return `${payload}.${sign(secret, payload)}`;
}

export async function readAdminSession(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [role, expiresRaw, signature] = parts;
  if (role !== "admin") return false;
  const expires = Number(expiresRaw);
  if (!Number.isFinite(expires) || expires < Date.now()) return false;
  const secret = await sessionSecret();
  const payload = `${role}.${expiresRaw}`;
  return safeEqual(signature, sign(secret, payload));
}

export async function isAdminRequest(): Promise<boolean> {
  const jar = await cookies();
  return readAdminSession(jar.get(COOKIE)?.value);
}

export function adminCookieOptions() {
  return {
    name: COOKIE,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  };
}

export function clearAdminCookieOptions() {
  return {
    ...adminCookieOptions(),
    maxAge: 0,
  };
}

export async function requireAdmin(): Promise<boolean> {
  return isAdminRequest();
}
