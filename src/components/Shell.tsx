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
  { href: "/games", label: "Games" },
  { href: "/learn", label: "Learn" },
  { href: "/tutorials", label: "Tutorials" },
  { href: "/problems", label: "Problems" },
  { href: "/resources", label: "Resources" },
  { href: "/games/creature-lab", label: "Create" },
  { href: "/guide", label: "Guide" },
  { href: "/plan", label: "Plan" },
  { href: "/about", label: "Studio" },
  { href: "/contact", label: "Contact" },
  { href: "/join", label: "Club" },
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
          <span className="star-pill" title="Stars earned">
            ★ {save.stars}
          </span>
          {onToggleMute && (
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleMute}
              aria-label={save.muted ? "Unmute sounds" : "Mute sounds"}
            >
              {save.muted ? "🔇" : "🔊"}
            </button>
          )}
        </div>
      </header>
      <div className="progress-strip">
        <ProgressTrack save={save} compact writeError={writeError} />
      </div>
      <main className="academy-main">{children}</main>
      <footer className="academy-foot">
        <p>
          Designed and built by{" "}
          <Link href="/about" className="text-btn">
            {SITE.author}
          </Link>
          , {SITE.role}.
        </p>
        <p>
          <a href={whatsappHref} rel="noopener noreferrer" className="text-btn">
            WhatsApp {SITE.whatsappDisplay}
          </a>
          {" · "}
          <a href={mailtoHref} className="text-btn">
            {SITE.email}
          </a>
        </p>
      </footer>
    </div>
  );
}
