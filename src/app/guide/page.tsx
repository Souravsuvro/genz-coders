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
              <td>Club lessons. Runs the blocks inside it 1 to 8 times. Loops do not nest.</td>
            </tr>
          </tbody>
        </table>
        <p>Up and down arrows reorder blocks. A program stops after 64 steps so a huge loop cannot spin forever.</p>

        <h2>Lessons</h2>
        <h3>Free path</h3>
        <p>
          <strong>First steps</strong> — Ages 6–8. Walk straight, collect one star.
        </p>
        <p>
          <strong>Turn the corner</strong> — Ages 6–8. Turn once, then walk to the star.
        </p>
        <p>
          <strong>Two star trail</strong> — Ages 8–10. Collect two stars in order. No loops yet.
        </p>
        <h3>Club path</h3>
        <p>
          <strong>Loop the meadow</strong> — Ages 8–12. Three stars. Use Repeat.
        </p>
        <p>
          <strong>Zigzag meadow</strong> — Ages 8–12. Four stars in a zigzag with loops.
        </p>
        <p>
          <strong>Box path</strong> — Ages 10–12. Four corner stars. Pattern + Repeat.
        </p>
        <details className="parent-key">
          <summary>Parent answer key</summary>
          <p>First steps: Move forward ×3, Collect.</p>
          <p>Turn the corner: Move ×2, Turn right, Move ×2, Collect.</p>
          <p>Two star trail: Move ×2, Collect, Turn left, Move ×3, Collect.</p>
          <p>Loop the meadow: Repeat 3 Move, Collect, Turn left, Repeat 3 Move, Collect, Turn right, Repeat 2 Move, Collect.</p>
          <p>
            Zigzag: Repeat 2 Move, Collect, Turn left, Repeat 3 Move, Collect, Turn right, Repeat 3 Move, Collect, Turn right, Repeat 3
            Move, Collect.
          </p>
          <p>Box path: For each side — Repeat 4 Move, Collect, Turn right — four times.</p>
        </details>

        <h2>Membership</h2>
        <p>
          {PRICE_BDT} BDT per month, one child, on the browser where the payment was recorded. Three free lessons always stay open. A
          saved transaction opens club lessons for {CLUB_DAYS} days.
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
          <li>6–8: First steps and Turn the corner, with a parent nearby for the first run.</li>
          <li>8–10: Two star trail, then Loop the meadow — talk about “do this three times” before Repeat.</li>
          <li>10–12: Zigzag and Box path; write the steps in a sentence before tapping blocks.</li>
        </ul>
      </article>
    </Shell>
  );
}
