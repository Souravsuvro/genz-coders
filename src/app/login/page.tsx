"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { SITE } from "@/lib/site";

type Mode = "in" | "up" | "forgot";

export default function LoginPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [mode, setMode] = useState<Mode>("in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [note, setNote] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setNote("");
    setBusy(true);
    try {
      if (mode === "up") {
        const { error: err } = await authClient.signUp.email({
          name: name.trim() || "Parent",
          email: email.trim(),
          password,
          callbackURL: "/",
        });
        if (err) throw new Error(err.message || "Could not create the account.");
        setNote("Account created. You are signed in.");
        router.refresh();
        router.push("/contact");
      } else if (mode === "in") {
        const { error: err } = await authClient.signIn.email({
          email: email.trim(),
          password,
          callbackURL: "/",
        });
        if (err) throw new Error(err.message || "Email or password did not match.");
        setNote("Signed in.");
        router.refresh();
        router.push("/");
      } else {
        // Password reset needs a mail provider (Resend free tier). Request is accepted when configured.
        const client = authClient as typeof authClient & {
          forgetPassword?: (input: { email: string; redirectTo: string }) => Promise<{ error?: { message?: string } | null }>;
          requestPasswordReset?: (input: {
            email: string;
            redirectTo: string;
          }) => Promise<{ error?: { message?: string } | null }>;
        };
        const fn = client.forgetPassword ?? client.requestPasswordReset;
        if (!fn) {
          setNote(
            `Password reset email is not wired yet. Write to ${SITE.email} from Contact, or create a new account.`,
          );
          return;
        }
        const { error: err } = await fn({
          email: email.trim(),
          redirectTo: `${window.location.origin}/login`,
        });
        if (err) {
          setNote(
            `${err.message || "Reset email is not configured yet."} Use Contact, or sign up again if this is a practice account.`,
          );
          return;
        }
        setNote("If that email has an account, a reset was requested. Mail delivery needs a free Resend key when you want real reset links.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  async function onSignOut() {
    setBusy(true);
    await authClient.signOut();
    router.refresh();
    setBusy(false);
  }

  return (
    <main className="auth-page">
      <div className="auth-card card-panel">
        <p className="kicker">Parent account</p>
        <h1>{mode === "up" ? "Create an account" : mode === "forgot" ? "Forgot password" : "Sign in"}</h1>
        <p className="muted">
          Accounts are stored in Supabase Postgres via Better Auth. Kids can still play free lessons without an account. Parent
          messages and future cloud stars need a signed-in parent.
        </p>

        {isPending ? (
          <p className="muted">Checking session…</p>
        ) : session?.user ? (
          <div className="auth-user-block">
            <p>
              Signed in as <strong>{session.user.email}</strong>
              {session.user.name ? ` (${session.user.name})` : ""}
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="btn btn-teal">
                Contact studio
              </Link>
              <button type="button" className="btn btn-quiet" onClick={() => void onSignOut()} disabled={busy}>
                Sign out
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="auth-tabs" role="tablist">
              <button type="button" className={mode === "in" ? "text-btn is-on" : "text-btn"} onClick={() => setMode("in")}>
                Sign in
              </button>
              <button type="button" className={mode === "up" ? "text-btn is-on" : "text-btn"} onClick={() => setMode("up")}>
                Sign up
              </button>
              <button
                type="button"
                className={mode === "forgot" ? "text-btn is-on" : "text-btn"}
                onClick={() => setMode("forgot")}
              >
                Forgot password
              </button>
            </div>
            <form className="pay-form" onSubmit={(e) => void onSubmit(e)}>
              {mode === "up" && (
                <label>
                  Your name
                  <input value={name} onChange={(e) => setName(e.target.value)} maxLength={80} autoComplete="name" />
                </label>
              )}
              <label>
                Email
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  maxLength={120}
                  autoComplete="email"
                />
              </label>
              {mode !== "forgot" && (
                <label>
                  Password
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={8}
                    autoComplete={mode === "up" ? "new-password" : "current-password"}
                  />
                </label>
              )}
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
              {note && (
                <p className="form-ok" role="status">
                  {note}
                </p>
              )}
              <button type="submit" className="btn btn-teal" disabled={busy}>
                {busy
                  ? "Please wait…"
                  : mode === "up"
                    ? "Create account"
                    : mode === "forgot"
                      ? "Request reset"
                      : "Sign in"}
              </button>
            </form>
          </>
        )}

        <p className="fine">
          <Link href="/" className="text-btn">
            ← Back home
          </Link>
        </p>
      </div>
    </main>
  );
}
