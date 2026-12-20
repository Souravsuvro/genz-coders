import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  CLUB_DAYS,
  DEFAULT_SAVE,
  apply,
  clubUntil,
  freshSim,
  hasClub,
  missionById,
  nextMissionId,
  normalizeSave,
  progressStats,
  type Save,
  type Sim,
} from "@/lib/academy";
import { MISSIONS } from "@/lib/missions";

const DAY = 24 * 60 * 60 * 1000;

function receipt(overrides: Partial<NonNullable<Save["receipt"]>> = {}): NonNullable<Save["receipt"]> {
  return {
    method: "bkash",
    childName: "Nila",
    parentPhone: "01700000000",
    trxId: "ABC12345",
    note: "",
    createdAt: new Date().toISOString(),
    ...overrides,
  };
}

describe("normalizeSave", () => {
  it("returns the defaults for junk input without throwing", () => {
    for (const junk of [null, undefined, 42, "x", []]) {
      expect(normalizeSave(junk)).toEqual(DEFAULT_SAVE);
    }
  });

  it("does not share the default cleared array between calls", () => {
    const a = normalizeSave(null);
    a.cleared.push("m1");
    expect(normalizeSave(null).cleared).toEqual([]);
  });

  it("falls back to fox for an unknown critter", () => {
    expect(normalizeSave({ critter: "dragon" }).critter).toBe("fox");
    expect(normalizeSave({ critter: "panda" }).critter).toBe("panda");
  });

  it("clamps stars to 0..999", () => {
    expect(normalizeSave({ stars: -5 }).stars).toBe(0);
    expect(normalizeSave({ stars: 5000 }).stars).toBe(999);
    expect(normalizeSave({ stars: Number.NaN }).stars).toBe(0);
  });

  it("drops unknown and duplicate cleared mission ids", () => {
    const save = normalizeSave({ cleared: ["m1", "m1", "nope", 7, "m3"] });
    expect(save.cleared).toEqual(["m1", "m3"]);
  });

  it("raises stars to at least 3 per cleared mission", () => {
    expect(normalizeSave({ cleared: ["m1", "m3"], stars: 1 }).stars).toBe(6);
  });

  it("truncates the learner name to 24 characters", () => {
    expect(normalizeSave({ name: "x".repeat(40) }).name).toHaveLength(24);
  });

  it("rejects a receipt with an unknown payment method", () => {
    expect(normalizeSave({ receipt: { method: "paypal", trxId: "ABC12345" } }).receipt).toBeNull();
  });

  it("truncates receipt fields", () => {
    const save = normalizeSave({ receipt: { method: "nagad", trxId: "T".repeat(60), note: "n".repeat(200) } });
    expect(save.receipt?.trxId).toHaveLength(24);
    expect(save.receipt?.note).toHaveLength(80);
  });
});

describe("club membership (client-side only, see handoff notes)", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-20T12:00:00Z"));
  });
  afterEach(() => vi.useRealTimers());

  it("is inactive with no receipt", () => {
    expect(clubUntil(DEFAULT_SAVE)).toBeNull();
    expect(hasClub(DEFAULT_SAVE)).toBe(false);
  });

  it("is inactive when the transaction id is shorter than 6 characters", () => {
    const save = { ...DEFAULT_SAVE, receipt: receipt({ trxId: "12345" }) };
    expect(hasClub(save)).toBe(false);
  });

  it("runs for exactly CLUB_DAYS from the receipt date", () => {
    const createdAt = "2026-12-10T12:00:00.000Z";
    const save = { ...DEFAULT_SAVE, receipt: receipt({ createdAt }) };
    expect(clubUntil(save)?.getTime()).toBe(Date.parse(createdAt) + CLUB_DAYS * DAY);
  });

  it("is active inside the window and expired after it", () => {
    const active = { ...DEFAULT_SAVE, receipt: receipt({ createdAt: "2026-12-01T12:00:00.000Z" }) };
    const expired = { ...DEFAULT_SAVE, receipt: receipt({ createdAt: "2026-10-01T12:00:00.000Z" }) };
    expect(hasClub(active)).toBe(true);
    expect(hasClub(expired)).toBe(false);
  });

  it("is inactive when the receipt date is not parseable", () => {
    const save = { ...DEFAULT_SAVE, receipt: receipt({ createdAt: "garbage" }) };
    expect(clubUntil(save)).toBeNull();
    expect(hasClub(save)).toBe(false);
  });

  // Documents a known weakness: any 6+ character text and a client-chosen date unlock the club.
  // When membership moves server-side this test should be replaced, not kept.
  it("currently trusts whatever transaction id and date the browser supplies", () => {
    const save = { ...DEFAULT_SAVE, receipt: receipt({ trxId: "AAAAAA", createdAt: new Date().toISOString() }) };
    expect(hasClub(save)).toBe(true);
  });
});

