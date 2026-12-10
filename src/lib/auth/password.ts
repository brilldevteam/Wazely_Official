import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

/**
 * Password hashing with scrypt (built into Node, so no native add-on to
 * compile on the server). Parameters follow the OWASP minimum for scrypt:
 * N=2^17, r=8, p=1, with a unique random salt per password.
 *
 * Stored format:  scrypt$N$r$p$<salt base64>$<hash base64>
 */
const N = 2 ** 17;
const R = 8;
const P = 1;
const KEY_LENGTH = 64;
const MAX_MEMORY = 256 * 1024 * 1024;

export const PASSWORD_MIN_LENGTH = 12;
export const PASSWORD_MAX_LENGTH = 128;

function derive(
  password: string,
  salt: Buffer,
  n: number,
  r: number,
  p: number,
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(
      password.normalize("NFKC"),
      salt,
      KEY_LENGTH,
      { N: n, r, p, maxmem: MAX_MEMORY },
      (error, key) => (error ? reject(error) : resolve(key)),
    );
  });
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await derive(password, salt, N, R, P);
  return `scrypt$${N}$${R}$${P}$${salt.toString("base64")}$${key.toString("base64")}`;
}

export async function verifyPassword(
  password: string,
  stored: string,
): Promise<boolean> {
  const parts = stored.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const [, n, r, p, saltB64, hashB64] = parts;
  const params = [Number(n), Number(r), Number(p)];
  // Refuse absurd parameters from a corrupted or tampered row.
  if (!params.every((value) => Number.isInteger(value) && value > 0)) return false;
  if (params[0] > 2 ** 20 || params[1] > 16 || params[2] > 4) return false;

  try {
    const expected = Buffer.from(hashB64, "base64");
    const actual = await derive(
      password,
      Buffer.from(saltB64, "base64"),
      params[0],
      params[1],
      params[2],
    );
    return expected.length === actual.length && timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

let dummyHash: Promise<string> | undefined;

/**
 * Verified against when the email does not exist, so a login for an unknown
 * email takes as long as one for a real account.
 */
export function getDummyHash(): Promise<string> {
  dummyHash ??= hashPassword(randomBytes(16).toString("hex"));
  return dummyHash;
}

/** Returns an error message, or null when the password is acceptable. */
export function validateNewPassword(
  password: string,
  email: string,
): string | null {
  if (password.length < PASSWORD_MIN_LENGTH) {
    return `Use at least ${PASSWORD_MIN_LENGTH} characters.`;
  }
  if (password.length > PASSWORD_MAX_LENGTH) {
    return `Use at most ${PASSWORD_MAX_LENGTH} characters.`;
  }
  if (new Set(password).size < 5) {
    return "Use a more varied password (a passphrase of several words works well).";
  }
  const lower = password.toLowerCase();
  const localPart = email.split("@")[0]?.toLowerCase() ?? "";
  if (lower.includes("wazely") || (localPart.length >= 4 && lower.includes(localPart))) {
    return "The password must not contain the company name or your email name.";
  }
  if (/^(password|qwerty|12345|letmein|admin)/.test(lower)) {
    return "That password is too common.";
  }
  return null;
}
