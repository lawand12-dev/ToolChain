import { describe, expect, it } from "vitest";
import { evaluateToolDecision, formatHumanComparisonBrief } from "./evaluate";
import { makeTestRecord } from "./make-test-record";

describe("evaluateToolDecision & formatHumanComparisonBrief", () => {
  const linearMcp = makeTestRecord({
    id: "mcp:linear",
    name: "Linear MCP",
    kind: "mcp_server",
    spec: {
      transports: ["streamable_http"],
      read_only: false,
      health_status: "healthy",
      privilege_ring: "write_external_saas",
    },
  });
  const linear = makeTestRecord({
    id: "tech:linear",
    name: "Linear",
    primary_category: "product-collaboration",
    subcategory: "issue-project-tracking",
    target_ecosystems: ["polyglot"],
    pricing: {
      model: "freemium",
      status: "verified",
      summary: "Free + paid seat plans",
      pricing_traps: ["sso_tax"],
    },
    lock_in: {
      level: "medium",
      self_hostable: false,
      export_formats: ["csv", "json"],
    },
    agent_access: {
      mcp_server_id: "mcp:linear",
      mcp_official: true,
      agent_capabilities: ["read", "write", "search"],
    },
    human_fit: {
      team_sizes: ["startup_2_20", "growth_20_200"],
      workflow_style: "opinionated",
      learning_curve: "low",
      admin_overhead: "none",
      migration_effort: "moderate",
      official_importers: ["Jira", "GitHub Issues"],
    },
    fit: {
      use_when: [{ statement: "Need fast opinionated issue tracking.", evidence_ids: ["ev-001"] }],
      avoid_when: [{ statement: "Need heavy custom Jira workflows.", evidence_ids: ["ev-001"] }],
    },
    relationships: [
      {
        target_id: "tech:jira",
        relation: "alternative_to",
        status: "verified",
        conditions: "Choose Linear for speed; Jira for enterprise governance.",
        evidence_ids: ["ev-001"],
      },
      {
        target_id: "mcp:linear",
        relation: "controlled_by_mcp",
        status: "verified",
        evidence_ids: ["ev-001"],
      },
    ],
  });
  const jira = makeTestRecord({
    id: "tech:jira",
    name: "Jira",
    primary_category: "product-collaboration",
    subcategory: "issue-project-tracking",
    human_fit: {
      team_sizes: ["growth_20_200", "enterprise_200_plus"],
      workflow_style: "highly_configurable",
      learning_curve: "high",
      admin_overhead: "dedicated_admin",
    },
    fit: {
      use_when: [{ statement: "Need complex enterprise approvals.", evidence_ids: ["ev-001"] }],
      avoid_when: [
        { statement: "Small team wanting zero admin overhead.", evidence_ids: ["ev-001"] },
      ],
    },
  });

  it("builds one-shot decision dossier with linked MCP server and symmetric competitors", () => {
    const dossier = evaluateToolDecision([linear, jira, linearMcp], "tech:jira");
    expect(dossier).not.toBeNull();
    expect(dossier?.competitors).toHaveLength(1);
    expect(dossier?.competitors[0]?.id).toBe("tech:linear");

    const linDossier = evaluateToolDecision([linear, jira, linearMcp], "tech:linear");
    expect(linDossier?.linked_mcp_server?.id).toBe("mcp:linear");
    expect(linDossier?.linked_mcp_server?.privilege_ring).toBe("write_external_saas");
    expect(linDossier?.human_fit?.workflow_style).toBe("opinionated");
  });

  it("formats a human-readable Markdown brief without crowning a winner", () => {
    const brief = formatHumanComparisonBrief(
      [linear, jira, linearMcp],
      ["tech:linear", "tech:jira"],
    );
    expect(brief).toContain("# Decision Brief: Linear vs Jira");
    expect(brief).toContain("No universal winner is declared");
    expect(brief).toContain("Choose Linear over Jira when");
    expect(brief).toContain("Choose Jira over Linear when");
    expect(brief).toContain("sso_tax");
    expect(brief).toContain("dedicated_admin");
  });

  it("covers null lookup, incompatible_with edges, controlled_by_mcp fallback, unknowns, and empty comparison", () => {
    expect(evaluateToolDecision([linear], "tech:missing")).toBeNull();
    expect(formatHumanComparisonBrief([linear], ["tech:missing"])).toBe(
      "No matching catalog records found for comparison.",
    );

    const toolA = makeTestRecord({
      id: "tech:tool-a",
      name: "ToolA",
      unknowns: ["Enterprise SLA not publicly listed."],
      human_fit: { migration_notes: "Manual CSV import only.", migration_effort: "high" },
      relationships: [
        {
          target_id: "tech:tool-b",
          relation: "incompatible_with",
          status: "verified",
          conditions: "Conflicts on port 8080.",
          evidence_ids: ["ev-001"],
        },
        {
          target_id: "mcp:linear",
          relation: "controlled_by_mcp",
          status: "verified",
          evidence_ids: ["ev-001"],
        },
      ],
    });
    const toolB = makeTestRecord({
      id: "tech:tool-b",
      name: "ToolB",
      lock_in: { level: "low", self_hostable: true, export_formats: [] },
      fit: {
        use_when: [],
        avoid_when: [],
        tradeoffs: [{ statement: "Minimal defaults.", evidence_ids: ["ev-001"] }],
      },
    });

    const dossierA = evaluateToolDecision([toolA, toolB, linearMcp], "tech:tool-a");
    expect(dossierA?.incompatible_with[0]?.id).toBe("tech:tool-b");
    expect(dossierA?.linked_mcp_server?.id).toBe("mcp:linear");

    const dossierB = evaluateToolDecision([toolA, toolB, linearMcp], "tech:tool-b");
    expect(dossierB?.incompatible_with[0]?.id).toBe("tech:tool-a");

    const brief = formatHumanComparisonBrief([toolA, toolB], ["tech:tool-a", "tech:tool-b"]);
    expect(brief).toContain("No verified `use_when` statements recorded yet.");
    expect(brief).toContain("## Explicit Unknowns");
    expect(brief).toContain("ToolA: Enterprise SLA not publicly listed.");
    expect(brief).toContain("Manual CSV import only.");
  });
});
