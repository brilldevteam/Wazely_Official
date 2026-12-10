import { existsSync } from "node:fs";
import { resolve } from "node:path";

import EmbeddedPostgres from "embedded-postgres";

/**
 * LOCAL DEVELOPMENT ONLY: starts a real PostgreSQL on port 5433 with data kept
 * in .local-db/, so no Docker or installer is needed. Production uses the
 * PostgreSQL server on the VPS instead.
 */
const dir = resolve(process.cwd(), ".local-db");
const pg = new EmbeddedPostgres({
  databaseDir: dir,
  user: "wazely",
  password: "wazely_local_only",
  port: 5433,
  persistent: true,
  // UTF-8 is required for Arabic posts (the Windows default is WIN1252).
  initdbFlags: ["--encoding=UTF8", "--locale=C"],
});

async function main() {
  if (!existsSync(resolve(dir, "PG_VERSION"))) await pg.initialise();
  await pg.start();
  try {
    await pg.createDatabase("wazely");
  } catch {
    // already exists
  }
  console.log(
    "\nLocal database running.\nDATABASE_URL=postgresql://wazely:wazely_local_only@localhost:5433/wazely\nPress Ctrl+C to stop.\n",
  );
  const stop = async () => {
    await pg.stop();
    process.exit(0);
  };
  process.on("SIGINT", stop);
  process.on("SIGTERM", stop);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
