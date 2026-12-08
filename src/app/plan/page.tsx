"use client";

import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { SITE } from "@/lib/site";

const NOW = [
  "16 meadow lessons (free fundamentals + club loops) for ages 6–8, 8–10, and 10–12",
  "Three free creative games: Pattern Echo, Fix the Bug, Path Puzzle",
  "Visual progress track and localStorage stars with error handling",
  "Parent guide, membership (499 BDT via bKash / Nagad / Eastern Bank), and answer keys",
  "Studio bio for Sourav Sarker Suvra with WhatsApp and contact form to souravsuvra007@gmail.com",
  "SEO metadata, robots.txt, sitemap, and security headers",
  "Mobile-friendly nav and polished home / learn UX",
];

const LATER = [
  "Database parent accounts (sign-up, sign-in, forgot password) and cloud-synced stars",
  "Outbound email so contact and password-reset messages leave the browser automatically",
  "Sprite stage, costumes, backdrops, and a paint editor (Scratch-like creative surface)",
  "Events, sensing, variables, broadcasts, and clones",
  "Catch, maze, quiz, and story project types with remix / See inside",
  "Classroom codes for teachers and a moderated gallery",
  "Picture blocks for ages 5–7 (ScratchJr-style)",
  "Admin inbox for parent messages without opening mail clients",
];

export default function PlanPage() {
  const { save, toggleMute, writeError } = useSave();

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <article className="doc">
        <p className="kicker">Roadmap</p>
        <h1>Doing now and later</h1>
        <p className="lede">
          Compared with{" "}
          <a href="https://scratch.mit.edu" rel="noopener noreferrer">
            Scratch
          </a>{" "}
          (MIT Media Lab), GENZ CODERS is a guided coding club for ages 6–12 — not an open remix studio. The gap is real; this
          list is the honest build order.
        </p>

        <h2>Weaknesses versus Scratch</h2>
        <div className="table-wrap">
          <table className="doc-table">
            <thead>
              <tr>
                <th>Gap</th>
                <th>Scratch</th>
                <th>GENZ CODERS today</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Creative surface</td>
                <td>Sprites, costumes, backdrops, paint</td>
                <td>One critter on a fixed meadow grid + three mini-games</td>
              </tr>
              <tr>
                <td>Language</td>
                <td>Motion, looks, sound, events, sensing, variables, clones</td>
                <td>Move, turn, collect, repeat</td>
              </tr>
              <tr>
                <td>Projects</td>
                <td>Open-ended games, quizzes, stories</td>
                <td>Guided star-collection lessons</td>
              </tr>
              <tr>
                <td>Community</td>
                <td>Share, See inside, Remix</td>
                <td>No public gallery</td>
              </tr>
              <tr>
                <td>Accounts</td>
                <td>Cloud projects</td>
                <td>Stars live in this browser (cloud auth is planned)</td>
              </tr>
              <tr>
                <td>Teachers</td>
                <td>Classrooms and studios</td>
                <td>Parent guide and club receipt only</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Doing now</h2>
        <ul className="plain-list">
          {NOW.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2>Need for future</h2>
        <ul className="plain-list">
          {LATER.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <p className="fine">
          Author: {SITE.author} · {SITE.email} · WhatsApp {SITE.whatsappDisplay}
        </p>
        <p>
          <Link href="/guide" className="text-btn">
            Parent guide
          </Link>
          {" · "}
          <Link href="/contact" className="text-btn">
            Contact
          </Link>
        </p>
      </article>
    </Shell>
  );
}
