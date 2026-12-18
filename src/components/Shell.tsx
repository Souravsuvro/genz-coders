"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Save } from "@/lib/academy";
import { CritterMark } from "@/components/Critter";
import { ProgressTrack } from "@/components/ProgressTrack";
import { authClient } from "@/lib/auth-client";
import { SITE, mailtoHref, whatsappHref } from "@/lib/site";

const LINKS = [
  { href: "/play", label: "Play" },
  { href: "/puzzles", label: "Puzzles" },
  { href: "/games", label: "Games" },
  { href: "/tutorials", label: "Lessons" },
  { href: "/learn", label: "Missions" },
  { href: "/join", label: "Club" },
  { href: "/guide", label: "Guide" },
  { href: "/about", label: "Studio" },
  { href: "/contact", label: "Contact" },
] as const;

export function Shell({
  save,
  onToggleMute,
  writeError = null,
  children,
}: {
  save: Save;
  onToggleMute?: () => void;
  writeError?: string | null;
  children: ReactNode;
}) {
  const path = usePathname();
  const { data: session } = authClient.useSession();

  return (
    <div className="academy">
      <header className="academy-bar">
        <Link href="/" className="brand">
          <CritterMark id={save.critter} size="sm" />
          <span>GENZ CODERS</span>
        </Link>
        <nav className="academy-nav" aria-label="Main">
          {LINKS.map((item) => {
            const on = path === item.href || path.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={on ? "nav-link is-on" : "nav-link"}
                aria-current={on ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <Link href="/login" className={path === "/login" ? "nav-link is-on" : "nav-link"}>
            {session?.user ? "Account" : "Sign in"}
          </Link>
        </nav>
        <div className="bar-meta">
          <span className="star-pill" title="Stars earned">★ {save.stars}</span>
          {onToggleMute && (
            <button type="button" className="icon-btn" onClick={onToggleMute} aria-label={save.muted ? "Unmute sounds" : "Mute sounds"}>
              {save.muted ? "🔇" : "🔊"}
            </button>
          )}
        </div>
      </header>
      {writeError ? <p className="form-error" style={{ padding: "0 1rem" }}>{writeError}</p> : null}
      <ProgressTrack save={save} />
      <main className="academy-main">{children}</main>
      <footer className="academy-foot">
        <p>{SITE.name} · {SITE.author}</p>
        <p>
          <a href={mailtoHref}>{SITE.email}</a> · <a href={whatsappHref}>WhatsApp {SITE.whatsappDisplay}</a>
        </p>
      </footer>
    </div>
  );
}
