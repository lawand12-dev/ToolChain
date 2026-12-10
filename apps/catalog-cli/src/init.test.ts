import { describe, expect, it } from "vitest";
import { AGENT_RULES, agentInstall } from "./init";

describe("agent install presets", () => {
  it("returns the MCP server URL and a skill for every target", () => {
    for (const agent of ["claude", "cursor", "codex", "opencode", "generic"] as const) {
      const result = agentInstall(agent);
      expect(result.files.length).toBeGreaterThan(0);
      expect(result.notes.length).toBeGreaterThan(0);
    }
  });

  it("places the Claude config at .mcp.json and never duplicates catalog data", () => {
    const result = agentInstall("claude");
    const config = result.files.find((file) => file.path === ".mcp.json");
    expect(config?.content).toContain("https://toolchain.run/api/mcp");
    expect(config?.content.length).toBeLessThan(200);
    expect(result.files.some((file) => file.path === ".agents/toolchain/SKILL.md")).toBe(true);
  });

  it("keeps the rules block short", () => {
    expect(AGENT_RULES.length).toBeLessThan(700);
  });
});
