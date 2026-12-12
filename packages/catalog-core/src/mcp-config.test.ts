import { describe, expect, it } from "vitest";
import type { McpConfigAuditResult, McpConfigEntry, McpConfigFindingCode } from "./mcp-config.js";
import { auditMcpConfigs } from "./mcp-config.js";

const knownVet = () => true;

function configEntry(path: string, content: unknown): McpConfigEntry {
  return {
    path,
    content: typeof content === "string" ? content : (JSON.stringify(content) ?? ""),
  };
}

function codes(result: McpConfigAuditResult, server?: string): McpConfigFindingCode[] {
  return result.findings
    .filter((finding) => server === undefined || finding.server === server)
    .map((finding) => finding.code);
}

// Assembled at runtime so the repo secret scan does not flag the fixtures.
const ENV_SECRET = ["ghp", "_1234567890abcdefghijklmnopqrstuvwxyz"].join("");
const HEADER_SECRET = ["sk-proj-", "abcdefghijklmnopqrstuvwxyz123456"].join("");
const ARG_SECRET = ["sk-live-", "0123456789abcdefghijklmnop"].join("");

describe("config shapes", () => {
  it.each([
    ["Claude project", "/repo/.mcp.json"],
    ["Cursor", "/repo/.cursor/mcp.json"],
    ["Claude Desktop", "/home/user/.config/Claude/claude_desktop_config.json"],
  ])("reads the mcpServers shape from %s", (_label, path) => {
    const result = auditMcpConfigs(
      [
        configEntry(path, {
          mcpServers: {
            planner: {
              command: "node",
              args: ["server.js"],
              env: { LOG_LEVEL: "debug" },
            },
          },
        }),
      ],
      { vetServer: knownVet },
    );

    expect(result.configs).toEqual([
      {
        path,
        server_count: 1,
        servers: [
          {
            name: "planner",
            transport: "stdio",
            command_preview: "node server.js",
            env_names: ["LOG_LEVEL"],
            url_host: null,
          },
        ],
      },
    ]);
    expect(result.findings).toEqual([]);
  });

  it("reads VS Code servers with http transport and ignores unrelated keys", () => {
    const result = auditMcpConfigs(
      [
        configEntry("/repo/.vscode/mcp.json", {
          inputs: [{ id: "token", type: "promptString" }],
          servers: {
            docs: {
              type: "http",
              url: "https://mcp.example.com/v1/docs",
              headers: { Authorization: `Bearer \${DOCS_TOKEN}` },
            },
          },
        }),
      ],
      { vetServer: knownVet },
    );

    expect(result.configs[0]?.servers).toEqual([
      {
        name: "docs",
        transport: "http",
        command_preview: "",
        env_names: [],
        url_host: "mcp.example.com",
      },
    ]);
    expect(result.findings).toEqual([]);
  });

  it("reads OpenCode local command arrays and environment names", () => {
    const result = auditMcpConfigs(
      [
        configEntry("/repo/opencode.json", {
          mcp: {
            localdocs: {
              type: "local",
              command: ["npx", "-y", "@scope/docs@2.0.1"],
              environment: { NODE_ENV: "test", DOCS_HOME: "/tmp/docs" },
              enabled: true,
            },
          },
        }),
      ],
      { vetServer: knownVet },
    );

    expect(result.configs[0]?.servers[0]).toEqual({
      name: "localdocs",
      transport: "stdio",
      command_preview: "npx -y @scope/docs@2.0.1",
      env_names: ["DOCS_HOME", "NODE_ENV"],
      url_host: null,
    });
    expect(result.findings).toEqual([]);
  });

  it("reads OpenCode remote servers and does not flag header auth", () => {
    const result = auditMcpConfigs(
      [
        configEntry("/repo/opencode.json", {
          mcp: {
            cloud: {
              type: "remote",
              url: "https://mcp.example.com/v1/cloud",
              headers: { Authorization: `Bearer \${CLOUD_TOKEN}` },
              enabled: true,
            },
          },
        }),
      ],
      { vetServer: knownVet },
    );

    expect(result.configs[0]?.servers[0]).toEqual({
      name: "cloud",
      transport: "http",
      command_preview: "",
      env_names: [],
      url_host: "mcp.example.com",
    });
    expect(result.findings).toEqual([]);
  });
});

