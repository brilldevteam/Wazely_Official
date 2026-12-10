import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

import { Client } from "pg";

import { loadEnv } from "./env";

/** Applies db/migrations/*.sql in order, once each, each inside a transaction. */
async function main() {
  loadEnv();
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set (put it in .env.local).");

  const client = new Client({
    connectionString: url,
    ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: true } : undefined,
  });
  await client.connect();
  try {
    await client.query(
      `CREATE TABLE IF NOT EXISTS schema_migrations (
         name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`,
    );
    const done = new Set(
      (await client.query<{ name: string }>(`SELECT name FROM schema_migrations`)).rows.map(
        (row) => row.name,
      ),
    );
    const dir = resolve(process.cwd(), "db/migrations");
    const files = readdirSync(dir).filter((name) => name.endsWith(".sql")).sort();

    let applied = 0;
    for (const file of files) {
      if (done.has(file)) continue;
      await client.query("BEGIN");
      try {
        await client.query(readFileSync(resolve(dir, file), "utf8"));
        await client.query(`INSERT INTO schema_migrations (name) VALUES ($1)`, [file]);
        await client.query("COMMIT");
        console.log(`applied ${file}`);
        applied++;
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      }
    }
    console.log(applied ? "Migrations done." : "Database is up to date.");
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error("Migration failed:", error instanceof Error ? error.message : error);
  process.exit(1);
});
