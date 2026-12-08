"use client";

import { useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { SITE, mailtoHref, whatsappHref } from "@/lib/site";

const KEY = "genz-coders-parent-messages-v1";

type LocalMessage = {
  parentName: string;
  replyEmail: string;
  body: string;
  createdAt: string;
};

export default function ContactPage() {
  const { save, toggleMute, writeError } = useSave();
  const [parentName, setParentName] = useState("");
  const [replyEmail, setReplyEmail] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setOk("");
    const name = parentName.trim().slice(0, 80);
    const email = replyEmail.trim().toLowerCase().slice(0, 120);
    const text = body.replace(/<[^>]*>/g, "").trim().slice(0, 2000);
    if (name.length < 2) {
      setError("Please add a parent name.");
      return;
    }
    if (!/^[\s\S]*@[^\s@]+\.[^\s@]+$/.test(email) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please add a real reply email.");
      return;
    }
    if (text.length < 8) {
      setError("Please write at least a short sentence.");
      return;
    }
    const msg: LocalMessage = {
      parentName: name,
      replyEmail: email,
      body: text,
      createdAt: new Date().toISOString(),
    };
    try {
      const prev = JSON.parse(localStorage.getItem(KEY) || "[]") as LocalMessage[];
      const next = Array.isArray(prev) ? [...prev, msg].slice(-20) : [msg];
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* still open mail */
    }
    const subject = encodeURIComponent(`GENZ CODERS — message from ${name}`);
    const mailBody = encodeURIComponent(
      `Parent: ${name}\nReply email: ${email}\n\n${text}\n\n— sent from genz-coders contact form`,
    );
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${mailBody}`;
    setOk(`Your message is ready in your email app for ${SITE.email}. You can also WhatsApp the studio.`);
    setBody("");
  }

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <article className="doc">
        <p className="kicker">Parents</p>
        <h1>Write to the studio</h1>
        <p className="lede">
          Messages go to <strong>{SITE.email}</strong>. The form opens your mail app with a filled draft. You can also reach{" "}
          {SITE.author} on WhatsApp.
        </p>
        <form className="pay-form card-panel" onSubmit={onSubmit}>
          <label>
            Parent name
            <input value={parentName} onChange={(e) => setParentName(e.target.value)} required maxLength={80} autoComplete="name" />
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
            <textarea value={body} onChange={(e) => setBody(e.target.value)} required minLength={8} maxLength={2000} rows={5} />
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
          <button type="submit" className="btn btn-teal">
            Open email to {SITE.email}
          </button>
        </form>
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
            <Link href="/about" className="text-btn">
              About the studio
            </Link>
          </li>
        </ul>
      </article>
    </Shell>
  );
}
