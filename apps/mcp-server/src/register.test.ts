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
  const configs = new Map<string, Record<string, unknown>>();
  const resources: string[] = [];
  const prompts: string[] = [];
  const server = {
    registerTool: (name: string, config?: Record<string, unknown>) => {
      tools.push(name);
      if (config) configs.set(name, config);
    },
    registerResource: (name: string) => {
      resources.push(name);
    },
    registerPrompt: (name: string) => {
      prompts.push(name);
    },
  };
  return { server: server as unknown as McpServer, tools, configs, resources, prompts };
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
  it("resolves TOOLCHAIN_PROFILE=full opt-in and defaults to core", () => {
    expect(resolveToolProfile({ TOOLCHAIN_PROFILE: "full" })).toBe("full");
    expect(resolveToolProfile({})).toBe("core");
    expect(resolveToolProfile({ TOOLCHAIN_PROFILE: "core" })).toBe("core");
    expect(resolveToolProfile({ TOOLCHAIN_PROFILE: "everything" })).toBe("core");
    expect(resolveToolProfile({}, "full")).toBe("full");
    expect(resolveToolProfile({ TOOLCHAIN_PROFILE: "core" }, "full")).toBe("core");
    expect(toolNamesForProfile("core")).toEqual([...CORE_TOOL_NAMES]);
    expect(toolNamesForProfile("full")).toHaveLength(21);
  });

  it("registers all 21 tools under TOOLCHAIN_PROFILE=full, including check_compatibility", () => {
    const { server, tools, resources, prompts } = capturingServer();
    registerTools(server, emptySource, { env: { TOOLCHAIN_PROFILE: "full" } });
    expect(tools).toHaveLength(21);
    expect(tools).toContain("pin_for");
    expect(tools).toContain("never_use_for");
    expect(tools).toContain("context_pack");
    expect(tools).toContain("check_compatibility");
    expect(resources).toHaveLength(7);
    expect(prompts).toHaveLength(3);
  });

  it("annotates every tool read-only/idempotent/closed-world", () => {
    const { server, tools, configs } = capturingServer();
    registerTools(server, emptySource, { env: { TOOLCHAIN_PROFILE: "full" } });
    expect(tools).toHaveLength(21);
    for (const name of tools) {
      expect(configs.get(name)?.["annotations"]).toEqual({
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      });
    }
  });

  it("declares outputSchema only on the six main tools", () => {
    const { server, configs } = capturingServer();
    registerTools(server, emptySource, { env: { TOOLCHAIN_PROFILE: "full" } });
    for (const name of [
      "search_resources",
      "get_resource",
      "compare_resources",
      "check_compatibility",
      "resolve_entity",
      "audit_project_manifest",
    ]) {
      expect(configs.get(name)?.["outputSchema"], name).toBeDefined();
    }
    for (const name of ["list_taxonomy", "get_resources", "get_compatibility", "changes_since"]) {
      expect(configs.get(name)?.["outputSchema"], name).toBeUndefined();
    }
  });

  it("accepts ruby and maven ecosystems on audit_project_manifest", () => {
    const { server, configs } = capturingServer();
    registerTools(server, emptySource, { env: { TOOLCHAIN_PROFILE: "full" } });
    const inputSchema = configs.get("audit_project_manifest")?.["inputSchema"] as
      | Record<string, { parse: (value: unknown) => unknown }>
      | undefined;
    expect(inputSchema?.["ecosystem"]?.parse("ruby")).toBe("ruby");
    expect(inputSchema?.["ecosystem"]?.parse("maven")).toBe("maven");
    expect(() => inputSchema?.["ecosystem"]?.parse("gradle")).toThrow();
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
    expect(tools).not.toContain("pin_for");
    expect(tools).not.toContain("never_use_for");
    expect(tools).not.toContain("context_pack");
    expect(resources).toHaveLength(7);
    expect(prompts).toHaveLength(3);
  });
});
