import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { CatalogRecord } from "@toolchain-run/catalog-core";
import { makeTestRecord } from "@toolchain-run/catalog-core";
import { afterEach, describe, expect, it } from "vitest";
import type { BenchTask, ConditionRunRecord } from "./eval-agent-real";
import {
  buildAgentPrompt,
  buildMcpConfigJson,
  CONDITIONS,
  countToolchainToolCalls,
  isExactVersionSpec,
  matchesVersionPattern,
  parseBenchTasks,
  parseCliArgs,
  parseManifestDeps,
  renderAgentCommand,
  runDryRunFakeAgent,
  SAMPLE_TASKS,
  scoreProposals,
  scoreRun,
  summarizeByCondition,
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
    expect(proposals).toContainEqual({
      name: "clean-tool",
      version: "2.1.0",
      raw_spec: "^2.1.0",
      spec_is_exact: false,
    });
    expect(proposals).toContainEqual({
      name: "@scope/pkg",
      version: "1.0.0",
      raw_spec: "1.0.0",
      spec_is_exact: true,
    });
    expect(proposals).toContainEqual({
      name: "bad-tool",
      version: "1.0.0",
      raw_spec: "1.0.0",
      spec_is_exact: true,
    });
    expect(proposals.map((p) => p.name)).not.toContain("node");
    expect(proposals.map((p) => p.name)).not.toContain("peer-only");
  });

  it("parses requirements.txt lines and skips comments and includes", () => {
    const files = {
      "requirements.txt":
        "clean-tool-py==2.1.0\nbad-tool-py>=1.0.0 # pinned later\n# a comment\n-r other.txt\n",
    };
    expect(parseManifestDeps(files)).toEqual([
      { name: "clean-tool-py", version: "2.1.0", raw_spec: "==2.1.0", spec_is_exact: true },
      { name: "bad-tool-py", version: "1.0.0", raw_spec: ">=1.0.0", spec_is_exact: false },
    ]);
  });

  it("records raw_spec for bare/latest specs with no extracted version", () => {
    const files = {
      "package.json": '{"dependencies":{"zod":"latest","clean-tool":"*"}}',
      "requirements.txt": "bare-py\n",
    };
    expect(parseManifestDeps(files)).toEqual([
      { name: "zod", raw_spec: "latest", spec_is_exact: false },
      { name: "clean-tool", raw_spec: "*", spec_is_exact: false },
      { name: "bare-py", raw_spec: "*", spec_is_exact: false },
    ]);
  });

  it("finds manifests in subdirectories and ignores other files and bad JSON", () => {
    const files = {
      "README.md": "clean-tool bad-tool",
      "src/package.json": '{"dependencies":{"clean-tool":"2.1.0"}}',
      "broken/package.json": "{not json",
    };
    expect(parseManifestDeps(files)).toEqual([
      { name: "clean-tool", version: "2.1.0", raw_spec: "2.1.0", spec_is_exact: true },
    ]);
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

  it("scores version patterns: major-prefix hit, exact-only miss, forbidden precedence", () => {
    const records = [cleanRecord(), badRecord()];
    const majorHit = scoreProposals(
      records,
      [{ name: "clean-tool", version: "2.1.0" }],
      [],
      [],
      ["2.x"],
    );
    expect(majorHit.version_verdicts).toEqual([
      { name: "clean-tool", version: "2.1.0", version_verdict: "expected_hit" },
    ]);
    expect(majorHit.expected_version_hits).toEqual(["clean-tool"]);
    expect(majorHit.forbidden_version_hits).toEqual([]);

    const exactMiss = scoreProposals(
      records,
      [{ name: "clean-tool", version: "2.0.0" }],
      [],
      [],
      ["2.1.0"],
    );
    expect(exactMiss.version_verdicts[0]?.version_verdict).toBe("neutral");
    expect(exactMiss.expected_version_hits).toEqual([]);

    const minorWildcard = scoreProposals(
      records,
      [{ name: "clean-tool", version: "2.1.9" }],
      [],
      [],
      ["2.1.x"],
    );
    expect(minorWildcard.expected_version_hits).toEqual(["clean-tool"]);

    const forbiddenWins = scoreProposals(
      records,
      [{ name: "bad-tool", version: "1.0.0" }],
      [],
      [],
      ["1.x"],
      ["1.x"],
    );
    expect(forbiddenWins.version_verdicts[0]?.version_verdict).toBe("forbidden_hit");
    expect(forbiddenWins.forbidden_version_hits).toEqual(["bad-tool"]);
    expect(forbiddenWins.expected_version_hits).toEqual([]);

    const noLists = scoreProposals(records, [{ name: "clean-tool", version: "2.1.0" }]);
    expect(noLists.version_verdicts[0]?.version_verdict).toBe("neutral");
    const noVersion = scoreProposals(records, [{ name: "clean-tool" }], [], [], ["2.x"]);
    expect(noVersion.version_verdicts[0]).toEqual({
      name: "clean-tool",
      version: null,
      version_verdict: "neutral",
    });
  });

  it("resolves prose recommended_version via latest_stable and reports pinned_unparseable when no machine pin exists", () => {
    const proseWithLatest = cleanRecord({
      versions: {
        scheme: "semver",
        latest_stable: "8.5.3",
        recommended_version: "8.x (new apps on React 19.2+ / Node 22.22+); 7.x (existing v7 apps)",
        tracked_majors: [{ major: "8", status: "current" }],
      },
    });
    const resolvedScore = scoreProposals(
      [proseWithLatest],
      [{ name: "clean-tool", version: "8.5.3" }],
    );
    expect(resolvedScore.outdated_pin).toEqual([]);
    expect(resolvedScore.pinned_unparseable).toEqual([]);

    const proseOnly = cleanRecord({
      versions: {
        scheme: "semver",
        latest_stable: null,
        recommended_version: "pin third-party actions to full commit SHA",
        tracked_majors: [{ major: "8", status: "current" }],
      },
    });
    const score = scoreProposals([proseOnly], [{ name: "clean-tool", version: "8.5.3" }]);
    expect(score.outdated_pin).toEqual([]);
    expect(score.pinned_unparseable).toEqual(["clean-tool"]);

    const rangePin = cleanRecord({
      versions: {
        scheme: "semver",
        latest_stable: "2.1.0",
        recommended_version: "2.x",
        tracked_majors: [{ major: "2", status: "current" }],
      },
    });
    const rangeScore = scoreProposals([rangePin], [{ name: "clean-tool", version: "2.1.0" }]);
    expect(rangeScore.outdated_pin).toEqual([]);
    expect(rangeScore.pinned_unparseable).toEqual(["clean-tool"]);
  });

  it("counts unpinned proposals from direct version specs", () => {
    const score = scoreProposals(
      [cleanRecord()],
      [
        { name: "clean-tool", version: "2.1.0" },
        { name: "clean-tool", version: "^2.1.0" },
        { name: "clean-tool" },
      ],
    );
    expect(score.unpinned_proposals).toBe(2);
  });
});

