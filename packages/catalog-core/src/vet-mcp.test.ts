import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { makeTestRecord } from "./make-test-record";
import type { CatalogRecord } from "./types";
import type { ToolLike } from "./vet-mcp";
import {
  buildLockToolPins,
  canonicalToolFingerprint,
  canonicalToolJson,
  checkToolDimensions,
  checkToolPinning,
  publisherMatch,
  sha256Hex,
  toolFingerprints,
  toolNameCollisions,
  vetMcpServer,
} from "./vet-mcp";

const searchTool: ToolLike = {
  name: "search",
  description: "Search the docs",
  inputSchema: {
    type: "object",
    properties: { q: { type: "string" } },
    required: ["q"],
  },
  annotations: { readOnlyHint: true },
};

const writeTool: ToolLike = {
  name: "write_file",
  description: "Write a file",
  inputSchema: {
    type: "object",
    properties: { path: { type: "string" }, content: { type: "string" } },
    required: ["path", "content"],
  },
};

function mcpRecord(overrides: Partial<CatalogRecord> = {}): CatalogRecord {
  return makeTestRecord({
    id: "mcp:acme-mcp",
    name: "Acme MCP Server",
    kind: "mcp_server",
    maintainer: { name: "Acme", type: "company", url: "https://acme.com" },
    links: {
      official_site: "https://acme.com/docs",
      repository: "https://github.com/acme/acme-mcp",
    },
    spec: {
      transports: ["stdio"],
      read_only: true,
      auth_methods: ["env_var"],
      blast_radius: { filesystem: "workspace", network: "none", external_mutations: false },
    },
    security: { execution_model: "local_code", permissions_required: ["filesystem_workspace"] },
    ...overrides,
  });
}

