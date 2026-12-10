import { query } from "@/lib/db/pool";

/**
 * Brute-force protection, stored in PostgreSQL so it survives restarts and
 * works across server copies. Two counters of FAILED sign-ins in a 15 minute
 * window: one per source address and one per email. A successful sign-in
 * clears the email counter.
 */
const WINDOW = "15 minutes";
const MAX_FAILURES_PER_IP = 8;
const MAX_FAILURES_PER_EMAIL = 20;

const ipBucket = (ip: string) => `ip:${ip}`;
const emailBucket = (email: string) => `email:${email}`;

async function countFailures(bucket: string): Promise<number> {
  const rows = await query<{ count: string }>(
    `SELECT count(*) FROM login_attempts
      WHERE bucket = $1 AND at > now() - interval '${WINDOW}'`,
    [bucket],
  );
  return Number(rows[0]?.count ?? 0);
}

export async function isLoginBlocked(email: string, ip: string): Promise<boolean> {
  const [byIp, byEmail] = await Promise.all([
    countFailures(ipBucket(ip)),
    countFailures(emailBucket(email)),
  ]);
  return byIp >= MAX_FAILURES_PER_IP || byEmail >= MAX_FAILURES_PER_EMAIL;
}

export async function recordLoginFailure(email: string, ip: string): Promise<void> {
  await query(`INSERT INTO login_attempts (bucket) VALUES ($1), ($2)`, [
    ipBucket(ip),
    emailBucket(email),
  ]);
}

export async function clearEmailFailures(email: string): Promise<void> {
  await query(`DELETE FROM login_attempts WHERE bucket = $1`, [emailBucket(email)]);
}
