import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock the boundaries, not the logic
const session = vi.hoisted(() => ({ role: "admin" }));
vi.mock("@/lib/db", () => ({ getSession: async () => session }));
vi.mock("@/lib/questions", () => ({ saveQuestion: vi.fn() }));
vi.mock("next/cache", () => ({ updateTag: vi.fn() }));

import { saveTitle } from "@/app/admin/actions";
import { saveQuestion } from "@/lib/questions";
import { updateTag } from "next/cache";

const prev = { ok: false };
const form = (id: string, title: string) => {
  const f = new FormData();
  f.set("id", id);
  f.set("title", title);
  return f;
};

describe("saveTitle", () => {
  beforeEach(() => { vi.clearAllMocks(); session.role = "admin"; });

  it("rejects a non-admin, and writes nothing", async () => {
    session.role = "user";
    const res = await saveTitle(prev, form("1", "A fine title"));
    expect(res.ok).toBe(false);
    expect(saveQuestion).not.toHaveBeenCalled();
  });

  it("returns errors AND the typed value when the title is too short", async () => {
    const res = await saveTitle(prev, form("1", "short"));
    expect(res.errors?.title?.[0]).toBe("Title must be at least 10 characters");
    expect(res.values?.title).toBe("short");
  });

  it("saves and updates the cache tags", async () => {
    const res = await saveTitle(prev, form("1", "  Why does useEffect run twice?  "));
    expect(res.ok).toBe(true);
    expect(saveQuestion).toHaveBeenCalledWith(1, "Why does useEffect run twice?");
    expect(updateTag).toHaveBeenCalledWith("question-1");
  });
});
