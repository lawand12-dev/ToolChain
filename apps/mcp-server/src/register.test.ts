import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { makeTestRecord } from "@toolchain-run/catalog-core";
import type { PlaybookRecord } from "@toolchain-run/catalog-schema/types";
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
    expect(toolNamesForProfile("firewall")).toHaveLength(9);
    expect(toolNamesForProfile("architect")).toHaveLength(13);
    expect(toolNamesForProfile("full")).toHaveLength(33);
  });

  it("registers all 33 tools under TOOLCHAIN_PROFILE=full, including Phase 5 decision tools, vet_skill, propose_upgrade_patch, and preflight", () => {
    const { server, tools, resources, prompts } = capturingServer();
    registerTools(server, emptySource, { env: { TOOLCHAIN_PROFILE: "full" } });
    expect(tools).toHaveLength(33);
    expect(tools).toContain("vet_skill");
    expect(tools).toContain("propose_upgrade_patch");
    expect(tools).toContain("preflight");
    expect(tools).toContain("pin_for");
    expect(tools).toContain("never_use_for");
    expect(tools).toContain("context_pack");
    expect(tools).toContain("check_compatibility");
    expect(tools).toContain("get_ecosystem");
    expect(tools).toContain("estimate_stack_cost");
    expect(tools).toContain("plan_migration");
    expect(tools).toContain("generate_adr");
    expect(tools).toContain("get_stack_recipe");
    expect(tools).toContain("analyze_stack_health");
    expect(resources).toHaveLength(7);
    expect(prompts).toHaveLength(3);
  });

  it("annotates every tool read-only/idempotent/closed-world", () => {
    const { server, tools, configs } = capturingServer();
    registerTools(server, emptySource, { env: { TOOLCHAIN_PROFILE: "full" } });
    expect(tools).toHaveLength(33);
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

  it("registers only the 8 core tools under TOOLCHAIN_PROFILE=core; prompts gated on their tools", () => {
    const { server, tools, resources, prompts } = capturingServer();
    registerTools(server, emptySource, { env: { TOOLCHAIN_PROFILE: "core" } });
    expect(tools).toEqual([
      "search_resources",
      "get_resource",
      "compare_resources",
      "select_stack",
      "pin_for",
      "never_use_for",
      "audit_project_manifest",
      "preflight",
    ]);
    expect(tools).not.toContain("check_compatibility");
    expect(tools).not.toContain("context_pack");
    expect(resources).toHaveLength(7);
    // Every prompt workflow names a full-profile tool, so the core profile
    // must not advertise prompts that would call unregistered tools.
    expect(prompts).toHaveLength(0);
  });
});

