/**
 * `pg` parses connectionString after Pool options, so `sslmode=require` in a
 * Supabase URL replaces an explicitly configured SSL object. Strip only that
 * mode flag so the pool's existing TLS policy remains effective.
 */
export function normalizePostgresUrl(url: string): string {
  const parsed = new URL(url);
  parsed.searchParams.delete("sslmode");
  return parsed.toString();
}
