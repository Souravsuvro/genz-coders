"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { useSave } from "@/components/useSave";
import { HELPS, ITEMS, PACKS, SNACKS, STORIES, packOpen, packStories, snackOpen } from "@/lib/play-meadow";

const KEY = "genz-play-meadow-v1";

export default function PlayPage() {
  const { save, toggleMute, writeError } = useSave();
  const [done, setDone] = useState<string[]>([]);
  const [pack, setPack] = useState("open");
  const [storyId, setStoryId] = useState(STORIES[0].id);
  const [line, setLine] = useState(0);
  const [snackId, setSnackId] = useState("s1");
  const [taps, setTaps] = useState<string[]>([]);
  const [note, setNote] = useState("Watch the plate, then tap the snacks.");
  const [helpId, setHelpId] = useState(HELPS[0].id);
  const [helpMsg, setHelpMsg] = useState("Pick a kind fix.");
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [brush, setBrush] = useState("#1f7a5c");

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(raw)) setDone(raw.filter((x) => typeof x === "string"));
    } catch {
      setDone([]);
    }
  }, []);

  function mark(id: string) {
    setDone((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }

  const story = STORIES.find((s) => s.id === storyId) ?? STORIES[0];
  const snack = SNACKS.find((s) => s.id === snackId) ?? SNACKS[0];
  const help = HELPS.find((h) => h.id === helpId) ?? HELPS[0];
  const openSnack = snackOpen(snack, done);

  useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    ctx.fillStyle = "#f4efe4";
    ctx.fillRect(0, 0, c.width, c.height);
  }, []);

  function paint(clientX: number, clientY: number) {
    const c = canvas.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = brush;
    ctx.beginPath();
    ctx.arc(((clientX - r.left) / r.width) * c.width, ((clientY - r.top) / r.height) * c.height, 12, 0, Math.PI * 2);
    ctx.fill();
  }

  function tapSnack(id: string) {
    if (!openSnack || done.includes(`snack:${snack.id}`)) return;
    const next = [...taps, id];
    if (next.some((v, i) => v !== snack.sequence[i])) {
      setTaps([]);
      setNote("Almost — look at the plate again.");
      return;
    }
    if (next.length === snack.sequence.length) {
      mark(`snack:${snack.id}`);
      setTaps([]);
      setNote(`${snack.title} cleared.`);
      const follow = SNACKS.find((s) => s.unlockAfter === snack.id);
      if (follow) setSnackId(follow.id);
      return;
    }
    setTaps(next);
    setNote(`${next.length} / ${snack.sequence.length}`);
  }

  return (
    <Shell save={save} onToggleMute={toggleMute} writeError={writeError}>
      <section className="play-hero card-panel">
        <p className="kicker">Play Meadow · staging</p>
        <h1>This is play. Coding hides inside.</h1>
        <p className="lede">
          Original meadow stories, snack patterns, and pal quests. {done.length} clears stay on this device. Missions are still there when you want a bigger path.
        </p>
        <div className="hero-actions">
          <Link href="/games" className="btn btn-gold">More games</Link>
          <Link href="/learn" className="btn btn-teal">Meadow missions</Link>
        </div>
      </section>

      <section className="home-section play-split">
        <div className="card-panel">
          <h2>Story packs</h2>
          <div className="story-picks">
            {PACKS.map((p) => {
              const open = packOpen(p.id, done);
              return (
                <button key={p.id} type="button" className={pack === p.id ? "btn btn-teal" : "btn btn-quiet"} disabled={!open} onClick={() => { setPack(p.id); const first = packStories(p.id)[0]; if (first) setStoryId(first.id); setLine(0); }}>
                  {open ? p.title : `Locked ${p.title}`}
                </button>
              );
            })}
          </div>
          <div className="story-picks">
            {packStories(pack).map((s) => (
              <button key={s.id} type="button" className="btn btn-quiet" onClick={() => { setStoryId(s.id); setLine(0); }}>
                {done.includes(`story:${s.id}`) ? "★ " : ""}{s.title}
              </button>
            ))}
          </div>
          <p className="story-line">{story.lines[line]}</p>
          <button type="button" className="btn btn-gold" onClick={() => { const n = Math.min(story.lines.length - 1, line + 1); setLine(n); if (n === story.lines.length - 1) mark(`story:${story.id}`); }}>Next line</button>
        </div>
        <div className="card-panel">
          <h2>Help a pal</h2>
          <div className="story-picks">
            {HELPS.map((h) => (
              <button key={h.id} type="button" className="btn btn-quiet" onClick={() => { setHelpId(h.id); setHelpMsg("Pick a kind fix."); }}>{done.includes(`help:${h.id}`) ? "★ " : ""}{h.who}</button>
            ))}
          </div>
          <p className="story-line">{help.need}</p>
          <div className="quest-choices">
            <button type="button" className="btn btn-quiet" onClick={() => { setHelpMsg(help.ok); mark(`help:${help.id}`); }}>{help.ok}</button>
            <button type="button" className="btn btn-quiet" onClick={() => setHelpMsg(help.bad)}>{help.bad}</button>
          </div>
          <p className="form-ok">{helpMsg}</p>
        </div>
      </section>

      <section className="home-section card-panel">
        <h2>Snack levels</h2>
        <div className="story-picks">
          {SNACKS.map((s) => {
            const open = snackOpen(s, done);
            return (
              <button key={s.id} type="button" disabled={!open} className={snackId === s.id ? "btn btn-teal" : "btn btn-quiet"} onClick={() => { setSnackId(s.id); setTaps([]); }}>
                {open ? (done.includes(`snack:${s.id}`) ? "★ " : "") : "Locked "}{s.title}
              </button>
            );
          })}
        </div>
        {openSnack ? (
          <>
            <p className="section-sub">{snack.sequence.map((id) => ITEMS.find((i) => i.id === id)?.emoji).join(" ")}</p>
            <div className="snack-row">
              {ITEMS.map((item) => (
                <button key={item.id} type="button" className="snack-btn" onClick={() => tapSnack(item.id)}>
                  <span>{item.emoji}</span>{item.label}
                </button>
              ))}
            </div>
            <p>{note}</p>
          </>
        ) : <p className="muted">Clear the previous plate first.</p>}
      </section>

      <section className="home-section card-panel">
        <h2>Paint the meadow</h2>
        <div className="art-tools">
          {["#1f7a5c", "#e3a008", "#c45c3e", "#1b2a22", "#6b4f9a"].map((c) => (
            <button key={c} type="button" className={brush === c ? "art-swatch is-on" : "art-swatch"} style={{ background: c }} aria-label={c} onClick={() => setBrush(c)} />
          ))}
        </div>
        <canvas ref={canvas} width={720} height={280} className="art-canvas" onPointerDown={(e) => { drawing.current = true; paint(e.clientX, e.clientY); }} onPointerMove={(e) => { if (drawing.current) paint(e.clientX, e.clientY); }} onPointerUp={() => { drawing.current = false; }} />
      </section>
    </Shell>
  );
}
