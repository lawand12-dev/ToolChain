import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { describe, expect, it } from "vitest";
import {
  CORE_TOOL_NAMES,
  registerTools,
  resolveToolProfile,
  toolNamesForProfile,
} from "./register";
import { jsonSource } from "./source";

function capturingServer() {
  const tools: string[] = [];
  const resources: string[] = [];
  const prompts: string[] = [];
  const server = {
    registerTool: (name: string) => {
      tools.push(name);
    },
    registerResource: (name: string) => {
      resources.push(name);
    },
    registerPrompt: (name: string) => {
      prompts.push(name);
    },
  };
  return { server: server as unknown as McpServer, tools, resources, prompts };
}

const emptySource = jsonSource({
  records: [],
  taxonomy: [],
  collections: [],
  playbooks: [],
  redirects: new Map(),
  redirectsRegistry: { schema_version: "1.0.0", redirects: [] },
  skillMarkdown: "",
});

describe("tool profile registration", () => {
  it("resolves TOOLCHAIN_PROFILE=core and defaults to full", () => {
    expect(resolveToolProfile({ TOOLCHAIN_PROFILE: "core" })).toBe("core");
    expect(resolveToolProfile({})).toBe("full");
    expect(resolveToolProfile({ TOOLCHAIN_PROFILE: "everything" })).toBe("full");
    expect(toolNamesForProfile("core")).toEqual([...CORE_TOOL_NAMES]);
    expect(toolNamesForProfile("full")).toHaveLength(15);
  });

  it("registers all 15 tools by default, including check_compatibility", () => {
    const { server, tools, resources, prompts } = capturingServer();
    registerTools(server, emptySource);
    expect(tools).toHaveLength(15);
    expect(tools).toContain("check_compatibility");
    expect(resources).toHaveLength(7);
    expect(prompts).toHaveLength(3);
  });

  it("registers only the 5 core tools under TOOLCHAIN_PROFILE=core, resources/prompts untouched", () => {
    const { server, tools, resources, prompts } = capturingServer();
    registerTools(server, emptySource, { env: { TOOLCHAIN_PROFILE: "core" } });
    expect(tools).toEqual([
      "search_resources",
      "get_resource",
      "compare_resources",
      "select_stack",
      "audit_project_manifest",
    ]);
    expect(tools).not.toContain("check_compatibility");
    expect(resources).toHaveLength(7);
    expect(prompts).toHaveLength(3);
  });
});
