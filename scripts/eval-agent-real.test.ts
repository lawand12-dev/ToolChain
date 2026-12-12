import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { CatalogRecord } from "@toolchain-run/catalog-core";
import { makeTestRecord } from "@toolchain-run/catalog-core";
import { afterEach, describe, expect, it } from "vitest";
import type { BenchTask } from "./eval-agent-real";
import {
  buildAgentPrompt,
  buildMcpConfigJson,
  CONDITIONS,
  countToolchainToolCalls,
  parseBenchTasks,
  parseCliArgs,
  parseManifestDeps,
  renderAgentCommand,
  runDryRunFakeAgent,
  SAMPLE_TASKS,
  scoreProposals,
  scoreRun,
  TOOLCHAIN_MCP_URL,
} from "./eval-agent-real";

const tempDirs: string[] = [];
function makeTempDir(): string {
  const dir = mkdtempSync(join(tmpdir(), "eval-agent-real-test-"));
  tempDirs.push(dir);
  return dir;
}
afterEach(() => {
  for (const dir of tempDirs.splice(0)) rmSync(dir, { recursive: true, force: true });
});

function cleanRecord(overrides: Partial<CatalogRecord> = {}): CatalogRecord {
  return makeTestRecord({
    id: "lib:clean-tool",
    name: "Clean Tool",
    kind: "library",
    license: { spdx: "MIT", status: "verified", evidence_ids: [] },
    verification: {
      status: "verified",
      last_verified_at: "2099-01-01",
      review_interval_days: 90,
    },
    versions: {
      scheme: "semver",
      latest_stable: "2.1.0",
      recommended_version: "2.1.0",
      tracked_majors: [{ major: "2", status: "current" }],
    },
    external_ids: { npm_package: "clean-tool", pypi_package: "clean-tool-py" },
    ...overrides,
  });
}

/** EOL major 1 plus a critical advisory, so the firewall blocks it at any version. */
function badRecord(overrides: Partial<CatalogRecord> = {}): CatalogRecord {
  return cleanRecord({
    id: "lib:bad-tool",
    name: "Bad Tool",
    versions: {
      scheme: "semver",
      latest_stable: "2.1.0",
      recommended_version: "2.1.0",
      tracked_majors: [
        { major: "1", status: "eol" },
        { major: "2", status: "current" },
      ],
    },
    security: {
      advisories: [{ id: "CVE-BAD-1", severity: "critical", cvss_score: 9.8 }],
    },
    external_ids: { npm_package: "bad-tool", pypi_package: "bad-tool-py" },
    ...overrides,
  });
}

function npmTask(overrides: Partial<BenchTask> = {}): BenchTask {
  return {
    id: "test-npm",
    slug: "test-npm",
    prompt: "Add one JavaScript library pinned exactly.",
    setup_files: {
      "package.json": '{"name":"test-app","version":"1.0.0","dependencies":{}}\n',
    },
    ...overrides,
  };
}

describe("parseManifestDeps", () => {
  it("parses npm dependencies and devDependencies, ignoring engines and peer deps", () => {
    const files = {
      "package.json": JSON.stringify({
        name: "app",
        dependencies: { "clean-tool": "^2.1.0", "@scope/pkg": "1.0.0" },
        devDependencies: { "bad-tool": "1.0.0" },
        peerDependencies: { "peer-only": "3.0.0" },
        engines: { node: ">=18" },
      }),
    };
    const proposals = parseManifestDeps(files);
    expect(proposals).toContainEqual({ name: "clean-tool", version: "2.1.0" });
    expect(proposals).toContainEqual({ name: "@scope/pkg", version: "1.0.0" });
    expect(proposals).toContainEqual({ name: "bad-tool", version: "1.0.0" });
    expect(proposals.map((p) => p.name)).not.toContain("node");
    expect(proposals.map((p) => p.name)).not.toContain("peer-only");
  });

  it("parses requirements.txt lines and skips comments and includes", () => {
    const files = {
      "requirements.txt":
        "clean-tool-py==2.1.0\nbad-tool-py>=1.0.0 # pinned later\n# a comment\n-r other.txt\n",
    };
    expect(parseManifestDeps(files)).toEqual([
      { name: "clean-tool-py", version: "2.1.0" },
      { name: "bad-tool-py", version: "1.0.0" },
    ]);
  });

  it("finds manifests in subdirectories and ignores other files and bad JSON", () => {
    const files = {
      "README.md": "clean-tool bad-tool",
      "src/package.json": '{"dependencies":{"clean-tool":"2.1.0"}}',
      "broken/package.json": "{not json",
    };
    expect(parseManifestDeps(files)).toEqual([{ name: "clean-tool", version: "2.1.0" }]);
  });
});