describe("sha256Hex", () => {
  it("matches NIST vectors", () => {
    expect(sha256Hex("")).toBe("e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855");
    expect(sha256Hex("abc")).toBe(
      "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    );
    expect(sha256Hex("abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq")).toBe(
      "248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1",
    );
  });

  it("matches node:crypto on multi-block UTF-8 input", () => {
    const input = `café ${"x".repeat(200)} — tool definitions`;
    const expected = createHash("sha256").update(input, "utf8").digest("hex");
    expect(sha256Hex(input)).toBe(expected);
  });
});

describe("canonicalToolJson stability", () => {
  it("is invariant under object key order", () => {
    const reordered: ToolLike = {
      annotations: { readOnlyHint: true },
      inputSchema: {
        required: ["q"],
        properties: { q: { type: "string" } },
        type: "object",
      },
      description: "Search the docs",
      name: "search",
    };
    expect(canonicalToolJson([reordered])).toBe(canonicalToolJson([searchTool]));
  });

  it("is invariant under tool list order", () => {
    expect(canonicalToolJson([writeTool, searchTool])).toBe(
      canonicalToolJson([searchTool, writeTool]),
    );
  });

  it("sorts required[] at any nesting depth", () => {
    const a: ToolLike = {
      name: "t",
      inputSchema: {
        type: "object",
        required: ["b", "a"],
        properties: { nested: { type: "object", required: ["y", "x"] } },
      },
    };
    const b: ToolLike = {
      name: "t",
      inputSchema: {
        type: "object",
        required: ["a", "b"],
        properties: { nested: { type: "object", required: ["x", "y"] } },
      },
    };
    expect(canonicalToolJson([a])).toBe(canonicalToolJson([b]));
  });

  it("normalizes NFC composed vs decomposed strings", () => {
    const composed: ToolLike = { name: "caf\u00e9_search", description: "Caf\u00e9 docs" };
    const decomposed: ToolLike = { name: "cafe\u0301_search", description: "Cafe\u0301 docs" };
    expect(canonicalToolJson([composed])).toBe(canonicalToolJson([decomposed]));
  });

  it("drops undefined fields and equates absent description/annotations with null", () => {
    const bare: ToolLike = { name: "t" };
    const explicit: ToolLike = {
      name: "t",
      description: undefined,
      annotations: null,
      extra: undefined,
    };
    expect(canonicalToolJson([bare])).toBe(canonicalToolJson([explicit]));
  });

  it("strips volatile _meta keys", () => {
    const withMeta: ToolLike = { ...searchTool, _meta: { progressToken: 42 } };
    const nestedMeta: ToolLike = {
      ...searchTool,
      inputSchema: { ...(searchTool.inputSchema as object), _meta: { vendor: "x" } },
    };
    expect(canonicalToolJson([withMeta])).toBe(canonicalToolJson([searchTool]));
    expect(canonicalToolJson([nestedMeta])).toBe(canonicalToolJson([searchTool]));
  });

  it("changes fingerprint when description or schema changes", () => {
    const base = canonicalToolFingerprint([searchTool]);
    expect(base).toMatch(/^[a-f0-9]{64}$/);
    expect(base).toBe(
      createHash("sha256")
        .update(canonicalToolJson([searchTool]))
        .digest("hex"),
    );
    expect(
      canonicalToolFingerprint([{ ...searchTool, description: "Search ALL the docs" }]),
    ).not.toBe(base);
    const schemaChanged: ToolLike = {
      ...searchTool,
      inputSchema: {
        type: "object",
        properties: { q: { type: "number" } },
        required: ["q"],
      },
    };
    expect(canonicalToolFingerprint([schemaChanged])).not.toBe(base);
  });

  it("supports an injected hashFn", () => {
    let seen = "";
    const fingerprint = canonicalToolFingerprint([searchTool], (canonical) => {
      seen = canonical;
      return "custom-hash";
    });
    expect(fingerprint).toBe("custom-hash");
    expect(seen).toBe(canonicalToolJson([searchTool]));
  });

  it("derives per-tool fingerprints from single-tool lists", () => {
    const fingerprints = toolFingerprints([writeTool, searchTool]);
    expect(fingerprints.get("search")).toBe(canonicalToolFingerprint([searchTool]));
    expect(fingerprints.get("write_file")).toBe(canonicalToolFingerprint([writeTool]));
    expect(fingerprints.size).toBe(2);
  });
});

describe("checkToolPinning", () => {
  it("reports added, removed, and changed tools sorted by name", () => {
    const pinned = [
      { name: "gone", fingerprint: canonicalToolFingerprint([{ name: "gone" }]) },
      { name: "search", fingerprint: "0".repeat(64) },
    ];
    const findings = checkToolPinning([writeTool, searchTool], pinned);
    expect(findings.map((f) => [f.tool, f.code])).toEqual([
      ["gone", "lock-tool-removed"],
      ["search", "lock-tool-changed"],
      ["write_file", "lock-tool-added"],
    ]);
    for (const finding of findings) expect(finding.detail).toContain(finding.tool);
  });

  it("reports nothing when pinned fingerprints match current tools", () => {
    const tools = [searchTool, writeTool];
    const pinned = tools.map((tool) => ({
      name: tool.name,
      fingerprint: canonicalToolFingerprint([tool]),
    }));
    expect(checkToolPinning(tools, pinned)).toEqual([]);
    expect(checkToolPinning([], [])).toEqual([]);
  });
});

describe("toolNameCollisions", () => {
  it("finds names advertised by more than one server, sorted, ignoring intra-server duplicates", () => {
    const collisions = toolNameCollisions([
      { id: "s2", tools: ["x", "y", "y"] },
      { id: "s1", tools: ["x", "z"] },
      { id: "s3", tools: ["y", "z", "w"] },
    ]);
    expect(collisions).toEqual([
      { tool: "x", server_ids: ["s1", "s2"] },
      { tool: "y", server_ids: ["s2", "s3"] },
      { tool: "z", server_ids: ["s1", "s3"] },
    ]);
    expect(toolNameCollisions([{ id: "only", tools: ["a", "a"] }])).toEqual([]);
  });
});

describe("publisherMatch", () => {
  it("matches when official_site and repository agree with the maintainer", () => {
    const result = publisherMatch(mcpRecord());
    expect(result.verdict).toBe("match");
    expect(result.reasons.some((r) => r.includes("official_site"))).toBe(true);
    expect(result.reasons.some((r) => r.includes("repository"))).toBe(true);
  });

  it("matches on repository owner alone (real-data shape: Atlassian)", () => {
    const record = mcpRecord({
      id: "mcp:atlassian-mcp",
      name: "Atlassian MCP Server",
      maintainer: { name: "Atlassian", type: "company", url: "https://www.atlassian.com" },
      links: { repository: "https://github.com/atlassian/atlassian-mcp-server" },
    });
    expect(publisherMatch(record).verdict).toBe("match");
  });

  it("defaults to unknown without a maintainer field", () => {
    const record = makeTestRecord({ id: "mcp:lonely", kind: "mcp_server", name: "Lonely MCP" });
    const result = publisherMatch(record);
    expect(result.verdict).toBe("unknown");
    expect(result.reasons[0]).toContain("no maintainer field");
  });

  it("defaults to unknown when no signal parses", () => {
    const record = mcpRecord({ links: {} });
    expect(publisherMatch(record).verdict).toBe("unknown");
  });

  it("mismatches only on positive contradiction for a company maintainer", () => {
    const record = mcpRecord({
      links: {
        official_site: "https://totally-unrelated-widgets.com",
        repository: "https://github.com/someone-else/widget",
      },
    });
    const result = publisherMatch(record);
    expect(result.verdict).toBe("mismatch");
    expect(result.reasons.length).toBe(2);
  });

  it("never mismatches an individual maintainer on zero overlap", () => {
    const record = mcpRecord({
      maintainer: { name: "Jane Doe", type: "individual" },
      links: { official_site: "https://photo-blog.example.org" },
    });
    expect(publisherMatch(record).verdict).toBe("unknown");
  });

  it("skips shared hosting domains as publisher signals", () => {
    const record = mcpRecord({ links: { official_site: "https://acme.github.io/docs" } });
    const result = publisherMatch(record);
    expect(result.verdict).toBe("unknown");
    expect(result.reasons.some((r) => r.includes("shared hosting domain"))).toBe(true);
  });
});

describe("vetMcpServer verdict matrix", () => {
  const records = [mcpRecord()];

  it("passes a resolved record with matching publisher and no negative signals", () => {
    const result = vetMcpServer(records, { id: "mcp:acme-mcp" });
    expect(result.verdict).toBe("pass");
    expect(result.record_id).toBe("mcp:acme-mcp");
    expect(result.publisher.verdict).toBe("match");
    expect(result.collisions).toEqual([]);
    expect(result.pinning_findings).toEqual([]);
    expect(result.fingerprint).toBeUndefined();
  });

  it("resolves by case-insensitive name, alias, and id suffix", () => {
    expect(vetMcpServer(records, { name: "ACME MCP SERVER" }).record_id).toBe("mcp:acme-mcp");
    const aliased = [mcpRecord({ aliases: ["Acme Tools"] })];
    expect(vetMcpServer(aliased, { name: "acme tools" }).record_id).toBe("mcp:acme-mcp");
    expect(vetMcpServer(records, { name: "acme-mcp" }).record_id).toBe("mcp:acme-mcp");
  });

  it("passes with unchanged pinned tools and emits the aggregate fingerprint", () => {
    const tools = [searchTool, writeTool];
    const pinnedTools = tools.map((tool) => ({
      name: tool.name,
      fingerprint: canonicalToolFingerprint([tool]),
    }));
    const result = vetMcpServer(records, {
      id: "mcp:acme-mcp",
      configuredTools: tools,
      pinnedTools,
    });
    expect(result.verdict).toBe("pass");
    expect(result.fingerprint).toBe(canonicalToolFingerprint(tools));
  });

  it("warns on pinning drift", () => {
    const result = vetMcpServer(records, {
      id: "mcp:acme-mcp",
      configuredTools: [searchTool],
      pinnedTools: [{ name: "search", fingerprint: "0".repeat(64) }],
    });
    expect(result.verdict).toBe("warn");
    expect(result.pinning_findings.map((f) => f.code)).toEqual(["lock-tool-changed"]);
  });

  it("warns on tool-name collisions involving this server", () => {
    const result = vetMcpServer(records, {
      id: "mcp:acme-mcp",
      configuredTools: [searchTool],
      peerServers: [{ id: "mcp:other", tools: ["search", "other_tool"] }],
    });
    expect(result.verdict).toBe("warn");
    expect(result.collisions).toEqual([
      { tool: "search", server_ids: ["mcp:acme-mcp", "mcp:other"] },
    ]);
  });

  it("warns on publisher mismatch", () => {
    const record = mcpRecord({
      links: {
        official_site: "https://totally-unrelated-widgets.com",
        repository: "https://github.com/someone-else/widget",
      },
    });
    const result = vetMcpServer([record], { id: "mcp:acme-mcp" });
    expect(result.verdict).toBe("warn");
    expect(result.publisher.verdict).toBe("mismatch");
  });

  it("is unknown (never pass) when the record is not found", () => {
    const result = vetMcpServer(records, { name: "nonexistent-xyz" });
    expect(result.verdict).toBe("unknown");
    expect(result.record_id).toBeNull();
    expect(result.vetting).toBeNull();
    expect(result.reasons[0]).toContain("no catalog record matches");
  });

  it("is unknown when the name is ambiguous", () => {
    const dupes = [
      mcpRecord({ id: "mcp:dup-a", name: "Dup MCP" }),
      mcpRecord({ id: "mcp:dup-b", name: "dup mcp" }),
    ];
    const result = vetMcpServer(dupes, { name: "DUP MCP" });
    expect(result.verdict).toBe("unknown");
    expect(result.record_id).toBeNull();
    expect(result.reasons[0]).toContain("multiple catalog records");
  });

  it("is unknown when the publisher cannot be verified and no warn signal fires", () => {
    const lonely = makeTestRecord({ id: "mcp:lonely", kind: "mcp_server", name: "Lonely MCP" });
    const result = vetMcpServer([lonely], { id: "mcp:lonely" });
    expect(result.verdict).toBe("unknown");
    expect(result.publisher.verdict).toBe("unknown");
    expect(result.reasons.some((r) => r.startsWith("publisher unknown"))).toBe(true);
  });

  it("is unknown for a resolved non-mcp_server record", () => {
    const lib = makeTestRecord({ id: "lib:thing", kind: "library", name: "Thing" });
    const result = vetMcpServer([lib], { id: "lib:thing" });
    expect(result.verdict).toBe("unknown");
    expect(result.record_id).toBe("lib:thing");
    expect(result.reasons.some((r) => r.includes('not "mcp_server"'))).toBe(true);
  });

  it("carries firewall vetting facts for resolved mcp_server records", () => {
    const result = vetMcpServer(records, { id: "mcp:acme-mcp" });
    expect(result.vetting).toMatchObject({
      execution_model: "local_code",
      permissions_required: ["filesystem_workspace"],
      read_only: true,
      transports: ["stdio"],
      auth_methods: ["env_var"],
    });
  });
});

function dim(
  dimensions: ReturnType<typeof checkToolDimensions>,
  name: string,
): ReturnType<typeof checkToolDimensions>[number] {
  const found = dimensions.find((d) => d.dimension === name);
  if (!found) throw new Error(`missing dimension ${name}`);
  return found;
}

const cleanTool: ToolLike = {
  name: "search_docs",
  description: "Search the documentation corpus for matching pages",
  inputSchema: { type: "object", properties: { q: { type: "string" } }, required: ["q"] },
  annotations: { readOnlyHint: true },
};

describe("checkToolDimensions", () => {
  it("returns the four dimensions in fixed order, all pass for clean tools", () => {
    const dimensions = checkToolDimensions([cleanTool]);
    expect(dimensions.map((d) => d.dimension)).toEqual([
      "description_presence_and_length",
      "schema_completeness",
      "annotation_hygiene",
      "naming_consistency",
    ]);
    for (const d of dimensions) {
      expect(d.status).toBe("pass");
      expect(d.tools).toEqual([]);
      expect(d.detail).toContain("search_docs");
    }
  });

  it("vacuously passes every dimension for an empty tool list", () => {
    const dimensions = checkToolDimensions([]);
    expect(dimensions).toHaveLength(4);
    for (const d of dimensions) {
      expect(d.status).toBe("pass");
      expect(d.tools).toEqual([]);
    }
  });

  it("never aggregates: dimension objects carry no score-like field", () => {
    for (const d of checkToolDimensions([cleanTool])) {
      expect(Object.keys(d).sort()).toEqual(["detail", "dimension", "status", "tools"]);
    }
  });

  describe("description_presence_and_length", () => {
    it("warns on missing description", () => {
      const tool: ToolLike = {
        name: "no_desc",
        inputSchema: { type: "object", properties: { q: { type: "string" } } },
      };
      const d = dim(checkToolDimensions([tool]), "description_presence_and_length");
      expect(d.status).toBe("warn");
      expect(d.tools).toEqual(["no_desc"]);
      expect(d.detail).toContain("no_desc");
      expect(d.detail).toContain("missing");
    });

    it("warns on null and whitespace-only descriptions", () => {
      const tools: ToolLike[] = [
        { name: "null_desc", description: null },
        { name: "blank_desc", description: "   " },
      ];
      const d = dim(checkToolDimensions(tools), "description_presence_and_length");
      expect(d.status).toBe("warn");
      expect(d.tools).toEqual(["null_desc", "blank_desc"]);
      expect(d.detail).toContain("missing");
    });

    it("warns on descriptions shorter than 20 trimmed chars, with length evidence", () => {
      const d = dim(
        checkToolDimensions([{ name: "write_file", description: "Write a file" }]),
        "description_presence_and_length",
      );
      expect(d.status).toBe("warn");
      expect(d.tools).toEqual(["write_file"]);
      expect(d.detail).toContain("write_file");
      expect(d.detail).toContain("12");
      expect(d.detail).toContain("20");
    });

    it("passes at exactly 20 trimmed chars", () => {
      const tool: ToolLike = {
        name: "exactly_twenty",
        description: "  12345678901234567890  ",
      };
      expect(dim(checkToolDimensions([tool]), "description_presence_and_length").status).toBe(
        "pass",
      );
    });
  });

  describe("schema_completeness", () => {
    it("warns on missing inputSchema", () => {
      const d = dim(
        checkToolDimensions([{ name: "no_schema", description: cleanTool.description }]),
        "schema_completeness",
      );
      expect(d.status).toBe("warn");
      expect(d.tools).toEqual(["no_schema"]);
      expect(d.detail).toContain("missing inputSchema");
    });

    it("warns on empty properties", () => {
      const tool: ToolLike = {
        name: "empty_props",
        description: cleanTool.description,
        inputSchema: { type: "object", properties: {} },
      };
      const d = dim(checkToolDimensions([tool]), "schema_completeness");
      expect(d.status).toBe("warn");
      expect(d.tools).toEqual(["empty_props"]);
      expect(d.detail).toContain("empty properties");
    });

    it("warns when properties is absent on a present schema", () => {
      const tool: ToolLike = {
        name: "no_props",
        description: cleanTool.description,
        inputSchema: { type: "object" },
      };
      const d = dim(checkToolDimensions([tool]), "schema_completeness");
      expect(d.status).toBe("warn");
      expect(d.detail).toContain("no_props");
    });
  });

  describe("annotation_hygiene", () => {
    const hygiene = (tools: ToolLike[]) => dim(checkToolDimensions(tools), "annotation_hygiene");

    it("warns when a destructive-named tool does not declare destructiveHint", () => {
      const explicit = hygiene([{ name: "delete_file", annotations: { destructiveHint: false } }]);
      expect(explicit.status).toBe("warn");
      expect(explicit.tools).toEqual(["delete_file"]);
      expect(explicit.detail).toContain("destructiveHint");

      const absent = hygiene([{ name: "purge_cache" }]);
      expect(absent.status).toBe("warn");
      expect(absent.tools).toEqual(["purge_cache"]);
    });

    it("passes when a destructive-named tool declares destructiveHint", () => {
      const d = hygiene([{ name: "delete_file", annotations: { destructiveHint: true } }]);
      expect(d.status).toBe("pass");
      expect(d.tools).toEqual([]);
    });

    it("warns when a mutating-named tool declares readOnlyHint", () => {
      const d = hygiene([{ name: "write_file", annotations: { readOnlyHint: true } }]);
      expect(d.status).toBe("warn");
      expect(d.tools).toEqual(["write_file"]);
      expect(d.detail).toContain("readOnlyHint");
    });

    it("warns when a read-named tool declares destructiveHint", () => {
      const d = hygiene([{ name: "get_user", annotations: { destructiveHint: true } }]);
      expect(d.status).toBe("warn");
      expect(d.tools).toEqual(["get_user"]);
    });

    it("warns on contradictory readOnlyHint + destructiveHint", () => {
      const d = hygiene([
        { name: "calculate", annotations: { readOnlyHint: true, destructiveHint: true } },
      ]);
      expect(d.status).toBe("warn");
      expect(d.detail).toContain("contradictory");
    });

    it("warns when openWorldHint is set without an external-facing name hint", () => {
      const d = hygiene([{ name: "local_compute", annotations: { openWorldHint: true } }]);
      expect(d.status).toBe("warn");
      expect(d.tools).toEqual(["local_compute"]);
      expect(d.detail).toContain("openWorldHint");
    });

    it("tokenizes camelCase names for hint matching", () => {
      const d = hygiene([{ name: "deleteFile", annotations: {} }]);
      expect(d.status).toBe("warn");
      expect(d.tools).toEqual(["deleteFile"]);
    });
  });

  describe("naming_consistency", () => {
    it("fails on duplicate tool names with count evidence", () => {
      const d = dim(checkToolDimensions([searchTool, { ...searchTool }]), "naming_consistency");
      expect(d.status).toBe("fail");
      expect(d.tools).toEqual(["search"]);
      expect(d.detail).toContain("duplicate");
      expect(d.detail).toContain("2");
    });

    it("fails on empty tool names", () => {
      const d = dim(checkToolDimensions([{ name: "" }]), "naming_consistency");
      expect(d.status).toBe("fail");
      expect(d.detail).toContain("empty");
    });

    it("passes distinct names, including case-distinct names", () => {
      const d = dim(
        checkToolDimensions([{ name: "Search" }, { name: "search" }, { name: "write" }]),
        "naming_consistency",
      );
      expect(d.status).toBe("pass");
    });
  });
});

describe("vetMcpServer dimensions integration", () => {
  const records = [mcpRecord()];

  it("returns per-dimension results alongside existing fields, verdict unchanged", () => {
    const result = vetMcpServer(records, {
      id: "mcp:acme-mcp",
      configuredTools: [searchTool, writeTool],
    });
    expect(result.verdict).toBe("pass");
    expect(result.dimensions.map((d) => [d.dimension, d.status])).toEqual([
      ["description_presence_and_length", "warn"],
      ["schema_completeness", "pass"],
      ["annotation_hygiene", "pass"],
      ["naming_consistency", "pass"],
    ]);
    expect(result.fingerprint).toBe(canonicalToolFingerprint([searchTool, writeTool]));
  });

  it("returns an empty dimensions array when no tools are supplied", () => {
    const result = vetMcpServer(records, { id: "mcp:acme-mcp" });
    expect(result.dimensions).toEqual([]);
    expect(result.lock_tool_pins).toBeUndefined();
  });

  it("exposes no aggregate score field anywhere on the result", () => {
    const result = vetMcpServer(records, {
      id: "mcp:acme-mcp",
      configuredTools: [cleanTool],
    });
    for (const key of Object.keys(result)) {
      expect(key.toLowerCase()).not.toContain("score");
      expect(key.toLowerCase()).not.toContain("aggregate");
      expect(key.toLowerCase()).not.toContain("overall");
    }
  });

  it("flags duplicate names as a failing naming dimension without altering the verdict", () => {
    const result = vetMcpServer(records, {
      id: "mcp:acme-mcp",
      configuredTools: [searchTool, { ...searchTool }],
    });
    expect(dim(result.dimensions, "naming_consistency").status).toBe("fail");
  });
});

describe("buildLockToolPins / LockToolPin emission", () => {
  it("emits sorted pins with exact fingerprints, version, and source", () => {
    const pins = buildLockToolPins([writeTool, searchTool], {
      version: "1.2.3",
      source: "mcp:acme-mcp",
    });
    expect(pins.map((p) => p.name)).toEqual(["search", "write_file"]);
    expect(pins[0]?.fingerprint).toBe(canonicalToolFingerprint([searchTool]));
    expect(pins[1]?.fingerprint).toBe(canonicalToolFingerprint([writeTool]));
    for (const pin of pins) {
      expect(pin.version).toBe("1.2.3");
      expect(pin.source).toBe("mcp:acme-mcp");
    }
  });

  it("emits null version/source (honest unknown) when not supplied", () => {
    const pins = buildLockToolPins([searchTool]);
    expect(pins).toEqual([
      {
        name: "search",
        fingerprint: canonicalToolFingerprint([searchTool]),
        version: null,
        source: null,
      },
    ]);
  });

  it("round-trips: emitted pins satisfy checkToolPinning for the same tools", () => {
    const tools = [searchTool, writeTool];
    expect(checkToolPinning(tools, buildLockToolPins(tools, { version: "3.2.1" }))).toEqual([]);
  });

  it("keeps the canonically-last definition for duplicate names (fingerprint semantics)", () => {
    const changed: ToolLike = { ...searchTool, description: "Search ALL the docs carefully" };
    const pins = buildLockToolPins([searchTool, changed]);
    expect(pins).toHaveLength(1);
    // toolFingerprints sorts by name, then canonical JSON; the canonical
    // form of `changed` ("Search ALL…") sorts before `searchTool`
    // ("Search the…"), so the original definition wins, order-independently.
    expect(pins[0]?.fingerprint).toBe(canonicalToolFingerprint([searchTool]));
    expect(buildLockToolPins([changed, searchTool])).toEqual(pins);
  });

  it("supports an injected hashFn", () => {
    const pins = buildLockToolPins([searchTool], { hashFn: () => "injected-hash" });
    expect(pins[0]?.fingerprint).toBe("injected-hash");
  });
});

describe("vetMcpServer lock_tool_pins emission", () => {
  it("pins the exact recommended version from the resolved record, source = record id", () => {
    const record = mcpRecord({
      versions: {
        scheme: "semver",
        latest_stable: "2.1.0",
        recommended_version: "2.0.0",
        tracked_majors: [],
      },
    });
    const result = vetMcpServer([record], {
      id: "mcp:acme-mcp",
      configuredTools: [searchTool, writeTool],
    });
    expect(result.lock_tool_pins?.map((p) => p.name)).toEqual(["search", "write_file"]);
    for (const pin of result.lock_tool_pins ?? []) {
      expect(pin.version).toBe("2.0.0");
      expect(pin.source).toBe("mcp:acme-mcp");
      expect(pin.fingerprint).toMatch(/^[a-f0-9]{64}$/);
    }
    expect(checkToolPinning([searchTool, writeTool], result.lock_tool_pins ?? [])).toEqual([]);
  });

  it("falls back to latest_stable when no recommended_version is recorded", () => {
    const record = mcpRecord({
      versions: { scheme: "semver", latest_stable: "2.1.0", tracked_majors: [] },
    });
    const result = vetMcpServer([record], { id: "mcp:acme-mcp", configuredTools: [searchTool] });
    expect(result.lock_tool_pins?.[0]?.version).toBe("2.1.0");
  });

  it("emits null version and the caller-supplied identity as source when unresolved", () => {
    const result = vetMcpServer([mcpRecord()], {
      name: "nonexistent-xyz",
      configuredTools: [searchTool],
    });
    expect(result.lock_tool_pins).toEqual([
      {
        name: "search",
        fingerprint: canonicalToolFingerprint([searchTool]),
        version: null,
        source: "nonexistent-xyz",
      },
    ]);
  });
});
