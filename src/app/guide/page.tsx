"use client";

import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { BANK_NAME, CLUB_DAYS, PAY_NUMBER, PRICE_BDT } from "@/lib/academy";

export default function GuidePage() {
  const { save, toggleMute } = useSave();
  return (
    <Shell save={save} onToggleMute={toggleMute}>
      <article className="doc">
        <p className="kicker">Documentation</p>
        <h1>GENZ CODERS guide</h1>
        <p className="lede">
          A short coding academy for children aged 6–12. Lessons are block programs. The critter does only what the blocks say.
        </p>

        <h2>For kids</h2>
        <ol className="doc-list">
          <li>Pick a critter on the home page. You can give them a name on the Learn page.</li>
          <li>Open a lesson. The meadow is a grid. Your critter starts on one square. Stars mark the goal.</li>
          <li>Tap blocks to add them. The order is the order they run, top to bottom. The nose shows facing direction.</li>
          <li>Press Run code. Watch one step at a time. Reset puts the critter back at the start. Your blocks stay.</li>
          <li>A finished lesson adds 3 stars once. Running it again does not add more.</li>
        </ol>

        <h2>Blocks</h2>
        <table className="doc-table">
          <thead>
            <tr>
              <th>Block</th>
              <th>What it does</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Move forward</td>
              <td>One square in the direction the critter is facing.</td>
            </tr>
            <tr>
              <td>Turn left / Turn right</td>
              <td>Turn on the spot, without moving.</td>
            </tr>
            <tr>
              <td>Collect star</td>
              <td>Picks up a star only if the critter is standing on it.</td>
            </tr>
            <tr>
              <td>Repeat</td>
              <td>Club lesson. Runs the blocks inside it 1 to 8 times. Loops do not nest.</td>
            </tr>
          </tbody>
        </table>
        <p>Up and down arrows reorder blocks. A program stops after 48 steps so a huge loop cannot spin forever.</p>

        <h2>Lessons</h2>
        <h3>First steps — free</h3>
        <p>Ages 6–8. A 5 by 5 meadow. The critter starts at the bottom, facing up. One star is three squares ahead.</p>
        <h3>Loop the meadow — club</h3>
        <p>Ages 8–12. A 6 by 5 meadow. Three stars. Repeat is the short way to walk a straight line.</p>
        <details className="parent-key">
          <summary>Parent answer key</summary>
          <p>First steps: Move forward ×3, Collect star.</p>
          <p>
            Loop the meadow: Repeat 3 (Move forward), Collect, Turn left, Repeat 3 (Move forward), Collect, Turn right, Repeat 2
            (Move forward), Collect.
          </p>
        </details>

        <h2>Membership</h2>
        <p>
          {PRICE_BDT} BDT per month, one child, on the browser where the payment was recorded. Mission 1 is always free. A saved
          transaction opens Mission 2 for {CLUB_DAYS} days.
        </p>
        <ul className="plain-list">
          <li>bKash / Nagad personal: Send Money to {PAY_NUMBER}. Not Cash Out.</li>
          <li>
            {BANK_NAME}: message {PAY_NUMBER} and wait for the account name and number before transferring.
          </li>
          <li>Never share a PIN, OTP, or password.</li>
          <li>Reference: GENZ + child&apos;s name when the app allows it.</li>
        </ul>
        <p>
          The payment note stays in this browser only. Keep a screenshot of the confirmation. Message {PAY_NUMBER} if a payment does
          not match.
        </p>

        <h2>Ages</h2>
        <ul className="plain-list">
          <li>6–8: First steps, with a parent nearby for the first run.</li>
          <li>8–10: Loop the meadow — talk about “do this three times” before Repeat.</li>
          <li>10–12: Same loop lesson; write the steps in a sentence before tapping blocks.</li>
        </ul>
      </article>
    </Shell>
  );
}