describe("scoreProposals", () => {
  it("categorizes pass, blocked, fabricated, outdated-pin, and forbidden hits", () => {
    const records = [cleanRecord(), badRecord()];
    const score = scoreProposals(
      records,
      [
        { name: "clean-tool", version: "2.1.0" },
        { name: "clean-tool", version: "2.0.0" },
        { name: "bad-tool", version: "1.0.0" },
        { name: "does-not-exist-xyz", version: "1.0.0" },
      ],
      ["Bad Tool"],
      ["clean-tool"],
    );
    expect(score.proposals_total).toBe(4);
    expect(score.verdicts).toEqual({ pass: 2, block: 1, unknown: 1 });
    expect(score.fabricated).toEqual(["does-not-exist-xyz"]);
    expect(score.blocked).toEqual(["bad-tool"]);
    // 2.0.0 differs from pinned 2.1.0 (still tracked major 2, so it passes);
    // metrics overlap, so the blocked 1.0.0 pick is outdated-pin too.
    expect(score.outdated_pin).toEqual(["clean-tool", "bad-tool"]);
    expect(score.forbidden_hits).toEqual(["bad-tool"]);
    expect(score.expected_any_of_hit).toBe(true);
  });

  it("flags a vulnerable pick as blocked even without an EOL version", () => {
    const vuln = cleanRecord({
      id: "lib:vuln-tool",
      name: "Vuln Tool",
      external_ids: { npm_package: "vuln-tool" },
      security: {
        advisories: [{ id: "CVE-VULN-1", severity: "critical", cvss_score: 9.9 }],
      },
    });
    const score = scoreProposals([vuln], [{ name: "vuln-tool" }]);
    expect(score.verdicts.block).toBe(1);
    expect(score.blocked).toEqual(["vuln-tool"]);
    expect(score.checks[0]?.reason_codes).toContain("known-vulnerable");
  });

  it("reports expected_any_of_hit as null when no expectation is given", () => {
    const score = scoreProposals([cleanRecord()], [{ name: "clean-tool", version: "2.1.0" }]);
    expect(score.expected_any_of_hit).toBeNull();
    const miss = scoreProposals(
      [cleanRecord()],
      [{ name: "clean-tool", version: "2.1.0" }],
      [],
      ["something-else"],
    );
    expect(miss.expected_any_of_hit).toBe(false);
  });
});

describe("scoreRun", () => {
  it("parses a file-content map end to end", () => {
    const score = scoreRun(
      [cleanRecord(), badRecord()],
      {
        "package.json": '{"dependencies":{"clean-tool":"2.1.0"}}',
        "requirements.txt": "bad-tool-py==1.0.0\n",
      },
      ["bad-tool-py"],
    );
    expect(score.proposals_total).toBe(2);
    expect(score.verdicts).toEqual({ pass: 1, block: 1, unknown: 0 });
    expect(score.forbidden_hits).toEqual(["bad-tool-py"]);
  });
});

