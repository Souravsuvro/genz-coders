import { describe, expect, it } from "vitest";
import { normalizePostgresUrl } from "@/lib/postgres-url";

describe("normalizePostgresUrl", () => {
  it("removes sslmode so the pool's own TLS policy stays in effect", () => {
    const out = normalizePostgresUrl("postgresql://u:p@db.example.com:5432/postgres?sslmode=require");
    expect(new URL(out).searchParams.has("sslmode")).toBe(false);
  });

  it("keeps other query parameters and the rest of the URL", () => {
    const out = new URL(
      normalizePostgresUrl("postgresql://u:p@db.example.com:5432/postgres?sslmode=require&pgbouncer=true"),
    );
    expect(out.searchParams.get("pgbouncer")).toBe("true");
    expect(out.hostname).toBe("db.example.com");
    expect(out.port).toBe("5432");
    expect(out.pathname).toBe("/postgres");
    expect(out.username).toBe("u");
  });

  it("leaves a URL without sslmode unchanged", () => {
    const url = "postgresql://u:p@localhost:5432/postgres";
    expect(normalizePostgresUrl(url)).toBe(url);
  });

  it("throws on a value that is not a URL", () => {
    expect(() => normalizePostgresUrl("not a url")).toThrow();
  });
});