describe("JSONC handling", () => {
  it("strips line and block comments plus trailing commas outside strings", () => {
    const content = `{
      // comment with "quotes" and https://example.com
      "mcpServers": {
        /* block comment
           across lines */
        "docs": {
          "type": "http",
          "url": "https://mcp.example.com/v1/docs", // inline comment
          "headers": { "Authorization": "Bearer \${DOCS_TOKEN}" },
        },
      },
    }`;

    const result = auditMcpConfigs([{ path: "/repo/.mcp.json", content }], {
      vetServer: knownVet,
    });

    expect(codes(result, "docs")).toEqual([]);
    expect(result.findings.filter((finding) => finding.code === "manifest-unreadable")).toEqual([]);
    expect(result.configs[0]?.servers[0]).toEqual({
      name: "docs",
      transport: "http",
      command_preview: "",
      env_names: [],
      url_host: "mcp.example.com",
    });
  });

  it("reports malformed content as a finding without throwing", () => {
    const result = auditMcpConfigs([
      { path: "/repo/broken.mcp.json", content: '{ "mcpServers": {' },
      { path: "/repo/array.mcp.json", content: "[]" },
    ]);

    expect(codes(result)).toEqual(["manifest-unreadable", "manifest-unreadable"]);
    expect(result.findings.every((finding) => finding.severity === "medium")).toBe(true);
    expect(result.configs.map((config) => config.server_count)).toEqual([0, 0]);
    expect(result.summary.code_counts["manifest-unreadable"]).toBe(2);
  });
});

describe("secret findings", () => {
  it("masks env and header secrets and lists env names only", () => {
    const result = auditMcpConfigs(
      [
        configEntry("/repo/github.mcp.json", {
          mcpServers: {
            github: {
              command: "node",
              args: ["github.js"],
              env: { GITHUB_TOKEN: ENV_SECRET, LOG_LEVEL: "debug" },
            },
          },
        }),
        configEntry("/repo/search.mcp.json", {
          mcpServers: {
            search: {
              type: "http",
              url: "https://mcp.example.com/v1/search",
              headers: { Authorization: `Bearer ${HEADER_SECRET}` },
            },
          },
        }),
      ],
      { vetServer: knownVet },
    );

    expect(codes(result, "github")).toEqual(["plaintext-secret", "secret-env-name"]);
    expect(codes(result, "search")).toEqual(["plaintext-secret"]);

    const envSecret = result.findings.find(
      (finding) => finding.code === "plaintext-secret" && finding.server === "github",
    );
    expect(envSecret?.detail).toContain("****wxyz");
    expect(envSecret?.detail).not.toContain(ENV_SECRET);

    const envNames = result.findings.find((finding) => finding.code === "secret-env-name");
    expect(envNames?.detail).toContain("GITHUB_TOKEN");
    expect(envNames?.detail).not.toContain(ENV_SECRET);

    const headerSecret = result.findings.find(
      (finding) => finding.code === "plaintext-secret" && finding.server === "search",
    );
    expect(headerSecret?.detail).toContain("****3456");
    expect(headerSecret?.detail).not.toContain(HEADER_SECRET);
  });

  it("masks secret-looking command arguments in the preview", () => {
    const result = auditMcpConfigs(
      [
        configEntry("/repo/.mcp.json", {
          mcpServers: {
            cli: {
              command: "node",
              args: ["server.js", "--token", ARG_SECRET],
            },
          },
        }),
      ],
      { vetServer: knownVet },
    );

    const server = result.configs[0]?.servers[0];
    expect(server?.command_preview).toBe("node server.js --token ****mnop");
    expect(server?.command_preview).not.toContain(ARG_SECRET);
    expect(result.findings).toEqual([]);
  });

  it("never includes full env or header values anywhere in the result", () => {
    const result = auditMcpConfigs(
      [
        configEntry("/repo/leak.mcp.json", {
          mcpServers: {
            runner: {
              command: "node",
              args: ["server.js", "--api-key", ARG_SECRET],
              env: { SERVICE_TOKEN: ENV_SECRET },
            },
            remote: {
              url: "https://mcp.example.com/mcp",
              headers: { "x-api-key": HEADER_SECRET },
            },
          },
        }),
      ],
      { vetServer: knownVet },
    );

    const serialized = JSON.stringify(result);
    for (const secret of [ENV_SECRET, HEADER_SECRET, ARG_SECRET]) {
      expect(serialized).not.toContain(secret);
    }
    expect(serialized).toContain("****");
    expect(result.configs[0]?.servers.map((server) => server.env_names)).toEqual([
      [],
      ["SERVICE_TOKEN"],
    ]);
  });
});

