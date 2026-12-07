"use client";

import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { BANK_NAME, CLUB_DAYS, PAY_NUMBER, PRICE_BDT } from "@/lib/academy";

export default function GuidePage() {
  const { save, toggleMute, writeError } = useSave();
  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <article className="doc">
        <p className="kicker">Documentation</p>
        <h1>GENZ CODERS guide</h1>
        <p className="lede">
          A short coding academy for children aged 6–12. Lessons are block programs. The critter does only what the blocks say.
        </p>
        <h2>Progress on this device</h2>
        <p>
          Stars and cleared lessons are stored only in this browser. If storage is full or blocked, a short message appears under the
          progress bar. Clearing the site data resets progress on that device.
        </p>
        <h2>For kids</h2>
        <ol className="doc-list">
          <li>Pick a critter on the home page. You can give them a name on the Learn page.</li>
          <li>Open a lesson. The meadow is a grid. Stars mark the goal.</li>
          <li>Tap blocks to add them. Press Run code. Reset puts the critter back; blocks stay.</li>
          <li>A finished lesson adds 3 stars once.</li>
        </ol>
        <h2>Membership</h2>
        <p>
          {PRICE_BDT} BDT per month, one child. Free lessons stay open. Club lessons open for {CLUB_DAYS} days after a recorded
          payment to {PAY_NUMBER} ({BANK_NAME} after messaging first).
        </p>
      </article>
    </Shell>
  );
}
