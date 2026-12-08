"use client";

import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { SITE, mailtoHref, whatsappHref } from "@/lib/site";

export default function AboutPage() {
  const { save, toggleMute, writeError } = useSave();

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <article className="doc">
        <p className="kicker">Studio</p>
        <h1>{SITE.author}</h1>
        <p className="lede">
          {SITE.role} of GENZ CODERS. The product teaches sequencing, turns, loops, and debugging through a critter on a meadow —
          closer to a short coding club than an open remix studio like Scratch.
        </p>
        <ul className="plain-list">
          <li>
            Email:{" "}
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
        </ul>
        <p>
          Sourav builds automation products and small-business tools, and ships this academy so parents in Bangladesh can start
          coding at home without installing an IDE.
        </p>
        <p>
          <Link href="/contact" className="btn btn-teal">
            Contact the studio
          </Link>
        </p>
      </article>
    </Shell>
  );
}
