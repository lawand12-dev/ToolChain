import { describe, expect, it } from "vitest";
import { AGENT_RULES, agentInstall } from "./init";

describe("agent install presets", () => {
  it("returns the MCP server URL and a skill for every target", () => {
    for (const agent of [
      "claude",
      "cursor",
      "codex",
      "opencode",
      "vscode",
      "windsurf",
      "gemini",
      "copilot",
      "zed",
      "generic",
    ] as const) {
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

  it("emits OpenCode's mcp schema for the opencode target", () => {
    const result = agentInstall("opencode");
    const config = result.files.find((file) => file.path === "opencode.json");
    expect(config).toBeDefined();
    const parsed = JSON.parse(config?.content ?? "{}");
    expect(parsed.mcp.toolchain).toEqual({
      type: "remote",
      url: "https://toolchain.run/api/mcp",
    });
    expect(result.files.some((file) => file.path === ".agents/toolchain/SKILL.md")).toBe(true);
  });

  it("emits VS Code's servers/http schema for the vscode target", () => {
    const result = agentInstall("vscode");
    const config = result.files.find((file) => file.path === ".vscode/mcp.json");
    expect(config).toBeDefined();
    const parsed = JSON.parse(config?.content ?? "{}");
    expect(parsed.servers.toolchain).toEqual({
      type: "http",
      url: "https://toolchain.run/api/mcp",
    });
    expect(result.files.some((file) => file.path === ".agents/toolchain/SKILL.md")).toBe(true);
  });

  it("gives Windsurf a serverUrl snippet for the global mcp_config.json", () => {
    const result = agentInstall("windsurf");
    expect(result.files.map((file) => file.path)).toEqual([
      ".windsurf/skills/toolchain-catalog-research/SKILL.md",
    ]);
    const notes = result.notes.join("\n");
    expect(notes).toContain("~/.codeium/windsurf/mcp_config.json");
    expect(notes).toContain('"serverUrl": "https://toolchain.run/api/mcp"');
  });

  it("uses httpUrl (not SSE url) for the gemini target", () => {
    const result = agentInstall("gemini");
    const config = result.files.find((file) => file.path === ".gemini/settings.json");
    expect(config).toBeDefined();
    const parsed = JSON.parse(config?.content ?? "{}");
    expect(parsed.mcpServers.toolchain).toEqual({ httpUrl: "https://toolchain.run/api/mcp" });
  });

  it("emits Copilot instructions plus a portable mcpServers snippet, no invented file", () => {
    const result = agentInstall("copilot");
    expect(result.files.map((file) => file.path)).toEqual([".github/copilot-instructions.md"]);
    const notes = result.notes.join("\n");
    expect(notes).toContain("~/.copilot/mcp-config.json");
    expect(notes).toContain('"type": "http"');
    expect(notes).toContain("https://toolchain.run/api/mcp");
  });

  it("uses context_servers/url for the zed target", () => {
    const result = agentInstall("zed");
    const config = result.files.find((file) => file.path === ".zed/settings.json");
    expect(config).toBeDefined();
    const parsed = JSON.parse(config?.content ?? "{}");
    expect(parsed.context_servers.toolchain).toEqual({
      url: "https://toolchain.run/api/mcp",
    });
    expect(result.files.some((file) => file.path === ".agents/toolchain/SKILL.md")).toBe(true);
  });

  it("keeps the SKILL template on the 32-tool surface and lean", () => {
    const skill = agentInstall("claude").files.find((file) =>
      file.path.endsWith("SKILL.md"),
    )?.content;
    expect(skill).toBeDefined();
    expect(skill).toContain("32 tools");
    expect(skill).toContain("check_compatibility");
    expect(skill).toContain("vet_skill");
    expect(skill).toContain("queries:");
    expect(skill).toContain("TOOLCHAIN_PROFILE=core");
    expect(skill).toContain("Pipfile(.lock)");
    expect(skill).toContain("npx @toolchain-run/mcp-server");
    expect(skill?.length).toBeLessThan(1400);
  });

  it("keeps the rules block short", () => {
    expect(AGENT_RULES.length).toBeLessThan(700);
  });

  it("supports antigravity, cline, roo, goose, kiro, profile URLs, and --hooks", () => {
    for (const target of ["antigravity", "cline", "roo", "goose", "kiro"] as const) {
      const res = agentInstall(target, { profile: "firewall" });
      expect(res.files.length).toBeGreaterThan(0);
      const combined = [...res.files.map((f) => f.content), ...res.notes].join("\n");
      expect(combined).toContain("https://toolchain.run/api/mcp/firewall");
    }
    const claudeHooks = agentInstall("claude", { hooks: true });
    expect(claudeHooks.files.some((f) => f.path === ".claude/settings.json")).toBe(true);
    const cursorHooks = agentInstall("cursor", { hooks: true });
    expect(cursorHooks.files.some((f) => f.path === ".cursor/hooks.json")).toBe(true);
  });
});
