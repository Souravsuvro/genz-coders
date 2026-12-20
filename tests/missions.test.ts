import { describe, expect, it } from "vitest";
import { MISSIONS, STARS_PER_CLEAR } from "@/lib/missions";
import { expand, freshSim, apply, type Step } from "@/lib/academy";

describe("mission data", () => {
  it("has 16 missions with unique ids", () => {
    expect(MISSIONS).toHaveLength(16);
    expect(new Set(MISSIONS.map((m) => m.id)).size).toBe(16);
  });

  it("awards 3 stars per cleared mission", () => {
    expect(STARS_PER_CLEAR).toBe(3);
  });

  it.each(MISSIONS.map((m) => [m.id, m] as const))("%s starts and has all stars inside its grid", (_id, m) => {
    expect(m.startX).toBeGreaterThanOrEqual(0);
    expect(m.startX).toBeLessThan(m.cols);
    expect(m.startY).toBeGreaterThanOrEqual(0);
    expect(m.startY).toBeLessThan(m.rows);
    expect(m.stars.length).toBeGreaterThan(0);
    for (const s of m.stars) {
      expect(s.x).toBeGreaterThanOrEqual(0);
      expect(s.x).toBeLessThan(m.cols);
      expect(s.y).toBeGreaterThanOrEqual(0);
      expect(s.y).toBeLessThan(m.rows);
    }
  });

  it.each(MISSIONS.map((m) => [m.id, m] as const))("%s has no two stars on the same tile", (_id, m) => {
    const keys = m.stars.map((s) => `${s.x},${s.y}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("keeps the first lesson free", () => {
    expect(MISSIONS[0].club).toBe(false);
  });
});

describe("mission 1 walkthrough", () => {
  it("is solved by its own hint: three forward moves then collect", () => {
    const m = MISSIONS.find((x) => x.id === "m1")!;
    let sim = freshSim(m);
    for (const a of ["forward", "forward", "forward", "collect"] as const) {
      sim = apply(sim, a, m.cols, m.rows);
    }
    expect(sim.success).toBe(true);
    expect(sim.collected).toBe(1);
  });
});

describe("expand", () => {
  const step = (kind: "forward" | "left" | "right" | "collect", n: number): Step => ({ id: `s${n}`, kind });

  it("returns a flat list unchanged", () => {
    expect(expand([step("forward", 1), step("left", 2)])).toEqual(["forward", "left"]);
  });

  it("unrolls repeat blocks", () => {
    const steps: Step[] = [{ id: "r", kind: "repeat", times: 3, body: [step("forward", 1)] }];
    expect(expand(steps)).toEqual(["forward", "forward", "forward"]);
  });

  it("clamps repeat counts to between 1 and 8", () => {
    const body = [step("forward", 1)];
    expect(expand([{ id: "a", kind: "repeat", times: 0, body }])).toHaveLength(1);
    expect(expand([{ id: "b", kind: "repeat", times: 99, body }])).toHaveLength(8);
  });

  it("stops at the cap so nested repeats cannot run away", () => {
    const inner: Step = { id: "i", kind: "repeat", times: 8, body: [step("forward", 1)] };
    const outer: Step = { id: "o", kind: "repeat", times: 8, body: [inner, inner, inner] };
    const out = expand([outer], 80);
    expect(out.length).toBeLessThanOrEqual(80 + 8);
    expect(out.length).toBeGreaterThanOrEqual(80);
  });
});