describe("pinning and shell findings", () => {
  it("flags unpinned npx and uvx packages but not pinned ones", () => {
    const result = auditMcpConfigs(
      [
        configEntry("/repo/.mcp.json", {
          mcpServers: {
            "npx-bad": { command: "npx", args: ["-y", "some-pkg"] },
            "npx-good": { command: "npx", args: ["-y", "some-pkg@1.2.3"] },
            "uvx-bad": { command: "uvx", args: ["some-pkg"] },
            "uvx-good": { command: "uvx", args: ["some-pkg==1.2.3"] },
          },
        }),
      ],
      { vetServer: knownVet },
    );

    expect(result.findings.map((finding) => [finding.server, finding.code])).toEqual([
      ["npx-bad", "npx-unpinned"],
      ["uvx-bad", "uvx-unpinned"],
    ]);
  });

  it("flags sh -c and cmd /c but not direct execution", () => {
    const result = auditMcpConfigs(
      [
        configEntry("/repo/.mcp.json", {
          mcpServers: {
            bash: { command: "bash", args: ["-c", "echo hello"] },
            cmd: { command: "cmd.exe", args: ["/c", "echo hello"] },
            direct: { command: "node", args: ["server.js"] },
          },
        }),
      ],
      { vetServer: knownVet },
    );

    expect(result.findings.map((finding) => finding.server)).toEqual(["bash", "cmd"]);
    expect(result.findings.every((finding) => finding.code === "shell-command")).toBe(true);
  });
});

describe("remote findings", () => {
  it("flags remote servers without auth and without a version pin", () => {
    const result = auditMcpConfigs(
      [
        configEntry("/repo/.mcp.json", {
          mcpServers: {
            open: { url: "https://mcp.example.com/mcp" },
            authed: {
              type: "sse",
              url: "https://mcp.example.com/v1/mcp",
              headers: { Authorization: `Bearer \${MCP_TOKEN}` },
            },
          },
        }),
      ],
      { vetServer: knownVet },
    );

    expect(codes(result, "open")).toEqual(["remote-no-auth", "remote-unpinned"]);
    expect(codes(result, "authed")).toEqual([]);

    const noAuth = result.findings.find((finding) => finding.code === "remote-no-auth");
    expect(noAuth?.severity).toBe("high");
    expect(noAuth?.detail).toContain("mcp.example.com");
    expect(noAuth?.detail).not.toContain("/mcp");
  });
});

describe("duplicates and disabled servers", () => {
  it("flags a server configured with different commands across files", () => {
    const entries = [
      configEntry("/repo/a.mcp.json", {
        mcpServers: { shared: { command: "node", args: ["a.js"] } },
      }),
      configEntry("/repo/b.mcp.json", {
        mcpServers: { shared: { command: "node", args: ["b.js"] } },
      }),
    ];

    const result = auditMcpConfigs(entries, { vetServer: knownVet });

    expect(result.findings).toHaveLength(1);
    expect(result.findings[0]).toMatchObject({
      code: "duplicate-server",
      severity: "medium",
      path: "/repo/b.mcp.json",
      server: "shared",
    });
    expect(result.findings[0]?.detail).toContain("/repo/a.mcp.json");
    expect(result.findings[0]?.detail).not.toContain("b.js");
  });

  it("does not flag identical commands across files", () => {
    const entries = [
      configEntry("/repo/a.mcp.json", {
        mcpServers: { shared: { command: "node", args: ["same.js"] } },
      }),
      configEntry("/repo/b.mcp.json", {
        mcpServers: { shared: { command: "node", args: ["same.js"] } },
      }),
    ];

    expect(codes(auditMcpConfigs(entries, { vetServer: knownVet }))).toEqual([]);
  });

  it("reports disabled OpenCode servers as informational and keeps inventory", () => {
    const result = auditMcpConfigs(
      [
        configEntry("/repo/opencode.json", {
          mcp: {
            cached: { type: "local", command: ["node", "cached.js"], enabled: false },
          },
        }),
      ],
      { vetServer: knownVet },
    );

    expect(result.configs[0]?.server_count).toBe(1);
    expect(result.findings).toEqual([
      {
        severity: "info",
        code: "disabled-server",
        path: "/repo/opencode.json",
        server: "cached",
        detail: "server is disabled (enabled: false)",
      },
    ]);
  });
});