describe("audit_project_manifest register handler (multi-manifest)", () => {
  type AuditResult = {
    structuredContent: {
      manifests_parsed?: { kind: string; dependency_count: number }[];
    };
  };

  function auditHandler() {
    const { server, handlers, configs } = capturingServer();
    registerTools(server, emptySource, { env: { TOOLCHAIN_PROFILE: "full" } });
    const handler = handlers.get("audit_project_manifest");
    if (!handler) throw new Error("audit_project_manifest handler not registered");
    return { handler: handler as (args: Record<string, unknown>) => Promise<AuditResult>, configs };
  }

  it("audits two manifests in one call and combines deps from both", async () => {
    const { handler } = auditHandler();
    const result = await handler({
      manifests: [
        {
          filename: "package.json",
          ecosystem: "npm",
          dependencies: { react: "^19.0.0" },
        },
        {
          filename: "requirements.txt",
          ecosystem: "pypi",
          dependencies: { flask: "3.0.0" },
        },
      ],
    });
    const text = JSON.stringify(result);
    expect(text).toContain("react");
    expect(text).toContain("flask");
    expect(result.structuredContent.manifests_parsed).toHaveLength(2);
    expect(result.structuredContent.manifests_parsed?.map((m) => m.dependency_count)).toEqual([
      1, 1,
    ]);
  });

  it("gives manifests precedence over the legacy singles when both are given", async () => {
    const { handler } = auditHandler();
    const result = await handler({
      filename: "package.json",
      ecosystem: "npm",
      dependencies: { vue: "^3.4.0" },
      manifests: [
        {
          filename: "package.json",
          ecosystem: "npm",
          dependencies: { react: "^19.0.0" },
        },
      ],
    });
    const text = JSON.stringify(result);
    expect(text).toContain("react");
    expect(text).not.toContain('"vue"');
    expect(result.structuredContent.manifests_parsed).toHaveLength(1);
  });

  it("caps manifests at 4 entries and content at 1MB in the input schema", () => {
    const { configs } = auditHandler();
    const inputSchema = configs.get("audit_project_manifest")?.["inputSchema"] as
      | Record<string, { parse: (value: unknown) => unknown }>
      | undefined;
    const manifests = inputSchema?.["manifests"];
    expect(manifests).toBeDefined();
    const entry = { filename: "package.json", dependencies: { react: "^19.0.0" } };
    expect(manifests?.parse([entry, entry, entry, entry])).toHaveLength(4);
    expect(() => manifests?.parse([entry, entry, entry, entry, entry])).toThrow();
    expect(() =>
      manifests?.parse([{ filename: "package.json", content: "x".repeat(1_000_001) }]),
    ).toThrow();
    expect(() =>
      manifests?.parse([{ filename: "x".repeat(201), dependencies: { react: "^19.0.0" } }]),
    ).toThrow();
  });
});

function playbookFixture(slug: string, summary: string): PlaybookRecord {
  return {
    schema_version: "1.0.0",
    slug,
    title: `Playbook ${slug}`,
    domain: "quality",
    summary,
    symptoms: [],
    pitfalls: [],
    recommended_patterns: [],
    related_resource_ids: [],
    verification_checklist: [],
    sources: [],
    last_reviewed_at: "2026-12-01",
    body: "",
    path: `knowledge/problems/${slug}.md`,
  };
}

function pagedSource() {
  const playbooks = Array.from({ length: 6 }, (_, i) =>
    playbookFixture(`pb-${i}`, `Summary ${i} ${"x".repeat(600)}`),
  );
  const records = Array.from({ length: 10 }, (_, i) =>
    makeTestRecord({
      id: `lib:r${i}`,
      name: `R${i}`,
      summary: `Resource ${i} ${"x".repeat(300)}`,
    }),
  );
  return jsonSource({
    records,
    taxonomy: [],
    collections: [],
    playbooks,
    redirects: new Map(),
    redirectsRegistry: { schema_version: "1.0.0", redirects: [] },
    skillMarkdown: "",
  });
}

type PagedResult = {
  structuredContent: {
    playbooks?: { slug: string }[];
    items?: { id: string }[];
    total?: number;
    count?: number;
    total_count?: number;
    offset?: number;
    next_offset?: number;
    truncation?: { dropped: number; hint: string; next_offset?: number };
    dropped?: Record<string, number>;
  };
};

function pagedHandlers() {
  const { server, handlers } = capturingServer();
  registerTools(server, pagedSource(), { env: { TOOLCHAIN_PROFILE: "full" } });
  const get = (name: string) => {
    const handler = handlers.get(name);
    if (!handler) throw new Error(`${name} handler not registered`);
    return handler as (args: Record<string, unknown>) => Promise<PagedResult>;
  };
  return { getPlaybook: get("get_playbook"), getResources: get("get_resources") };
}

