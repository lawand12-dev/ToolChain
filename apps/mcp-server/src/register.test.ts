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
  const handlers = new Map<string, (args: Record<string, unknown>) => Promise<unknown>>();
  const resources: string[] = [];
  const prompts: string[] = [];
  const server = {
    registerTool: (
      name: string,
      config?: Record<string, unknown>,
      handler?: (args: Record<string, unknown>) => Promise<unknown>,
    ) => {
      tools.push(name);
      if (config) configs.set(name, config);
      if (handler) handlers.set(name, handler);
    },
    registerResource: (name: string) => {
      resources.push(name);
    },
    registerPrompt: (name: string) => {
      prompts.push(name);
    },
  };
  return { server: server as unknown as McpServer, tools, configs, handlers, resources, prompts };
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
    expect(toolNamesForProfile("full")).toHaveLength(8);
  });

  it("registers the 8 engineering-stack tools, 5 resources, and 1 prompt", () => {
    const { server, tools, resources, prompts } = capturingServer();
    registerTools(server, emptySource, { env: { TOOLCHAIN_PROFILE: "core" } });
    expect(tools).toEqual([
      "list_taxonomy",
      "search_resources",
      "get_resource",
      "compare_resources",
      "get_compatibility",
      "select_stack",
      "pin_for",
      "never_use_for",
    ]);
    expect(resources).toHaveLength(5);
    expect(prompts).toEqual(["compare-candidates"]);
  });

  it("annotates every tool read-only/idempotent/closed-world", () => {
    const { server, tools, configs } = capturingServer();
    registerTools(server, emptySource, { env: { TOOLCHAIN_PROFILE: "core" } });
    expect(tools).toHaveLength(8);
    for (const name of tools) {
      expect(configs.get(name)?.["annotations"]).toEqual({
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      });
    }
  });

  it("declares outputSchema on the three main discovery/comparison tools", () => {
    const { server, configs } = capturingServer();
    registerTools(server, emptySource, { env: { TOOLCHAIN_PROFILE: "core" } });
    for (const name of ["search_resources", "get_resource", "compare_resources"]) {
      expect(configs.get(name)?.["outputSchema"], name).toBeDefined();
    }
    for (const name of [
      "list_taxonomy",
      "get_compatibility",
      "select_stack",
      "pin_for",
      "never_use_for",
    ]) {
      expect(configs.get(name)?.["outputSchema"], name).toBeUndefined();
    }
  });
});