describe("mission navigation", () => {
  it("returns the following mission and null after the last", () => {
    expect(nextMissionId(MISSIONS[0].id)).toBe(MISSIONS[1].id);
    expect(nextMissionId(MISSIONS[MISSIONS.length - 1].id)).toBeNull();
  });

  it("falls back to the first mission for an unknown id", () => {
    expect(missionById("zzz" as never)).toBe(MISSIONS[0]);
  });
});

describe("progressStats", () => {
  it("reports an error instead of throwing for missing saves", () => {
    expect(progressStats(null).error).toBe("No save data");
    expect(progressStats(undefined).error).toBe("No save data");
  });

  it("counts free and club missions separately", () => {
    const free = MISSIONS.filter((m) => !m.club);
    const club = MISSIONS.filter((m) => m.club);
    const save: Save = { ...DEFAULT_SAVE, cleared: [free[0].id, club[0].id], stars: 6 };
    const stats = progressStats(save);
    expect(stats.total).toBe(16);
    expect(stats.done).toBe(2);
    expect(stats.freeDone).toBe(1);
    expect(stats.clubDone).toBe(1);
    expect(stats.freeTotal).toBe(free.length);
    expect(stats.clubTotal).toBe(club.length);
    expect(stats.pct).toBe(13);
  });

  it("caps stars at the maximum", () => {
    expect(progressStats({ ...DEFAULT_SAVE, stars: 9999 }).stars).toBe(48);
  });
});

describe("apply (block interpreter)", () => {
  const sim = (over: Partial<Sim> = {}): Sim => ({
    x: 1, y: 1, dir: 0, stars: [], collected: 0, message: "", success: false, bumped: false, ...over,
  });

  it("moves forward in the facing direction (0=up, 1=right, 2=down, 3=left)", () => {
    expect(apply(sim({ dir: 0 }), "forward", 5, 5)).toMatchObject({ x: 1, y: 0 });
    expect(apply(sim({ dir: 1 }), "forward", 5, 5)).toMatchObject({ x: 2, y: 1 });
    expect(apply(sim({ dir: 2 }), "forward", 5, 5)).toMatchObject({ x: 1, y: 2 });
    expect(apply(sim({ dir: 3 }), "forward", 5, 5)).toMatchObject({ x: 0, y: 1 });
  });

  it("bumps instead of leaving the grid", () => {
    const out = apply(sim({ x: 0, y: 0, dir: 0 }), "forward", 5, 5);
    expect(out).toMatchObject({ x: 0, y: 0, bumped: true });
  });

  it("bumps at the right and bottom edges too, not one tile past them", () => {
    expect(apply(sim({ x: 4, y: 1, dir: 1 }), "forward", 5, 5)).toMatchObject({ x: 4, y: 1, bumped: true });
    expect(apply(sim({ x: 1, y: 4, dir: 2 }), "forward", 5, 5)).toMatchObject({ x: 1, y: 4, bumped: true });
    expect(apply(sim({ x: 3, y: 1, dir: 1 }), "forward", 5, 5)).toMatchObject({ x: 4, y: 1, bumped: false });
    expect(apply(sim({ x: 0, y: 1, dir: 3 }), "forward", 5, 5)).toMatchObject({ x: 0, y: 1, bumped: true });
  });

  it("turns left and right and wraps around", () => {
    expect(apply(sim({ dir: 0 }), "left", 5, 5).dir).toBe(3);
    expect(apply(sim({ dir: 3 }), "right", 5, 5).dir).toBe(0);
  });

  it("bumps when collecting with no star underfoot", () => {
    const out = apply(sim({ stars: [{ x: 3, y: 3 }] }), "collect", 5, 5);
    expect(out.bumped).toBe(true);
    expect(out.collected).toBe(0);
  });

  it("collects a star and succeeds when it was the last one", () => {
    const out = apply(sim({ stars: [{ x: 1, y: 1 }] }), "collect", 5, 5);
    expect(out).toMatchObject({ collected: 1, success: true });
    expect(out.stars).toHaveLength(0);
  });

  it("keeps going when stars remain", () => {
    const out = apply(sim({ stars: [{ x: 1, y: 1 }, { x: 4, y: 4 }] }), "collect", 5, 5);
    expect(out).toMatchObject({ collected: 1, success: false });
    expect(out.stars).toEqual([{ x: 4, y: 4 }]);
  });

  it("ignores further actions after success", () => {
    const done = sim({ success: true, x: 2 });
    expect(apply(done, "forward", 5, 5)).toBe(done);
  });
});

describe("freshSim", () => {
  it("copies stars so running a mission does not mutate mission data", () => {
    const m = MISSIONS[0];
    const s = freshSim(m);
    s.stars[0].x = 99;
    expect(m.stars[0].x).not.toBe(99);
  });
});