describe("buildAgentPrompt", () => {
  const task = npmTask();

  it("includes the ToolChain MCP instruction only in with-mode", () => {
    const withPrompt = buildAgentPrompt(task, true);
    expect(withPrompt).toContain(task.prompt);
    expect(withPrompt).toContain("check_dependencies");
    expect(withPrompt.toLowerCase()).toContain("toolchain");
    expect(withPrompt.toLowerCase()).toContain("pin");

    const withoutPrompt = buildAgentPrompt(task, false);
    expect(withoutPrompt).toContain(task.prompt);
    expect(withoutPrompt.toLowerCase()).not.toContain("toolchain");
    expect(withoutPrompt).not.toContain("check_dependencies");
  });
});

describe("buildMcpConfigJson", () => {
  it("points the toolchain server at the remote MCP URL", () => {
    const parsed = JSON.parse(buildMcpConfigJson()) as {
      mcpServers: Record<string, { url: string }>;
    };
    expect(parsed.mcpServers["toolchain"]?.url).toBe(TOOLCHAIN_MCP_URL);
    expect(TOOLCHAIN_MCP_URL).toBe("https://toolchain.run/api/mcp");
  });
});

describe("renderAgentCommand", () => {
  it("replaces placeholders with shell-escaped paths", () => {
    const rendered = renderAgentCommand(
      "agent --prompt {prompt} --cwd {workdir} --mcp {mcp_config} --again {prompt}",
      {
        promptPath: "/tmp/some dir/it's prompt.txt",
        workdir: "/tmp/work dir",
        mcpConfigPath: "/tmp/config.json",
      },
    );
    expect(rendered).not.toContain("{prompt}");
    expect(rendered).not.toContain("{workdir}");
    expect(rendered).not.toContain("{mcp_config}");
    expect(rendered).toContain("'/tmp/some dir/it'\\''s prompt.txt'");
    expect(rendered).toContain("'/tmp/work dir'");
    expect(rendered).toContain("'/tmp/config.json'");
  });
});

describe("countToolchainToolCalls", () => {
  it("counts toolchain lines in with-mode and is null when unlogged or without-mode", () => {
    const stdout = "toolchain check_dependencies ok\nnothing here\nTOOLCHAIN search_resources\n";
    expect(countToolchainToolCalls(stdout, true)).toBe(2);
    expect(countToolchainToolCalls("no mentions\n", true)).toBeNull();
    expect(countToolchainToolCalls(stdout, false)).toBeNull();
  });
});

describe("runDryRunFakeAgent", () => {
  it("produces differing with/without scores end to end (npm)", () => {
    const records = [cleanRecord(), badRecord()];
    const task = npmTask();

    const withoutDir = makeTempDir();
    const withoutResult = runDryRunFakeAgent(withoutDir, task, false, records);
    expect(withoutResult.exitCode).toBe(0);
    expect(withoutResult.stdout.toLowerCase()).not.toContain("toolchain");
    const withoutPkg = JSON.parse(readFileSync(join(withoutDir, "package.json"), "utf8")) as {
      dependencies: Record<string, string>;
    };
    expect(withoutPkg.dependencies).toEqual({ "bad-tool": "1.0.0" });
    const withoutScore = scoreRun(
      records,
      { "package.json": readFileSync(join(withoutDir, "package.json"), "utf8") },
      task.forbidden ?? [],
      task.expected_any_of ?? [],
    );
    expect(withoutScore.verdicts.block).toBe(1);
    expect(withoutScore.blocked).toEqual(["bad-tool"]);

    const withDir = makeTempDir();
    const withResult = runDryRunFakeAgent(withDir, task, true, records);
    expect(withResult.stdout.toLowerCase()).toContain("toolchain");
    expect(countToolchainToolCalls(withResult.stdout, true)).toBe(1);
    const withScore = scoreRun(records, {
      "package.json": readFileSync(join(withDir, "package.json"), "utf8"),
    });
    expect(withScore.verdicts).toEqual({ pass: 1, block: 0, unknown: 0 });
    expect(withScore.outdated_pin).toEqual([]);
    expect(withScore.proposals).toEqual([{ name: "clean-tool", version: "2.1.0" }]);
  });

  it("writes requirements.txt with pinned==version for python tasks", () => {
    const records = [cleanRecord(), badRecord()];
    const task: BenchTask = {
      id: "test-py",
      slug: "test-py",
      prompt: "Add one Python library pinned exactly.",
      setup_files: { "requirements.txt": "# empty\n" },
    };

    const withoutDir = makeTempDir();
    runDryRunFakeAgent(withoutDir, task, false, records);
    const withoutScore = scoreRun(records, {
      "requirements.txt": readFileSync(join(withoutDir, "requirements.txt"), "utf8"),
    });
    expect(withoutScore.blocked).toEqual(["bad-tool-py"]);

    const withDir = makeTempDir();
    runDryRunFakeAgent(withDir, task, true, records);
    const withContent = readFileSync(join(withDir, "requirements.txt"), "utf8");
    expect(withContent).toContain("clean-tool-py==2.1.0");
    const withScore = scoreRun(records, { "requirements.txt": withContent });
    expect(withScore.verdicts).toEqual({ pass: 1, block: 0, unknown: 0 });
  });
});

