import { Pool, type QueryResultRow } from "pg";
import { normalizePostgresUrl } from "@/lib/postgres-url";

/**
 * Shared Postgres pool → Supabase (or any Postgres).
 * Server-only. Never import this file from a Client Component.
 *
 * Prefers DATABASE_URL; falls back to POSTGRES_URL / POSTGRES_PRISMA_URL
 * from the official Supabase ↔ Vercel integration.
 */
function resolveDatabaseUrl(): string | undefined {
  return (
    process.env.DATABASE_URL?.trim() ||
    process.env.POSTGRES_URL?.trim() ||
    process.env.POSTGRES_PRISMA_URL?.trim() ||
    undefined
  );
}

let pool: Pool | null = null;

export function getPool(): Pool {
  const url = resolveDatabaseUrl();
  if (!url) {
    throw new Error(
      "DATABASE_URL (or POSTGRES_URL) is not set. Add your Supabase connection string to the server environment.",
    );
  }
  if (!pool) {
    pool = new Pool({
      connectionString: normalizePostgresUrl(url),
      // Supabase pooler + serverless: keep connections short-lived
      max: 5,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 8_000,
      ssl: url.includes("localhost") ? undefined : { rejectUnauthorized: false },
    });
  }
  return pool;
}

export async function sql<T extends QueryResultRow = QueryResultRow>(
  strings: TemplateStringsArray,
  ...values: unknown[]
): Promise<T[]> {
  const text = strings.reduce((acc, part, i) => acc + part + (i < values.length ? `$${i + 1}` : ""), "");
  const result = await getPool().query<T>(text, values as unknown[]);
  return result.rows;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(resolveDatabaseUrl());
}
