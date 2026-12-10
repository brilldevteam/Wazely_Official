import { Writable } from "node:stream";
import { createInterface } from "node:readline";

import { Client } from "pg";

import { hashPassword, validateNewPassword } from "../src/lib/auth/password";
import { loadEnv } from "./env";

/**
 * Creates (or resets the password of) an admin account. There is no public
 * sign-up on the website: this command, run on the server, is the only way to
 * add an admin. The password is typed hidden and never put on the command line.
 */
let muted = false;
const output = new Writable({
  write(chunk, _encoding, callback) {
    if (!muted) process.stdout.write(chunk);
    callback();
  },
});
const rl = createInterface({ input: process.stdin, output, terminal: Boolean(process.stdin.isTTY) });
const queued: string[] = [];
const waiting: ((line: string) => void)[] = [];
rl.on("line", (line) => {
  const next = waiting.shift();
  if (next) next(line);
  else queued.push(line);
});

function ask(question: string, hidden: boolean): Promise<string> {
  process.stdout.write(question);
  muted = hidden;
  return new Promise((resolve) => {
    const done = (line: string) => {
      muted = false;
      if (hidden) process.stdout.write("\n");
      resolve(line);
    };
    const ready = queued.shift();
    if (ready !== undefined) done(ready);
    else waiting.push(done);
  });
}

async function main() {
  loadEnv();
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set (put it in .env.local).");

  const email = (await ask("Admin email: ", false)).trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    throw new Error("That does not look like an email address.");
  }
  const name = (await ask("Display name: ", false)).trim().slice(0, 80) || email;
  const password = await ask("Password (min 12 characters, hidden): ", true);
  const repeat = await ask("Repeat password: ", true);
  if (password !== repeat) throw new Error("The passwords do not match.");
  const weak = validateNewPassword(password, email);
  if (weak) throw new Error(weak);

  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: true } : undefined,
  });
  await client.connect();
  try {
    const hash = await hashPassword(password);
    const result = await client.query<{ id: string; inserted: boolean }>(
      `INSERT INTO admin_users (email, name, password_hash) VALUES ($1, $2, $3)
       ON CONFLICT (email) DO UPDATE
         SET password_hash = EXCLUDED.password_hash, name = EXCLUDED.name,
             disabled = false, password_changed_at = now()
       RETURNING id, (xmax = 0) AS inserted`,
      [email, name, hash],
    );
    // A reset signs the account out everywhere.
    await client.query(`DELETE FROM admin_sessions WHERE user_id = $1`, [result.rows[0].id]);
    console.log(result.rows[0].inserted ? `Admin ${email} created.` : `Password for ${email} reset.`);
  } finally {
    await client.end();
  }
}

main()
  .then(() => rl.close())
  .catch((error) => {
    rl.close();
    console.error("Failed:", error instanceof Error ? error.message : error);
    process.exit(1);
  });