describe("get_playbook/get_resources pagination and honest truncation", () => {
  it("pages the playbook index with offset/limit before the budget", async () => {
    const { getPlaybook } = pagedHandlers();
    const page1 = await getPlaybook({ limit: 2, max_tokens: 20000 });
    const sc1 = page1.structuredContent;
    expect(sc1.playbooks?.map((p) => p.slug)).toEqual(["pb-0", "pb-1"]);
    expect(sc1.count).toBe(2);
    expect(sc1.total_count).toBe(6);
    expect(sc1.total).toBe(6);
    expect(sc1.offset).toBe(0);
    expect(sc1.next_offset).toBe(2);
    expect(sc1.truncation).toBeUndefined();

    const page3 = await getPlaybook({ offset: 4, limit: 2, max_tokens: 20000 });
    expect(page3.structuredContent.playbooks?.map((p) => p.slug)).toEqual(["pb-4", "pb-5"]);
    expect(page3.structuredContent.next_offset).toBeUndefined();
    expect(page3.structuredContent.count).toBe(2);
    expect(page3.structuredContent.total_count).toBe(6);
  });

  it("makes a budget-truncated playbook index recoverable via next_offset", async () => {
    const { getPlaybook } = pagedHandlers();
    const capped = await getPlaybook({ max_tokens: 500 });
    const sc = capped.structuredContent;
    const returned = sc.playbooks?.length ?? 0;
    expect(returned).toBeGreaterThan(0);
    expect(returned).toBeLessThan(6);
    expect(sc.total).toBe(returned);
    expect(sc.total_count).toBe(6);
    expect(sc.count).toBe(returned);
    expect(sc.dropped?.["playbooks"]).toBe(6 - returned);
    expect(sc.truncation?.dropped).toBe(6 - returned);
    expect(sc.truncation?.next_offset).toBe(returned);
    expect(sc.truncation?.hint).toContain("offset=");

    const rest = await getPlaybook({
      offset: sc.truncation?.next_offset,
      max_tokens: 20000,
    });
    const restSlugs = rest.structuredContent.playbooks?.map((p) => p.slug) ?? [];
    expect(restSlugs).toHaveLength(6 - returned);
    expect(new Set([...(sc.playbooks?.map((p) => p.slug) ?? []), ...restSlugs]).size).toBe(6);
  });

  it("pages get_resources over the requested ids with offset/limit", async () => {
    const { getResources } = pagedHandlers();
    const ids = Array.from({ length: 10 }, (_, i) => `lib:r${i}`);
    const page = await getResources({ ids, offset: 8, limit: 2, max_tokens: 20000 });
    const sc = page.structuredContent;
    expect(sc.items?.map((item) => item.id)).toEqual(["lib:r8", "lib:r9"]);
    expect(sc.count).toBe(2);
    expect(sc.total_count).toBe(10);
    expect(sc.offset).toBe(8);
    expect(sc.next_offset).toBeUndefined();

    const first = await getResources({ ids, limit: 3, max_tokens: 20000 });
    expect(first.structuredContent.items).toHaveLength(3);
    expect(first.structuredContent.next_offset).toBe(3);
    expect(first.structuredContent.total_count).toBe(10);
  });

  it("never claims 10 when a budget-truncated get_resources returns fewer", async () => {
    const { getResources } = pagedHandlers();
    const ids = Array.from({ length: 10 }, (_, i) => `lib:r${i}`);
    const capped = await getResources({ ids, max_tokens: 500 });
    const sc = capped.structuredContent;
    const returned = sc.items?.length ?? 0;
    expect(returned).toBeGreaterThan(0);
    expect(returned).toBeLessThan(10);
    expect(sc.count).toBe(returned);
    expect(sc.total_count).toBe(10);
    expect(sc.truncation?.dropped).toBe(10 - returned);
    expect(sc.truncation?.next_offset).toBe(returned);

    const rest = await getResources({
      ids,
      offset: sc.truncation?.next_offset,
      max_tokens: 20000,
    });
    const restIds = rest.structuredContent.items?.map((item) => item.id) ?? [];
    expect(restIds).toHaveLength(10 - returned);
    const all = new Set([...(sc.items?.map((item) => item.id) ?? []), ...restIds]);
    expect(all.size).toBe(10);
  });
});
