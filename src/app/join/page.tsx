"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import {
  BANK_NAME,
  CLUB_DAYS,
  clubUntil,
  formatClubDate,
  hasClub,
  PAY_NUMBER,
  PRICE_BDT,
  type PayMethod,
  type Receipt,
} from "@/lib/academy";

const METHODS: { id: PayMethod; title: string; detail: string }[] = [
  {
    id: "bkash",
    title: "bKash",
    detail: "Send Money to the personal number below. Do not use Cash Out. Never share your PIN or OTP.",
  },
  {
    id: "nagad",
    title: "Nagad",
    detail: "Send Money to the same personal number. A business wallet will replace this later.",
  },
  {
    id: "bank",
    title: BANK_NAME,
    detail: "Message the number first and wait for the account name and number. Do not transfer until those details arrive.",
  },
];

export default function JoinPage() {
  const { save, setSave, toggleMute, ready } = useSave();
  const [method, setMethod] = useState<PayMethod>("bkash");
  const [childName, setChildName] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [trxId, setTrxId] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const filled = useRef(false);
  const club = hasClub(save);
  const until = clubUntil(save);
  const expired = !!save.receipt && !club;

  useEffect(() => {
    if (!ready || filled.current) return;
    filled.current = true;
    if (save.receipt) {
      setMethod(save.receipt.method);
      setChildName(save.receipt.childName || save.name);
      setParentPhone(save.receipt.parentPhone);
      setNote(save.receipt.note);
    } else if (save.name) {
      setChildName(save.name);
    }
  }, [ready, save]);

  function submit(e: FormEvent) {
    e.preventDefault();
    const id = trxId.trim();
    if (method !== "bank" && !/^[a-zA-Z0-9]{6,24}$/.test(id)) {
      setError("Enter the transaction ID from bKash or Nagad. Letters and numbers only, at least 6.");
      return;
    }
    if (method === "bank" && id.length < 6) {
      setError("Enter the transfer reference or the last 6 digits once the bank details are confirmed.");
      return;
    }
    const receipt: Receipt = {
      method,
      childName: childName.trim(),
      parentPhone: parentPhone.trim(),
      trxId: id,
      note: note.trim(),
      createdAt: new Date().toISOString(),
    };
    setSave({
      ...save,
      name: childName.trim() || save.name,
      receipt,
    });
    setError("");
    setTrxId("");
  }

  return (
    <Shell save={save} onToggleMute={toggleMute}>
      <section className="doc">
        <p className="kicker">Monthly club</p>
        <h1>{PRICE_BDT} BDT per month</h1>
        <p className="lede">
          One child on this browser. Mission 1 stays free. A saved transaction opens the loop lesson for {CLUB_DAYS} days, while we
          match it by hand. Send again next month and save the new ID.
        </p>

        <div className="pay-grid">
          {METHODS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={method === item.id ? "pay-card is-on" : "pay-card"}
              onClick={() => setMethod(item.id)}
              aria-pressed={method === item.id}
            >
              <h2>{item.title}</h2>
              <p>{item.detail}</p>
            </button>
          ))}
        </div>

        <div className="card-panel pay-number">
          <p className="kicker">{method === "bank" ? "Ask first" : "Send money to"}</p>
          <p className="number">{method === "bank" ? BANK_NAME : PAY_NUMBER}</p>
          <ul className="plain-list">
            <li>Amount: {PRICE_BDT} BDT for one month.</li>
            <li>Reference, if the app asks: GENZ and the child's name.</li>
            <li>This is a personal bKash and Nagad number until the business account is ready.</li>
            <li>We never ask for a PIN, OTP, or password. If someone does, it is not us.</li>
            {method === "bank" && (
              <li>Message {PAY_NUMBER} for the Eastern Bank account name and number before you transfer.</li>
            )}
          </ul>
        </div>

        {club && save.receipt && until && (
          <div className="success-banner" role="status">
            <p className="success-title">Club open on this browser</p>
            <p>
              {save.receipt.method} · {save.receipt.trxId}. Waiting for us to match it. Lessons stay open here until{" "}
              {formatClubDate(until)}.
            </p>
            <Link href="/learn" className="btn btn-teal">
              Open the loop lesson
            </Link>
          </div>
        )}

        {expired && (
          <p className="form-error" role="status">
            The last record is older than {CLUB_DAYS} days. Send this month's {PRICE_BDT} BDT and save the new transaction ID.
          </p>
        )}

        <form className="pay-form card-panel" onSubmit={submit}>
          <h2>Tell us you sent it</h2>
          <label>
            Child's name
            <input value={childName} onChange={(e) => setChildName(e.target.value)} maxLength={24} required />
          </label>
          <label>
            Parent phone
            <input value={parentPhone} onChange={(e) => setParentPhone(e.target.value)} inputMode="tel" maxLength={20} required />
          </label>
          <label>
            Transaction ID
            <input value={trxId} onChange={(e) => setTrxId(e.target.value)} maxLength={24} autoCapitalize="characters" required />
          </label>
          <label>
            Note (optional)
            <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={80} />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="btn btn-gold">
            Save payment record
          </button>
          <p className="fine">
            The record stays in this browser only. It is not sent to a server. Keep a screenshot of the bKash, Nagad, or bank
            confirmation.
          </p>
        </form>
      </section>
    </Shell>
  );
}
