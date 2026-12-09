import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { Pool } from "pg";
import { normalizePostgresUrl } from "@/lib/postgres-url";

/**
 * Better Auth → Supabase Postgres.
 * Tables: user, session, account, verification (see supabase/migrations/).
 *
 * Prefers DATABASE_URL; falls back to POSTGRES_URL from the Supabase ↔ Vercel integration.
 */
function resolveDatabaseUrl(): string | undefined {
  return (
    process.env.DATABASE_URL?.trim() ||
    process.env.POSTGRES_URL?.trim() ||
    process.env.POSTGRES_PRISMA_URL?.trim() ||
    undefined
  );
}

function createPool() {
  const url = resolveDatabaseUrl();
  if (!url) {
    // Build / typecheck without env still needs a constructible module.
    // Runtime requests that hit auth will fail clearly when URL is missing.
    return new Pool({ connectionString: "postgresql://invalid:invalid@127.0.0.1:1/invalid" });
  }
  return new Pool({
    connectionString: normalizePostgresUrl(url),
    max: 5,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 8_000,
    ssl: url.includes("localhost") ? undefined : { rejectUnauthorized: false },
  });
}

export const auth = betterAuth({
  database: createPool(),
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  user: {
    fields: {
      emailVerified: "email_verified",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30, // 30 days
    updateAge: 60 * 60 * 24,
    fields: {
      expiresAt: "expires_at",
      createdAt: "created_at",
      updatedAt: "updated_at",
      ipAddress: "ip_address",
      userAgent: "user_agent",
      userId: "user_id",
    },
  },
  account: {
    fields: {
      accountId: "account_id",
      providerId: "provider_id",
      userId: "user_id",
      accessToken: "access_token",
      refreshToken: "refresh_token",
      idToken: "id_token",
      accessTokenExpiresAt: "access_token_expires_at",
      refreshTokenExpiresAt: "refresh_token_expires_at",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  verification: {
    fields: {
      expiresAt: "expires_at",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    // Real reset email needs a mail provider (Resend free tier). UI still accepts the request.
  },
  trustedOrigins: [
    process.env.BETTER_AUTH_URL || "http://localhost:3000",
    process.env.NEXT_PUBLIC_APP_URL || "",
    "https://genz-coders.vercel.app",
  ].filter(Boolean),
  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
