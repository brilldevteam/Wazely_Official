import { createHash, randomBytes } from "node:crypto";

import { cookies, headers } from "next/headers";
import { cache } from "react";

import { query } from "@/lib/db/pool";

/**
 * Server-side sessions. The browser holds only a random 256-bit token in an
 * HttpOnly cookie; the database holds a SHA-256 of it. Logging out, changing
 * the password or disabling the user deletes the row, which ends the session
 * immediately (unlike a stateless token).
 */
const IS_PRODUCTION = process.env.NODE_ENV === "production";

/** "__Host-" makes browsers refuse the cookie unless it is Secure, host-only and Path=/. */
export const SESSION_COOKIE = IS_PRODUCTION ? "__Host-wazely_session" : "wazely_session";

const ABSOLUTE_LIFETIME_MS = 7 * 24 * 60 * 60 * 1000;
const IDLE_TIMEOUT_MS = 8 * 60 * 60 * 1000;
const TOUCH_INTERVAL_MS = 5 * 60 * 1000;

export type AdminUser = { id: string; email: string; name: string };

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

/**
 * Client address for throttling and audit. Behind the nginx proxy of
 * CloudPanel the real address arrives in X-Real-IP. Never used to grant access.
 */
export async function getClientIp(): Promise<string> {
  const list = await headers();
  const real = list.get("x-real-ip")?.trim();
  if (real) return real.slice(0, 64);
  const forwarded = list.get("x-forwarded-for");
  const last = forwarded?.split(",").at(-1)?.trim();
  return (last || "unknown").slice(0, 64);
}

export async function createSession(userId: string): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const list = await headers();
  const expires = new Date(Date.now() + ABSOLUTE_LIFETIME_MS);

  await query(
    `INSERT INTO admin_sessions (token_hash, user_id, expires_at, user_agent, ip)
     VALUES ($1, $2, $3, $4, $5)`,
    [
      hashToken(token),
      userId,
      expires,
      (list.get("user-agent") ?? "").slice(0, 300),
      await getClientIp(),
    ],
  );

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: IS_PRODUCTION,
    sameSite: "lax",
    path: "/",
    expires,
  });
}

type SessionRow = AdminUser & { token_hash: string; last_seen_at: Date };

async function readSession(): Promise<(AdminUser & { tokenHash: string }) | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  // Tokens we issue are 43 base64url characters; reject anything else early.
  if (!token || !/^[A-Za-z0-9_-]{43}$/.test(token)) return null;

  const tokenHash = hashToken(token);
  const rows = await query<SessionRow>(
    `SELECT u.id, u.email, u.name, s.token_hash, s.last_seen_at
       FROM admin_sessions s
       JOIN admin_users u ON u.id = s.user_id
      WHERE s.token_hash = $1
        AND s.expires_at > now()
        AND s.last_seen_at > now() - ($2 * interval '1 millisecond')
        AND u.disabled = false`,
    [tokenHash, IDLE_TIMEOUT_MS],
  );
  const row = rows[0];
  if (!row) return null;

  if (Date.now() - row.last_seen_at.getTime() > TOUCH_INTERVAL_MS) {
    await query(`UPDATE admin_sessions SET last_seen_at = now() WHERE token_hash = $1`, [
      tokenHash,
    ]);
  }
  return { id: row.id, email: row.email, name: row.name, tokenHash };
}

/** The signed-in admin for this request, or null. Cached for the request. */
export const getSession = cache(readSession);

/** Ends the current session (server row and cookie). */
export async function destroySession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) {
    await query(`DELETE FROM admin_sessions WHERE token_hash = $1`, [hashToken(token)]);
  }
  jar.delete(SESSION_COOKIE);
}

/** Signs the user out everywhere except the session that keeps the given hash. */
export async function destroyOtherSessions(
  userId: string,
  keepTokenHash: string,
): Promise<void> {
  await query(`DELETE FROM admin_sessions WHERE user_id = $1 AND token_hash <> $2`, [
    userId,
    keepTokenHash,
  ]);
}

/** Housekeeping, run opportunistically at sign-in. */
export async function purgeExpired(): Promise<void> {
  await query(`DELETE FROM admin_sessions WHERE expires_at < now()`);
  await query(`DELETE FROM login_attempts WHERE at < now() - interval '1 day'`);
}
