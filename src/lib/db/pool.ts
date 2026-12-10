import { Pool, type QueryResultRow } from "pg";

/**
 * One connection pool per server process (kept on globalThis so dev hot
 * reloads do not open a new pool each time). Every query in the app goes
 * through query() with $1, $2 placeholders: values are never concatenated
 * into SQL text.
 */
const globalForPool = globalThis as unknown as { wazelyPool?: Pool };

export const isDatabaseConfigured = Boolean(process.env.DATABASE_URL?.trim());

function createPool(): Pool {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
    statement_timeout: 10_000,
    // Set DATABASE_SSL=true for a database on another machine.
    ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: true } : undefined,
  });
  // A dropped idle connection must not crash the server.
  pool.on("error", (error) => console.error("[db] idle client error:", error.message));
  return pool;
}

function getPool(): Pool {
  if (!isDatabaseConfigured) {
    throw new Error("DATABASE_URL is not set.");
  }
  globalForPool.wazelyPool ??= createPool();
  return globalForPool.wazelyPool;
}

export async function query<T extends QueryResultRow>(
  text: string,
  values: readonly unknown[] = [],
): Promise<T[]> {
  const result = await getPool().query<T>(text, values as unknown[]);
  return result.rows;
}

/** PostgreSQL error code for a violated UNIQUE constraint. */
export function isUniqueViolation(error: unknown): boolean {
  return (error as { code?: string } | null)?.code === "23505";
}
