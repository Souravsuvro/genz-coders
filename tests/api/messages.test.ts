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

import { GET, POST } from "../../src/app/api/messages/route";
import { SITE } from "@/lib/site";

const post = (body: unknown) =>
  POST(new Request("http://x/api/messages", { method: "POST", body: typeof body === "string" ? body : JSON.stringify(body) }));

const good = { parentName: "Rina Das", replyEmail: "Rina@Example.com", body: "Hello, I have a question about the club." };

beforeEach(() => {
  configured = true;
  getSession.mockReset().mockResolvedValue({ user: { id: "u1", email: "parent@example.com" } });
  sql.mockReset().mockResolvedValue([]);
});

describe("POST /api/messages", () => {
  it("returns 503 when the database is not configured", async () => {
    configured = false;
    expect((await post(good)).status).toBe(503);
  });

  it("requires a signed-in user", async () => {
    getSession.mockResolvedValue(null);
    const res = await post(good);
    expect(res.status).toBe(401);
    expect(sql).not.toHaveBeenCalled();
  });

  it("rejects invalid JSON", async () => {
    expect((await post("{not json")).status).toBe(400);
  });

  it.each([
    ["short name", { ...good, parentName: "R" }, "parent name"],
    ["bad email", { ...good, replyEmail: "nope" }, "reply email"],
    ["short body", { ...good, body: "hi" }, "short sentence"],
    ["body that is only HTML tags", { ...good, body: "<b></b><i></i>" }, "short sentence"],
  ])("rejects %s with 400", async (_label, payload, fragment) => {
    const res = await post(payload);
    expect(res.status).toBe(400);
    expect((await res.json()).error).toContain(fragment);
    expect(sql).not.toHaveBeenCalled();
  });

  it("stores a cleaned message for the signed-in user", async () => {
    const res = await post({ ...good, body: "<script>alert(1)</script>Please call me back soon" });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, inbox: SITE.email });
    const values = sql.mock.calls[0].slice(1);
    expect(values).toEqual(["u1", "Rina Das", "rina@example.com", "alert(1)Please call me back soon", SITE.email]);
  });

  it("rejects an email that is cut off at 120 characters", async () => {
    const res = await post({ ...good, replyEmail: `${"a".repeat(200)}@example.com` });
    expect(res.status).toBe(400);
    expect(sql).not.toHaveBeenCalled();
  });

  it("caps name and body but keeps a valid email", async () => {
    await post({ parentName: "n".repeat(200), replyEmail: "ok@example.com", body: "b".repeat(5000) });
    const [, name, , text] = sql.mock.calls[0].slice(1) as string[];
    expect(name).toHaveLength(80);
    expect(text).toHaveLength(2000);
  });

  it("returns 500 when the insert fails", async () => {
    sql.mockRejectedValue(new Error("boom"));
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await post(good)).status).toBe(500);
  });
});

describe("GET /api/messages (studio inbox)", () => {
  it("requires sign-in", async () => {
    getSession.mockResolvedValue(null);
    expect((await GET()).status).toBe(401);
  });

  it("forbids accounts other than the studio email", async () => {
    const res = await GET();
    expect(res.status).toBe(403);
    expect(sql).not.toHaveBeenCalled();
  });

  it("matches the studio email case-insensitively", async () => {
    getSession.mockResolvedValue({ user: { id: "s", email: SITE.email.toUpperCase() } });
    sql.mockResolvedValue([{ id: 1 }]);
    const res = await GET();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ messages: [{ id: 1 }] });
  });
});
