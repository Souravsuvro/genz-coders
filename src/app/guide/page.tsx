"use client";

import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { BANK_NAME, CLUB_DAYS, PAY_NUMBER, PRICE_BDT } from "@/lib/academy";

const MAP = [
  { href: "/play", title: "Play Meadow", body: "Funny story packs, snack brains, help-a-pal quests, and a simple art pad." },
  { href: "/make", title: "Maker desk", body: "Write a short hop program, run it on a grid, and repair a broken picnic." },
  { href: "/puzzles", title: "Visual puzzles", body: "100 creative puzzles. First 20 free; the rest unlock with Club." },
  { href: "/games", title: "Games", body: "Always-free runners plus a 100-card pack. Twenty free; Club opens the rest." },
  { href: "/tutorials", title: "Lessons", body: "Studio guides plus 100 short check-lessons. Twenty free; Club opens the full set." },
  { href: "/learn", title: "Missions", body: "Block paths on the meadow grid. Free missions stay open; Club missions need a receipt." },
] as const;

export default function GuidePage() {
  const { save, toggleMute, writeError } = useSave();
  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <article className="doc">
        <p className="kicker">Parent & kid guide</p>
        <h1>How GENZ CODERS works</h1>
        <p className="lede">
          A play-first coding meadow for ages 6–12. Kids open stories and games; coding ideas hide inside. Parents keep stars with an account and open Club content with a monthly receipt.
        </p>
        <h2>Map of the product</h2>
        <div className="guide-cards">
          {MAP.map((item) => (
            <Link key={item.href} href={item.href} className="guide-card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </Link>
          ))}
        </div>
        <h2>For kids</h2>
        <ol className="doc-list">
          <li>Start in Play Meadow or Maker desk — no long login needed.</li>
          <li>Pick a free puzzle or game card. Tap an answer; wrong answers can be tried again.</li>
          <li>On Maker, add hops and turns, press Run, watch the fox. Fix the picnic if a step is wrong.</li>
          <li>Missions use blocks on a grid. A clear awards stars once.</li>
        </ol>
        <h2>Progress on this device</h2>
        <p>
          Stars and clears live in this browser. Parent accounts can sync cloud progress when signed in. Clearing site data resets the local save.
        </p>
        <h2>Membership</h2>
        <p>
          {PRICE_BDT} BDT per month, one child. Free packs stay open. Club content opens for {CLUB_DAYS} days after a recorded payment to {PAY_NUMBER} ({BANK_NAME} after messaging first).
        </p>
        <h2>Safety & design</h2>
        <p>
          No social feed, no public remix gallery yet. Contact messages go to the studio inbox for parents. Characters and stories are original to GENZ CODERS.
        </p>
        <div className="hero-actions">
          <Link href="/play" className="btn btn-gold">Open Play Meadow</Link>
          <Link href="/join" className="btn btn-quiet">Club details</Link>
          <Link href="/contact" className="btn btn-quiet">Message studio</Link>
        </div>
      </article>
    </Shell>
  );
}
