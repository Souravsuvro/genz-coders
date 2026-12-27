"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Save } from "@/lib/academy";
import { CritterMark } from "@/components/Critter";
import { ProgressTrack } from "@/components/ProgressTrack";
import { authClient } from "@/lib/auth-client";
import { SITE, mailtoHref, whatsappHref } from "@/lib/site";

const PRIMARY = [
  { href: "/play", label: "Play" },
  { href: "/make", label: "Make" },
  { href: "/puzzles", label: "Puzzles" },
  { href: "/games", label: "Games" },
  { href: "/tutorials", label: "Lessons" },
  { href: "/learn", label: "Missions" },
] as const;

const SECONDARY = [
  { href: "/join", label: "Club" },
  { href: "/guide", label: "Guide" },
  { href: "/about", label: "Studio" },
  { href: "/contact", label: "Contact" },
] as const;

function isActive(path: string, href: string) {
  return path === href || path.startsWith(`${href}/`);
}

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
  const path = usePathname() || "/";
  const { data: session } = authClient.useSession();

  return (
    <div className="academy">
      <header className="site-header">
        <div className="site-header-inner">
          <Link href="/" className="brand brand-rich" aria-label={`${SITE.name} home`}>
            <span className="brand-mark" aria-hidden>
              <CritterMark id={save.critter} size="sm" />
            </span>
            <span className="brand-text">
              <span className="brand-name">{SITE.name}</span>
              <span className="brand-tag">Play · Make · Learn</span>
            </span>
          </Link>
          <nav className="site-nav-primary" aria-label="Primary">
            {PRIMARY.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={isActive(path, item.href) ? "nav-chip is-on" : "nav-chip"}
                aria-current={isActive(path, item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="site-header-tools">
            <span className="star-pill" title="Stars earned">★ {save.stars}</span>
            {onToggleMute ? (
              <button type="button" className="icon-btn" onClick={onToggleMute} aria-label={save.muted ? "Unmute sounds" : "Mute sounds"}>
                {save.muted ? "🔇" : "🔊"}
              </button>
            ) : null}
            <Link href="/login" className={isActive(path, "/login") ? "nav-chip is-on" : "nav-chip nav-chip-soft"}>
              {session?.user ? "Account" : "Sign in"}
            </Link>
          </div>
        </div>
        <nav className="site-nav-secondary" aria-label="More">
          {SECONDARY.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={isActive(path, item.href) ? "nav-link-mini is-on" : "nav-link-mini"}
              aria-current={isActive(path, item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      <div className="progress-strip">
        <ProgressTrack save={save} compact writeError={writeError} />
      </div>
      <main className="academy-main">{children}</main>
      <footer className="site-footer">
        <div className="site-footer-grid">
          <div className="site-footer-brand">
            <p className="footer-kicker">{SITE.name}</p>
            <p className="footer-lede">
              A meadow of coding play for ages 6–12. Stories, puzzles, makers, and missions.
            </p>
          </div>
          <div>
            <p className="footer-kicker">Explore</p>
            <ul className="footer-list">
              <li><Link href="/play">Play Meadow</Link></li>
              <li><Link href="/make">Maker desk</Link></li>
              <li><Link href="/games">Games</Link></li>
              <li><Link href="/tutorials">Lessons</Link></li>
              <li><Link href="/learn">Missions</Link></li>
              <li><Link href="/puzzles">Puzzles</Link></li>
            </ul>
          </div>
          <div>
            <p className="footer-kicker">Parents</p>
            <ul className="footer-list">
              <li><Link href="/join">Club membership</Link></li>
              <li><Link href="/guide">Parent guide</Link></li>
              <li><Link href="/about">About the studio</Link></li>
              <li><Link href="/contact">Contact form</Link></li>
              <li><Link href="/login">Parent sign in</Link></li>
            </ul>
          </div>
          <div>
            <p className="footer-kicker">Studio</p>
            <p className="footer-meta">
              Designed and built by <strong>{SITE.author}</strong>
              <br />
              {SITE.role}
            </p>
            <p className="footer-meta">
              <a href={mailtoHref}>{SITE.email}</a>
              <br />
              <a href={whatsappHref} rel="noopener noreferrer">WhatsApp {SITE.whatsappDisplay}</a>
            </p>
          </div>
        </div>
        <p className="footer-legal">
          © {new Date().getFullYear()} {SITE.name}. Original meadow characters — not affiliated with Scratch or other third-party brands.
        </p>
      </footer>
    </div>
  );
}
