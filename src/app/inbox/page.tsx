"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { authClient } from "@/lib/auth-client";
import { SITE } from "@/lib/site";

type Message = {
  id: number;
  parent_name: string;
  reply_email: string;
  body: string;
  created_at: string;
};

export default function InboxPage() {
  const { save, toggleMute, writeError } = useSave();
  const { data: session, isPending } = authClient.useSession();
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/messages");
      const data = (await res.json()) as { messages?: Message[]; error?: string };
      if (!res.ok) throw new Error(data.error || "Could not load inbox.");
      setMessages(data.messages || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load inbox.");
      setMessages([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (session?.user?.email?.toLowerCase() === SITE.email.toLowerCase()) {
      void load();
    }
  }, [session?.user?.email, load]);

  const isStudio =
    !!session?.user?.email && session.user.email.toLowerCase() === SITE.email.toLowerCase();

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <article className="doc">
        <p className="kicker">Studio</p>
        <h1>Parent inbox</h1>
        <p className="lede">
          Free server storage in Supabase table <code>parent_messages</code>. Sign in with{" "}
          <strong>{SITE.email}</strong> to read messages here, or open the Supabase Table Editor.
        </p>

        {isPending ? (
          <p className="muted">Checking session…</p>
        ) : !session?.user ? (
          <Link href="/login" className="btn btn-teal">
            Sign in
          </Link>
        ) : !isStudio ? (
          <p className="form-error" role="status">
            This page is only for the studio account ({SITE.email}). You are signed in as {session.user.email}.
          </p>
        ) : (
          <>
            <div className="hero-actions">
              <button type="button" className="btn btn-quiet" onClick={() => void load()} disabled={loading}>
                {loading ? "Loading…" : "Refresh"}
              </button>
            </div>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            {!loading && messages.length === 0 && !error && (
              <p className="muted">No messages yet. Parents send from /contact after signing in.</p>
            )}
            <ul className="inbox-list">
              {messages.map((m) => (
                <li key={m.id} className="card-panel inbox-item">
                  <p className="kicker">{new Date(m.created_at).toLocaleString()}</p>
                  <p>
                    <strong>{m.parent_name}</strong> ·{" "}
                    <a href={`mailto:${m.reply_email}`} className="text-btn">
                      {m.reply_email}
                    </a>
                  </p>
                  <p>{m.body}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </article>
    </Shell>
  );
}