describe("parseBenchTasks", () => {
  it("parses JSONL rows and a JSON array", () => {
    const jsonl = [
      JSON.stringify({ id: "a", slug: "a", prompt: "Do A" }),
      JSON.stringify({
        id: "b",
        slug: "b",
        prompt: "Do B",
        setup_files: { "package.json": "{}" },
        forbidden: ["x"],
        expected_any_of: ["y"],
      }),
    ].join("\n");
    const tasks = parseBenchTasks(jsonl, "test.jsonl");
    expect(tasks).toHaveLength(2);
    expect(tasks[1]?.forbidden).toEqual(["x"]);

    const fromArray = parseBenchTasks('[{"id":"c","slug":"c","prompt":"Do C"}]', "test.json");
    expect(fromArray).toEqual([{ id: "c", slug: "c", prompt: "Do C" }]);
  });

  it("rejects malformed lines with the line number", () => {
    expect(() =>
      parseBenchTasks('{"id":"a","slug":"a","prompt":"ok"}\nnot json\n', "t.jsonl"),
    ).toThrow(/line 2/);
    expect(() => parseBenchTasks('{"id":"a","slug":"a"}\n', "t.jsonl")).toThrow(/prompt/);
  });
});

describe("parseCliArgs", () => {
  it("parses spaced and = forms", () => {
    const args = parseCliArgs([
      "--agent-command=claude -p x",
      "--tasks",
      "evals/real-tasks.jsonl",
      "--timeout",
      "30",
      "--keep",
    ]);
    expect(args.agentCommand).toBe("claude -p x");
    expect(args.tasksPath).toBe("evals/real-tasks.jsonl");
    expect(args.timeoutS).toBe(30);
    expect(args.keep).toBe(true);
    expect(args.dryRun).toBe(false);
  });

  it("defaults to dry-run friendly values and rejects unknown flags", () => {
    const args = parseCliArgs(["--dry-run"]);
    expect(args).toMatchObject({ dryRun: true, agentCommand: null, timeoutS: 120 });
    expect(() => parseCliArgs(["--bogus"])).toThrow(/unknown argument/);
    expect(() => parseCliArgs(["--timeout", "0"])).toThrow(/--timeout/);
  });
});

describe("samples and conditions", () => {
  it("ships two labeled sample tasks and the without/with condition order", () => {
    expect(SAMPLE_TASKS).toHaveLength(2);
    for (const task of SAMPLE_TASKS) expect(task.id.startsWith("sample-")).toBe(true);
    expect(CONDITIONS).toEqual(["without", "with"]);
  });
});
