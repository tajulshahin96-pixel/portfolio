import { createHash, createHmac, timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";

/**
 * Server-side admin authentication.
 *
 * Credentials come only from the ADMIN_PIN and ADMIN_PASSWORD environment
 * variables. There are no hardcoded values or fallbacks: if either variable
 * is unset, authentication fails closed. A successful login sets an
 * httpOnly, Secure, SameSite=Lax cookie holding an HMAC-signed session
 * token derived from those env secrets, so rotating either secret
 * invalidates every existing session.
 */

export const ADMIN_COOKIE_NAME = "ts_admin_session";
export const ADMIN_SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

interface AdminSecrets {
  pin: string;
  password: string;
}

function getAdminSecrets(): AdminSecrets | null {
  const pin = process.env.ADMIN_PIN?.trim();
  const password = process.env.ADMIN_PASSWORD?.trim();
  if (!pin || !password) {
    return null;
  }
  return { pin, password };
}

export function isAdminAuthConfigured(): boolean {
  return getAdminSecrets() !== null;
}

function constantTimeEquals(a: string, b: string): boolean {
  const digestA = createHash("sha256").update(a).digest();
  const digestB = createHash("sha256").update(b).digest();
  return timingSafeEqual(digestA, digestB);
}

/**
 * Returns "unconfigured" when the env secrets are missing (fail closed),
 * true when the supplied PIN or password matches, false otherwise.
 */
export function verifyAdminCredential(
  candidate: unknown
): boolean | "unconfigured" {
  const secrets = getAdminSecrets();
  if (!secrets) {
    return "unconfigured";
  }
  if (typeof candidate !== "string" || candidate.length === 0) {
    return false;
  }
  // Compare against both secrets without short-circuiting on the first hit.
  const pinMatches = constantTimeEquals(candidate, secrets.pin);
  const passwordMatches = constantTimeEquals(candidate, secrets.password);
  return pinMatches || passwordMatches;
}

function signingKey(secrets: AdminSecrets): string {
  return createHash("sha256")
    .update(`${secrets.pin}\0${secrets.password}`)
    .digest("hex");
}

function sign(payload: string, secrets: AdminSecrets): string {
  return createHmac("sha256", signingKey(secrets))
    .update(payload)
    .digest("base64url");
}

export function createAdminSessionToken(): string | null {
  const secrets = getAdminSecrets();
  if (!secrets) {
    return null;
  }
  const payload = Buffer.from(
    JSON.stringify({
      sub: "admin",
      exp: Math.floor(Date.now() / 1000) + ADMIN_SESSION_MAX_AGE_SECONDS,
    })
  ).toString("base64url");
  return `${payload}.${sign(payload, secrets)}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  const secrets = getAdminSecrets();
  if (!secrets || !token) {
    return false;
  }
  const [payload, signature] = token.split(".");
  if (!payload || !signature) {
    return false;
  }
  if (!constantTimeEquals(signature, sign(payload, secrets))) {
    return false;
  }
  try {
    const data = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf-8")
    ) as { sub?: string; exp?: number };
    return (
      data.sub === "admin" &&
      typeof data.exp === "number" &&
      data.exp > Math.floor(Date.now() / 1000)
    );
  } catch {
    return false;
  }
}

export function isAdminRequest(req: NextRequest): boolean {
  return verifyAdminSessionToken(req.cookies.get(ADMIN_COOKIE_NAME)?.value);
}

export function unauthorizedResponse(): NextResponse {
  return NextResponse.json(
    { success: false, message: "Unauthorized. Please sign in as admin." },
    { status: 401 }
  );
}

export function adminCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    secure: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}

// --- Best-effort login rate limiting (per instance, per client IP) ---

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_WINDOW_MS = 15 * 60 * 1000;
const failedAttempts = new Map<string, { count: number; firstAt: number }>();

function clientKey(req: NextRequest): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() || "unknown";
}

export function isLoginRateLimited(req: NextRequest): boolean {
  const entry = failedAttempts.get(clientKey(req));
  if (!entry) {
    return false;
  }
  if (Date.now() - entry.firstAt > LOCKOUT_WINDOW_MS) {
    failedAttempts.delete(clientKey(req));
    return false;
  }
  return entry.count >= MAX_FAILED_ATTEMPTS;
}

export function recordFailedLogin(req: NextRequest): void {
  const key = clientKey(req);
  const entry = failedAttempts.get(key);
  if (!entry || Date.now() - entry.firstAt > LOCKOUT_WINDOW_MS) {
    failedAttempts.set(key, { count: 1, firstAt: Date.now() });
  } else {
    entry.count += 1;
  }
}

export function clearFailedLogins(req: NextRequest): void {
  failedAttempts.delete(clientKey(req));
}
