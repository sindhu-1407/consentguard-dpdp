import { afterEach, describe, expect, it, vi } from "vitest";

import { DEFAULT_GRIEVANCE_EMAIL, runAudit } from "@/lib/consent/engine";
import { enrichWithGemini } from "@/lib/consent/gemini";
import { PRESETS } from "@/lib/consent/presets";
import type { AuditResult, SectionId, Status } from "@/lib/consent/types";

function audit(id: string): AuditResult {
  const preset = PRESETS.find((p) => p.id === id);
  if (!preset) throw new Error(`missing preset ${id}`);
  return runAudit(preset);
}
function status(result: AuditResult, id: SectionId): Status | undefined {
  return result.sections.find((s) => s.id === id)?.status;
}

describe("DPDP rule engine", () => {
  it("scores QuickCash Instant Loan 92, High Risk", () => {
    const r = audit("quickcash");
    expect(r.score).toBe(92);
    expect(r.level).toBe("high");
    expect(r.recipients).toEqual(["recovery", "marketing"]);
    expect(status(r, "s8")).toBe("fail");
    expect(r.grievanceEmail).toBe(DEFAULT_GRIEVANCE_EMAIL);
  });

  it("scores SuperBright Flashlight 81, High Risk", () => {
    const r = audit("superbright");
    expect(r.score).toBe(81);
    expect(r.level).toBe("high");
    expect(r.recipients).toEqual(["adNetworks", "brokers"]);
  });

  it("scores CleanPad Offline Notes 15, Low Risk, with no sharing", () => {
    const r = audit("cleanpad");
    expect(r.score).toBe(15);
    expect(r.level).toBe("low");
    expect(r.recipients).toEqual([]);
    expect(r.sections.every((s) => s.status === "pass")).toBe(true);
    expect(r.grievanceEmail).toBe("privacy@cleanpad.in");
  });

  it("rates the Swiggy excerpt Medium Risk and finds its AI vendors and grievance email", () => {
    const r = audit("swiggy");
    expect(r.level).toBe("medium");
    expect(r.recipients).toContain("ai");
    expect(r.grievanceEmail).toBe("grievances@swiggy.in");
  });

  it("rates Signal Low Risk and does not read 'never sells' as selling", () => {
    const r = audit("signal");
    expect(r.level).toBe("low");
    expect(r.recipients).toEqual([]);
    expect(status(r, "s11")).toBe("pass");
    expect(r.grievanceEmail).toBe("privacy@signal.org");
  });

  it("flags permissions a custom app's category does not need", () => {
    const r = runAudit({
      appName: "Block Blast",
      category: "gaming",
      permissions: ["contacts", "storage"],
      policy: "We do not sell, rent, or share your data with advertisers.",
    });
    expect(r.permissions.map((p) => [p.permission, p.severity])).toEqual([
      ["contacts", "high"],
      ["storage", "safe"],
    ]);
    expect(r.recipients).toEqual([]);
    expect(r.guide.map((g) => g.permission)).toEqual(["contacts"]);
  });

  it("cites Section 12 of the DPDP Act in the erasure email", () => {
    const r = audit("quickcash");
    expect(r.emailBody).toContain("Section 12");
    expect(r.emailBody).toContain("Digital Personal Data Protection Act, 2023");
  });
});

describe("Gemini layer", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("falls back to the rule engine when there is no key or the call fails", async () => {
    const preset = PRESETS[0];
    if (!preset) throw new Error("no preset");
    const base = runAudit(preset);
    const fetchMock = vi.fn().mockRejectedValue(new Error("network down"));
    vi.stubGlobal("fetch", fetchMock);

    expect(await enrichWithGemini(preset, base, "")).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(await enrichWithGemini(preset, base, "bad-key")).toBeNull();
    expect(fetchMock).toHaveBeenCalledOnce();
  });
});
