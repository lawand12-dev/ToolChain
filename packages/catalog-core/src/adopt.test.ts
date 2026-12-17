import { describe, expect, it } from "vitest";
import { buildAdoptionPack, formatAdoptionPackHuman } from "./adopt.js";
import { makeTestRecord } from "./make-test-record.js";
import { detectRepoContext } from "./repo-context.js";

describe("buildAdoptionPack", () => {
  it("assembles exact pin, repo fit, traps, Context7 handoff, and ADR", () => {
    const drizzle = makeTestRecord({
      id: "tech:drizzle-orm",
      name: "Drizzle ORM",
      aliases: ["drizzle-orm"],
      versions: {
        scheme: "semver",
        latest_stable: "0.44.0",
        recommended_version: "0.44.0",
        tracked_majors: [{ major: "0", status: "current" }],
      },
      license: { spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-example-001"] },
      runtime_targets: ["node", "cloudflare-workers"],
      ai_coding_fit: { llm_hallucination_traps: ["Do not use deprecated drizzle-kit push:pg"] },
      links: {
        official_site: "https://orm.drizzle.team",
        documentation: "https://orm.drizzle.team/docs",
      },
    });
    const prisma = makeTestRecord({
      id: "tech:prisma",
      name: "Prisma",
      license: { spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-example-001"] },
    });

    const repo = detectRepoContext(
      [drizzle, prisma],
      [
        { filename: "package.json", content: JSON.stringify({ dependencies: {} }) },
        { filename: "wrangler.toml", content: 'name = "edge"\n' },
      ],
    );

    const pack = buildAdoptionPack([drizzle, prisma], "tech:drizzle-orm", {
      repoContext: repo,
      rejectedIds: ["tech:prisma"],
      rationale: "Native Cloudflare Workers support without proxy",
      date: "2026-12-17",
    });

    expect(pack).not.toBeNull();
    expect(pack?.pin.pinned_version).toBe("0.44.0");
    expect(pack?.repo_fit?.verdict).toBe("caution");
    expect(pack?.ai_traps).toContain("Do not use deprecated drizzle-kit push:pg");
    expect(pack?.docs.context7_hint).toContain("Drizzle ORM");
    expect(pack?.adr?.markdown).toContain("Drizzle ORM");

    const rendered = formatAdoptionPackHuman(pack!);
    expect(rendered).toContain("ToolChain Adoption Pack: Drizzle ORM");
    expect(rendered).toContain("AI coding traps to watch:");
    expect(rendered).toContain("Context7:");
  });

  it("returns null for an unknown resource ID", () => {
    expect(buildAdoptionPack([], "tech:missing")).toBeNull();
  });
});
