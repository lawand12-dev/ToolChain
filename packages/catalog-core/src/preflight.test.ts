import { describe, expect, it } from "vitest";
import { makeTestRecord } from "./make-test-record";
import { preflightTask } from "./preflight";

describe("preflightTask (one-call agent preflight)", () => {
  it("combines manifest audit, pins, runtime conflicts, hallucination traps, and Context7 handoff in one call", () => {
    const nextjs = makeTestRecord({
      id: "tech:nextjs",
      name: "Next.js",
      primary_category: "application-engineering",
      subcategory: "web-frameworks",
      categories: ["application-engineering", "web-frameworks"],
      external_ids: { npm_package: "next", context7_id: "/vercel/next.js" },
      versions: {
        scheme: "semver",
        latest_stable: "16.4.6",
        tracked_majors: [
          { major: "16", status: "current" },
          { major: "14", status: "eol" },
        ],
      },
      ai_coding_fit: {
        llm_hallucination_traps: [
          "Next.js 15/16 makes cookies(), headers(), and params async — await them.",
        ],
      },
      runtime_targets: ["node"],
      security: { advisories: [], advisories_checked_at: "2026-12-16" },
    });
    const sharp = makeTestRecord({
      id: "tech:sharp",
      name: "Sharp",
      external_ids: { npm_package: "sharp" },
      runtime_targets: ["node"],
      security: {
        requires_native_build: true,
        advisories: [],
        advisories_checked_at: "2026-12-16",
      },
    });
    const out = preflightTask([nextjs, sharp], [], [], {
      task: "Build a Next.js web app with image optimization",
      ecosystem: "javascript-typescript",
      runtime_target: "cloudflare-workers",
      manifests: [
        {
          filename: "package.json",
          content: JSON.stringify({ dependencies: { next: "14.2.0", sharp: "0.33.0" } }),
        },
      ],
    });

    expect(out.ecosystem).toBe("javascript-typescript");
    expect(out.manifest_findings?.eol_count).toBeGreaterThanOrEqual(1);
    expect(out.recommended_pins.some((p) => p.id === "tech:nextjs")).toBe(true);
    expect(out.docs_handoff.some((d) => d.context7_id === "/vercel/next.js")).toBe(true);
    expect(out.hallucination_traps.some((t) => t.trap.includes("async"))).toBe(true);
    expect(out.stack_conflicts.length).toBeGreaterThan(0);
  });
});
