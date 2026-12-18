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
    expect(pack?.signals.reversibility.door).toBe("two_way");
    expect(pack?.ai_traps).toContain("Do not use deprecated drizzle-kit push:pg");
    expect(pack?.docs.context7_hint).toContain("Drizzle ORM");
    expect(pack?.adr?.markdown).toContain("Drizzle ORM");

    const rendered = formatAdoptionPackHuman(pack!);
    expect(rendered).toContain("ToolChain Adoption Pack: Drizzle ORM");
    expect(rendered).toContain("TWO-WAY DOOR");
    expect(rendered).toContain("AI coding traps to watch:");
    expect(rendered).toContain("Context7:");
  });

  it("classifies databases as 1-way doors and surfaces boring-default consolidation alternatives", () => {
    const postgres = makeTestRecord({
      id: "tech:postgresql",
      name: "PostgreSQL",
      kind: "database_engine",
      aliases: ["pg"],
      capabilities: [
        {
          slug: "pgvector",
          name: "pgvector Similarity Search",
          docs_url: "https://github.com/pgvector/pgvector",
          launched_at: "2024-05",
          can_replace: ["tech:pinecone"],
          evidence_id: "ev-001",
        },
      ],
    });
    const pinecone = makeTestRecord({
      id: "tech:pinecone",
      name: "Pinecone",
      kind: "database_engine",
      lock_in: { level: "high", self_hostable: false },
      operations: {
        compliance_certifications: ["soc2_type2"],
        ai_training_opt_out: "default_off",
      },
      ecosystem_health: { maintainer_bus_factor: "foundation_or_org" },
      license: { spdx: "MIT", status: "verified", evidence_ids: ["ev-example-001"] },
    });
    const repo = detectRepoContext(
      [postgres, pinecone],
      [{ filename: "package.json", content: JSON.stringify({ dependencies: { pg: "^8.13.0" } }) }],
    );

    const pack = buildAdoptionPack([postgres, pinecone], "tech:pinecone", { repoContext: repo });
    expect(pack?.signals.reversibility.door).toBe("one_way");
    expect(pack?.signals.reversibility.validation_spike.length).toBeGreaterThanOrEqual(3);
    expect(pack?.signals.reversibility.escape_hatch).toContain("repository/ORM");
    expect(pack?.adr?.markdown).toContain("## Validation Spike & Escape Hatch");
    expect(pack?.adr?.markdown).toContain("## Explicit Unknowns");
    expect(pack?.boring_default_alternatives).toHaveLength(1);
    expect(pack?.boring_default_alternatives[0]?.existing_id).toBe("tech:postgresql");
    expect(pack?.boring_default_alternatives[0]?.docs_url).toBe(
      "https://github.com/pgvector/pgvector",
    );

    const rendered = formatAdoptionPackHuman(pack!);
    expect(rendered).toContain("ONE-WAY DOOR");
    expect(rendered).toContain("Boring-default check");
    expect(rendered).toContain("pgvector Similarity Search");
    expect(rendered).toContain("Validation spike");
    expect(rendered).toContain("Escape hatch:");
  });

  it("returns null for an unknown resource ID", () => {
    expect(buildAdoptionPack([], "tech:missing")).toBeNull();
  });
});
