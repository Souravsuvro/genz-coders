"use client";

import { useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { authClient } from "@/lib/auth-client";
import { SITE, mailtoHref, whatsappHref } from "@/lib/site";

export default function ContactPage() {
  const { save, toggleMute, writeError } = useSave();
  const { data: session, isPending } = authClient.useSession();
  const [parentName, setParentName] = useState("");
  const [replyEmail, setReplyEmail] = useState("");
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setOk("");
    setBusy(true);
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ parentName, replyEmail, body }),
      });
      const data = (await res.json()) as { error?: string; inbox?: string; ok?: boolean };
      if (!res.ok) {
        throw new Error(data.error || "Could not send.");
      }
      setOk(
        `Saved in the studio inbox (${data.inbox || SITE.email}). Sourav reads messages from Supabase — no paid email service required.`,
      );
      setBody("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send. Try the email link below.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <article className="doc">
        <p className="kicker">Parents</p>
        <h1>Write to the studio</h1>
        <p className="lede">
          Messages are stored for free in Supabase Postgres and addressed to <strong>{SITE.email}</strong>. Sign in first so each
          note is tied to your account and not world-writable.
        </p>

        {isPending ? (
          <p className="muted">Checking your account…</p>
        ) : !session?.user ? (
          <p>
            <Link href="/login" className="btn btn-teal">
              Sign in to send a message
            </Link>
          </p>
        ) : (
          <form className="pay-form card-panel" onSubmit={(e) => void onSubmit(e)}>
            <p className="fine">
              Signed in as <strong>{session.user.email}</strong>
            </p>
            <label>
              Parent name
              <input
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                required
                maxLength={80}
                autoComplete="name"
              />
            </label>
            <label>
              Reply email
              <input
                type="email"
                value={replyEmail}
                onChange={(e) => setReplyEmail(e.target.value)}
                required
                maxLength={120}
                autoComplete="email"
              />
            </label>
            <label>
              Message
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                required
                minLength={8}
                maxLength={2000}
                rows={5}
              />
            </label>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            {ok && (
              <p className="form-ok" role="status">
                {ok}
              </p>
            )}
            <button type="submit" className="btn btn-teal" disabled={busy}>
              {busy ? "Saving…" : "Save to studio inbox"}
            </button>
          </form>
        )}

        <ul className="plain-list">
          <li>
            Direct email:{" "}
            <a href={mailtoHref} className="text-btn">
              {SITE.email}
            </a>
          </li>
          <li>
            WhatsApp:{" "}
            <a href={whatsappHref} rel="noopener noreferrer" className="text-btn">
              {SITE.whatsappDisplay}
            </a>
          </li>
          <li>
            Studio account can open{" "}
            <Link href="/inbox" className="text-btn">
              /inbox
            </Link>{" "}
            or the Supabase Table Editor
          </li>
        </ul>
      </article>
    </Shell>
  );
}
