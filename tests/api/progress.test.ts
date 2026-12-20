import { beforeEach, describe, expect, it, vi } from "vitest";

const getSession = vi.fn();
const sql = vi.fn();
let configured = true;

vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
vi.mock("@/lib/auth", () => ({ auth: { api: { getSession: (...a: unknown[]) => getSession(...a) } } }));
vi.mock("@/lib/db", () => ({
  isDatabaseConfigured: () => configured,
  sql: (...a: unknown[]) => sql(...a),
}));

import { GET, POST } from "../../src/app/api/progress/route";

const post = (body: unknown) =>
  POST(new Request("http://x/api/progress", { method: "POST", body: typeof body === "string" ? body : JSON.stringify(body) }));

beforeEach(() => {
  configured = true;
  getSession.mockReset().mockResolvedValue({ user: { id: "u1" } });
  sql.mockReset().mockResolvedValue([]);
});

describe("GET /api/progress", () => {
  it("is 503 without a database and 401 without a session", async () => {
    configured = false;
    expect((await GET()).status).toBe(503);
    configured = true;
    getSession.mockResolvedValue(null);
    expect((await GET()).status).toBe(401);
  });

  it("returns an empty default when the learner has no row yet", async () => {
    const res = await GET();
    expect(await res.json()).toEqual({
      stars: 0, cleared: [], games: [], critter: "fox", learnerName: "", updatedAt: null,
    });
  });

  it("parses stored JSON arrays and ignores corrupt ones", async () => {
    sql.mockResolvedValue([
      { stars: 9, cleared: '["m1","m3",5]', games: "not json", critter: "", learner_name: "Nila", updated_at: "t" },
    ]);
    expect(await (await GET()).json()).toEqual({
      stars: 9, cleared: ["m1", "m3"], games: [], critter: "fox", learnerName: "Nila", updatedAt: "t",
    });
  });

  it("scopes the query to the signed-in user", async () => {
    await GET();
    expect(sql.mock.calls[0].slice(1)).toEqual(["u1"]);
  });
});

describe("POST /api/progress", () => {
  it("requires a session and valid JSON", async () => {
    getSession.mockResolvedValue(null);
    expect((await post({})).status).toBe(401);
    getSession.mockResolvedValue({ user: { id: "u1" } });
    expect((await post("{bad")).status).toBe(400);
  });

  it("clamps stars to 0..999 and truncates long inputs", async () => {
    const res = await post({
      stars: 12345.9,
      cleared: Array.from({ length: 100 }, (_, i) => `m${i}`),
      games: Array.from({ length: 50 }, (_, i) => `g${i}`),
      critter: "c".repeat(40),
      learnerName: "n".repeat(40),
    });
    const out = await res.json();
    expect(out.stars).toBe(999);
    expect(out.cleared).toHaveLength(64);
    expect(out.games).toHaveLength(32);
    expect(out.critter).toHaveLength(16);
    expect(out.learnerName).toHaveLength(24);
  });

  it("treats negative or non-numeric stars as 0 and drops non-string entries", async () => {
    const out = await (await post({ stars: -4, cleared: ["m1", 2, null], games: "nope" })).json();
    expect(out.stars).toBe(0);
    expect(out.cleared).toEqual(["m1"]);
    expect(out.games).toEqual([]);
    expect(out.critter).toBe("fox");
  });

  it("writes under the session user id, never one from the body", async () => {
    await post({ stars: 3, userId: "attacker" });
    expect(sql.mock.calls[0].slice(1)[0]).toBe("u1");
    expect(sql.mock.calls[0].slice(1)).not.toContain("attacker");
  });

  it("still succeeds when the optional events table is missing", async () => {
    sql.mockResolvedValueOnce([]).mockRejectedValueOnce(new Error("no table"));
    expect((await post({ stars: 3 })).status).toBe(200);
  });

  it("returns 500 when the upsert fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    sql.mockRejectedValue(new Error("boom"));
    expect((await post({ stars: 3 })).status).toBe(500);
  });
});