describe("project scope", () => {
  it("flags configs outside cwd but not inside paths", () => {
    const emptyConfig = { mcpServers: {} };
    const result = auditMcpConfigs(
      [
        configEntry("/repo/.mcp.json", emptyConfig),
        configEntry("/repo/.cursor/mcp.json", emptyConfig),
        configEntry("/tmp/elsewhere/mcp.json", emptyConfig),
        configEntry("/repo/../other/mcp.json", emptyConfig),
        configEntry("../evil/.mcp.json", emptyConfig),
      ],
      { cwd: "/repo" },
    );

    expect(result.findings.map((finding) => finding.path)).toEqual([
      "../evil/.mcp.json",
      "/repo/../other/mcp.json",
      "/tmp/elsewhere/mcp.json",
    ]);
    expect(result.findings.every((finding) => finding.code === "config-outside-project")).toBe(
      true,
    );
  });
});

describe("catalog vet integration", () => {
  it("uses an injected lookup and only flags unresolved names", () => {
    const seen: string[] = [];
    const result = auditMcpConfigs(
      [
        configEntry("/repo/.mcp.json", {
          mcpServers: {
            known: { command: "node", args: ["known.js"] },
            unknown: { command: "node", args: ["unknown.js"] },
          },
        }),
      ],
      {
        vetServer: (name) => {
          seen.push(name);
          return name === "known";
        },
      },
    );

    expect(seen).toEqual(["known", "unknown"]);
    expect(codes(result)).toEqual(["unknown-server"]);
    expect(result.findings[0]?.server).toBe("unknown");
  });

  it("flags every server when no lookup is provided", () => {
    const result = auditMcpConfigs([
      configEntry("/repo/.mcp.json", {
        mcpServers: {
          one: { command: "node", args: ["one.js"] },
          two: { command: "node", args: ["two.js"] },
        },
      }),
    ]);

    expect(codes(result)).toEqual(["unknown-server", "unknown-server"]);
  });

  it("treats a throwing lookup as unresolved without throwing", () => {
    const result = auditMcpConfigs(
      [
        configEntry("/repo/.mcp.json", {
          mcpServers: { one: { command: "node", args: ["one.js"] } },
        }),
      ],
      {
        vetServer: (): boolean => {
          throw new Error("lookup failed");
        },
      },
    );

    expect(codes(result)).toEqual(["unknown-server"]);
  });
});

describe("determinism and summary", () => {
  it("returns the same result regardless of entry order", () => {
    const entries = [
      configEntry("/repo/b.mcp.json", {
        mcpServers: {
          zeta: { command: "bash", args: ["-c", "echo hi"] },
          alpha: { url: "https://mcp.example.com/mcp" },
        },
      }),
      configEntry("/repo/a.mcp.json", {
        mcpServers: {
          beta: { command: "npx", args: ["-y", "unpinned-pkg"] },
          alpha: { command: "node", args: ["alpha.js"] },
        },
      }),
    ];

    const forward = auditMcpConfigs(entries);
    const reversed = auditMcpConfigs([...entries].reverse());

    expect(reversed).toEqual(forward);
    expect(forward.configs.map((config) => config.path)).toEqual([
      "/repo/a.mcp.json",
      "/repo/b.mcp.json",
    ]);
    const sortedKeys = forward.findings.map(
      (finding) => `${finding.path}|${finding.code}|${finding.server ?? ""}`,
    );
    expect(sortedKeys).toEqual([...sortedKeys].sort());
  });

  it("counts configs, servers, findings, severities, and codes", () => {
    const result = auditMcpConfigs(
      [
        configEntry("/repo/.mcp.json", {
          mcpServers: {
            shell: { command: "bash", args: ["-c", "echo hi"] },
            tools: { command: "npx", args: ["-y", "unpinned-pkg"] },
            cloud: { url: "https://mcp.example.com/mcp" },
          },
        }),
      ],
      { vetServer: knownVet },
    );

    expect(result.summary).toMatchObject({
      config_count: 1,
      server_count: 3,
      unique_server_count: 3,
      finding_count: 4,
      severity_counts: { high: 1, medium: 3, low: 0, info: 0 },
      ok: false,
    });
    expect(result.summary.code_counts["remote-no-auth"]).toBe(1);
    expect(result.summary.code_counts["remote-unpinned"]).toBe(1);
    expect(result.summary.code_counts["shell-command"]).toBe(1);
    expect(result.summary.code_counts["npx-unpinned"]).toBe(1);
    expect(result.summary.note).toContain("Unknown is not safe");
  });
});