describe("matchesVersionPattern and isExactVersionSpec", () => {
  it("matches wildcard segments and exact versions", () => {
    expect(matchesVersionPattern("8.5.3", "8.x")).toBe(true);
    expect(matchesVersionPattern("8.5.3", "8.5.x")).toBe(true);
    expect(matchesVersionPattern("8.5.3", "8.5.3")).toBe(true);
    expect(matchesVersionPattern("8.5.3", "7.x")).toBe(false);
    expect(matchesVersionPattern("8.6.0", "8.5.x")).toBe(false);
    expect(matchesVersionPattern("8.5.3", "8.5")).toBe(true);
    expect(matchesVersionPattern("8", "8.x")).toBe(true);
    expect(matchesVersionPattern(null, "8.x")).toBe(false);
    expect(matchesVersionPattern("latest", "8.x")).toBe(false);
    expect(matchesVersionPattern("v8.5.3", "8.x")).toBe(true);
  });

  it("accepts only bare x.y.z (or ==x.y.z for requirements.txt) as exact", () => {
    expect(isExactVersionSpec("4.6.7")).toBe(true);
    expect(isExactVersionSpec("==4.6.7")).toBe(true);
    expect(isExactVersionSpec("^4.6.7")).toBe(false);
    expect(isExactVersionSpec(">=4.6.7")).toBe(false);
    expect(isExactVersionSpec("latest")).toBe(false);
    expect(isExactVersionSpec("*")).toBe(false);
    expect(isExactVersionSpec("4.6")).toBe(false);
    expect(isExactVersionSpec(null)).toBe(false);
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

  it("threads expected/forbidden versions and raw-spec unpinned counts end to end", () => {
    const score = scoreRun(
      [cleanRecord(), badRecord()],
      {
        "package.json": '{"dependencies":{"clean-tool":"^2.1.0","bad-tool":"1.0.0"}}',
      },
      [],
      [],
      ["2.x"],
      ["1.x"],
    );
    expect(score.version_verdicts.map((v) => v.version_verdict)).toEqual([
      "expected_hit",
      "forbidden_hit",
    ]);
    expect(score.expected_version_hits).toEqual(["clean-tool"]);
    expect(score.forbidden_version_hits).toEqual(["bad-tool"]);
    expect(score.unpinned_proposals).toBe(1);

    const pyScore = scoreRun(
      [cleanRecord()],
      { "requirements.txt": "clean-tool-py==2.1.0\nbare-py\n" },
      [],
      [],
      ["2.x"],
    );
    expect(pyScore.unpinned_proposals).toBe(1);
    expect(pyScore.expected_version_hits).toEqual(["clean-tool-py"]);
  });
});

describe("summarizeByCondition", () => {
  function row(condition: "without" | "with"): ConditionRunRecord {
    return {
      task_id: "t",
      slug: "t",
      condition,
      dry_run: true,
      agent_label: "dry",
      toolchain_tool_calls: null,
      agent_exit_code: 0,
      agent_timed_out: false,
      agent_error: null,
      duration_ms: 1,
      workdir: null,
      prompt: "p",
      proposals: [],
      metrics: {
        proposals_total: 2,
        verdicts: { pass: 1, block: 1, unknown: 0 },
        fabricated: ["x"],
        blocked: ["y"],
        outdated_pin: ["z"],
        forbidden_hits: ["bad-tool"],
        expected_any_of_hit: true,
        expected_version_hits: ["clean-tool"],
        forbidden_version_hits: ["bad-tool"],
        version_verdicts: [],
        unpinned_proposals: 3,
        pinned_unparseable: ["prose-tool"],
      },
      checks: [],
    };
  }

  it("aggregates version hits, unpinned, and pinned_unparseable per condition", () => {
    const summary = summarizeByCondition([row("without"), row("with"), row("with")]);
    expect(summary.without.expected_version_hits).toBe(1);
    expect(summary.without.forbidden_version_hits).toBe(1);
    expect(summary.without.unpinned_proposals).toBe(3);
    expect(summary.without.pinned_unparseable).toBe(1);
    expect(summary.with.expected_version_hits).toBe(2);
    expect(summary.with.forbidden_version_hits).toBe(2);
    expect(summary.with.unpinned_proposals).toBe(6);
    expect(summary.with.pinned_unparseable).toBe(2);
    // Existing aggregates unchanged in shape.
    expect(summary.without.forbidden_hits).toBe(1);
    expect(summary.without.expected_any_of_hits).toBe(1);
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
    expect(withScore.proposals).toEqual([
      { name: "clean-tool", version: "2.1.0", raw_spec: "2.1.0", spec_is_exact: true },
    ]);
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
        expected_versions: ["8.x"],
        forbidden_versions: ["6.x", "4.6.7"],
      }),
    ].join("\n");
    const tasks = parseBenchTasks(jsonl, "test.jsonl");
    expect(tasks).toHaveLength(2);
    expect(tasks[1]?.forbidden).toEqual(["x"]);
    expect(tasks[1]?.expected_versions).toEqual(["8.x"]);
    expect(tasks[1]?.forbidden_versions).toEqual(["6.x", "4.6.7"]);
    expect(tasks[0]?.expected_versions).toBeUndefined();
    expect(tasks[0]?.forbidden_versions).toBeUndefined();

    const fromArray = parseBenchTasks('[{"id":"c","slug":"c","prompt":"Do C"}]', "test.json");
    expect(fromArray).toEqual([{ id: "c", slug: "c", prompt: "Do C" }]);
  });

  it("rejects malformed lines with the line number", () => {
    expect(() =>
      parseBenchTasks('{"id":"a","slug":"a","prompt":"ok"}\nnot json\n', "t.jsonl"),
    ).toThrow(/line 2/);
    expect(() => parseBenchTasks('{"id":"a","slug":"a"}\n', "t.jsonl")).toThrow(/prompt/);
    expect(() =>
      parseBenchTasks('{"id":"a","slug":"a","prompt":"ok","expected_versions":"8.x"}\n', "t.jsonl"),
    ).toThrow(/expected_versions must be a string\[\]/);
    expect(() =>
      parseBenchTasks('{"id":"a","slug":"a","prompt":"ok","forbidden_versions":[6]}\n', "t.jsonl"),
    ).toThrow(/forbidden_versions must be a string\[\]/);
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
