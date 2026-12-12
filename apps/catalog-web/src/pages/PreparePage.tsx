import type { ProjectBlueprint } from "@toolchain-run/catalog-core";
import {
  buildOnboardingStarterKit,
  formatBlueprintMarkdown,
  prepareProjectBlueprint,
} from "@toolchain-run/catalog-core";
import type {
  CatalogRecord,
  CollectionManifest,
  PlaybookRecord,
} from "@toolchain-run/catalog-schema/types";
import { Button } from "@toolchain-run/catalog-ui";
import { AlertTriangle, Check, Copy, Download, FileCode2, FileSearch, Layers } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { ManifestAuditPanel } from "../components/ManifestAuditPanel";
import { StatusBadge } from "../components/StatusBadge";
import { fetchCollectionsIndex, fetchPlaybooksIndex, formatPricingModel, repo } from "../data";

const PRESETS: {
  label: string;
  description: string;
  languages: string[];
  deployment: string;
  constraints: string[];
}[] = [
  {
    label: "Multi-tenant SaaS",
    description:
      "Build a multi-tenant SaaS application with authentication, subscriptions, analytics, and an admin dashboard.",
    languages: ["TypeScript"],
    deployment: "cloud",
    constraints: ["open-source-only"],
  },
  {
    label: "Python AI Agent & RAG API",
    description:
      "Build a Python FastAPI backend for RAG retrieval, stateful AI agents, vector search, and LLM evaluation.",
    languages: ["Python"],
    deployment: "self-hosted",
    constraints: ["open-source-only"],
  },
  {
    label: "High-Throughput Edge API",
    description:
      "Build a low-latency TypeScript API with caching, rate limiting, and SQLite or Postgres persistence on edge infrastructure.",
    languages: ["TypeScript"],
    deployment: "edge",
    constraints: ["permissive-license"],
  },
  {
    label: "Self-Hosted Observability & K8s",
    description:
      "Deploy containerized services on Kubernetes with OpenTofu IaC, Prometheus metrics, OpenTelemetry tracing, and GitHub Actions CI.",
    languages: ["Go"],
    deployment: "self-hosted",
    constraints: ["open-source-only", "self-hosted"],
  },
];

const LANGUAGE_OPTIONS = ["TypeScript", "Python", "Rust", "Go", "JavaScript", "SQL"];
const DEPLOYMENT_OPTIONS = [
  { value: "", label: "Any environment" },
  { value: "cloud", label: "Cloud / PaaS" },
  { value: "self-hosted", label: "Self-hosted / Docker" },
  { value: "edge", label: "Edge / Serverless" },
  { value: "linux", label: "Linux / Containers" },
];
const CONSTRAINT_OPTIONS = [
  { id: "open-source-only", label: "Open-source only" },
  { id: "permissive-license", label: "Permissive license (MIT/Apache/BSD)" },
  { id: "self-hosted", label: "Self-hostable required" },
  { id: "acid-transactions", label: "ACID transactions required" },
  { id: "read-only-mcp", label: "Read-only MCP servers only" },
];

function escapeShellDoubleQuoted(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\$/g, "\\$").replace(/`/g, "\\`");
}

export function PreparePage() {
  const [records, setRecords] = useState<CatalogRecord[]>([]);
  const [collections, setCollections] = useState<CollectionManifest[]>([]);
  const [playbooks, setPlaybooks] = useState<PlaybookRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"blueprint" | "audit">("blueprint");

  const [description, setDescription] = useState(PRESETS[0]!.description);
  const [languages, setLanguages] = useState<string[]>(PRESETS[0]!.languages);
  const [deployment, setDeployment] = useState(PRESETS[0]!.deployment);
  const [constraints, setConstraints] = useState<string[]>(PRESETS[0]!.constraints);
  const [existingText, setExistingText] = useState("");
  const [includeSkills, setIncludeSkills] = useState(true);
  const [includeMcp, setIncludeMcp] = useState(true);
  const [copiedMode, setCopiedMode] = useState<"md" | "json" | "agents" | "mcp" | "adr" | null>(
    null,
  );

  useEffect(() => {
    Promise.all([repo.list(), fetchCollectionsIndex(), fetchPlaybooksIndex().catch(() => [])])
      .then(([recs, cols, pbs]) => {
        setRecords(recs);
        setPlaybooks(
          pbs.map((pb) => ({
            schema_version: "1.0.0",
            slug: pb.slug,
            title: pb.title,
            domain: pb.domain,
            summary: pb.summary,
            symptoms: pb.symptoms,
            pitfalls: pb.pitfalls,
            recommended_patterns: pb.recommended_patterns,
            related_resource_ids: pb.related_resource_ids,
            verification_checklist: pb.verification_checklist,
            sources: pb.sources,
            last_reviewed_at: pb.last_reviewed_at,
            body: pb.body,
            path: pb.path,
          })),
        );
        setCollections(
          cols.map((c) => ({
            schema_version: "1.0.0",
            slug: c.slug,
            title: c.title,
            collection_type: c.collection_type,
            summary: c.summary,
            maintained_by: "@maintainers",
            last_reviewed_at: c.last_reviewed_at ?? "",
            members: c.resolved_members.map((m) => ({ id: m.id, role: m.role })),
          })),
        );
      })
      .catch((e) => setError(e instanceof Error ? e.message : String(e)))
      .finally(() => setLoading(false));
  }, []);

  const toggleItem = (list: string[], value: string, setter: (next: string[]) => void) => {
    setter(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
  };

  const blueprint: ProjectBlueprint | null = useMemo(() => {
    if (records.length === 0 || !description.trim()) return null;
    const existing = existingText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    return prepareProjectBlueprint(records, collections, {
      description,
      languages,
      deployment: deployment || undefined,
      constraints,
      existing_stack: existing.length > 0 ? existing : undefined,
      include_skills: includeSkills,
      include_mcp: includeMcp,
      max_candidates_per_layer: 3,
    });
  }, [
    records,
    collections,
    description,
    languages,
    deployment,
    constraints,
    existingText,
    includeSkills,
    includeMcp,
  ]);

  const starterKit = useMemo(
    () => (blueprint ? buildOnboardingStarterKit(blueprint) : null),
    [blueprint],
  );

  const copyExport = async (mode: "md" | "json" | "agents" | "mcp" | "adr") => {
    if (!blueprint || !starterKit) return;
    const payload =
      mode === "md"
        ? formatBlueprintMarkdown(blueprint)
        : mode === "json"
          ? JSON.stringify(blueprint, null, 2)
          : mode === "agents"
            ? starterKit.agents_md
            : mode === "mcp"
              ? starterKit.mcp_json
              : starterKit.adr_md;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedMode(mode);
      window.setTimeout(() => setCopiedMode(null), 1800);
    } catch {
      setCopiedMode(null);
    }
  };

  const downloadText = (
    filename: string,
    content: string,
    mime = "text/markdown;charset=utf-8",
  ) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadMarkdown = () => {
    if (!blueprint) return;
    downloadText("toolchain-engineering-blueprint.md", formatBlueprintMarkdown(blueprint));
  };

  return (
    <div className="space-y-8 pb-14">
      <header className="border-b border-[var(--color-border)] pb-6">
        <p className="font-mono text-xs text-[var(--color-text-muted)]">
          PROJECT PREPARATION ENGINE / ZERO-LLM DETERMINISTIC BLUEPRINT
        </p>
        <h1 className="mt-2 text-2xl font-medium tracking-[-0.03em] text-[var(--color-text)] sm:text-3xl">
          Prepare an engineering blueprint before writing code
        </h1>
        <p className="mt-2 max-w-[70ch] text-sm text-[var(--color-text-muted)]">
          Describe your project and constraints or paste an existing repository manifest. ToolChain
          evaluates all {records.length || 3180} verified catalog records deterministically without
          hardcoding one winner.
        </p>
        <div
          role="tablist"
          aria-label="Project preparation workbench mode"
          className="mt-5 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "blueprint"}
            onClick={() => setActiveTab("blueprint")}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-4 py-2 text-xs font-medium transition-colors ${
              activeTab === "blueprint"
                ? "border-[var(--color-action)] bg-[var(--color-action)] text-[var(--color-on-action)]"
                : "border-[var(--color-border-control)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
            }`}
          >
            <Layers aria-hidden="true" className="h-4 w-4" />
            <span>Blueprint &amp; Starter Kit</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "audit"}
            onClick={() => setActiveTab("audit")}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-4 py-2 text-xs font-medium transition-colors ${
              activeTab === "audit"
                ? "border-[var(--color-action)] bg-[var(--color-action)] text-[var(--color-on-action)]"
                : "border-[var(--color-border-control)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
            }`}
          >
            <FileSearch aria-hidden="true" className="h-4 w-4" />
            <span>Repo Manifest Auditor</span>
          </button>
        </div>
      </header>

      {loading && (
        <p className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-sm text-[var(--color-text-muted)]">
          Loading compiled catalog and curated stacks...
        </p>
      )}
      {error && (
        <p
          role="alert"
          className="rounded-lg border border-[var(--color-danger)] bg-[var(--color-surface)] p-5 text-sm text-[var(--color-danger)]"
        >
          Failed to load catalog for blueprint engine: {error}
        </p>
      )}

      {!loading && !error && activeTab === "audit" && (
        <ManifestAuditPanel records={records} playbooks={playbooks} />
      )}

      {!loading && !error && activeTab === "blueprint" && (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:items-start">
          {/* Left configuration panel */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="space-y-5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5 lg:sticky lg:top-20"
          >
            <div>
              <p className="font-mono text-xs text-[var(--color-text-muted)]">Quick presets</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setDescription(p.description);
                      setLanguages(p.languages);
                      setDeployment(p.deployment);
                      setConstraints(p.constraints);
                    }}
                    className="min-h-[44px] rounded-md border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-3 py-1.5 text-xs text-[var(--color-text)] transition-colors hover:border-[var(--color-border-control)]"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="bp-description"
                className="block text-xs font-medium text-[var(--color-text)]"
              >
                Project description and requirements
              </label>
              <textarea
                id="bp-description"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what you are building, data needs, scale, auth, billing, or AI features..."
                className="w-full rounded-md border border-[var(--color-border-control)] bg-[var(--color-bg)] px-3 py-2 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]"
              />
            </div>

            <fieldset className="space-y-2 border-0 p-0">
              <legend className="text-xs font-medium text-[var(--color-text)]">
                Preferred languages
              </legend>
              <div className="flex flex-wrap gap-1.5">
                {LANGUAGE_OPTIONS.map((lang) => {
                  const active = languages.includes(lang);
                  return (
                    <button
                      key={lang}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleItem(languages, lang, setLanguages)}
                      className={`min-h-[44px] rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                        active
                          ? "bg-[var(--color-action)] text-[var(--color-on-action)]"
                          : "border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-text)] hover:border-[var(--color-border-control)]"
                      }`}
                    >
                      {lang}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="space-y-1.5">
              <label
                htmlFor="bp-deploy"
                className="block text-xs font-medium text-[var(--color-text)]"
              >
                Deployment environment
              </label>
              <select
                id="bp-deploy"
                value={deployment}
                onChange={(e) => setDeployment(e.target.value)}
                className="min-h-[44px] w-full rounded-md border border-[var(--color-border-control)] bg-[var(--color-bg)] px-3 py-2 text-sm text-[var(--color-text)]"
              >
                {DEPLOYMENT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <fieldset className="space-y-2 border-0 p-0">
              <legend className="text-xs font-medium text-[var(--color-text)]">
                Hard constraints
              </legend>
              <div className="space-y-1.5">
                {CONSTRAINT_OPTIONS.map((c) => (
                  <label
                    key={c.id}
                    className="flex min-h-[44px] items-center gap-2 text-xs text-[var(--color-text)]"
                  >
                    <input
                      type="checkbox"
                      checked={constraints.includes(c.id)}
                      onChange={() => toggleItem(constraints, c.id, setConstraints)}
                      className="h-4 w-4 accent-[var(--color-action)]"
                    />
                    <span>{c.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="space-y-1.5">
              <label
                htmlFor="bp-existing"
                className="block text-xs font-medium text-[var(--color-text)]"
              >
                Existing stack (comma-separated names or IDs)
              </label>
              <input
                id="bp-existing"
                type="text"
                value={existingText}
                onChange={(e) => setExistingText(e.target.value)}
                placeholder="e.g. PostgreSQL, tech:nextjs, Vite"
                className="min-h-[44px] w-full rounded-md border border-[var(--color-border-control)] bg-[var(--color-bg)] px-3 py-2 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]"
              />
            </div>

            <div className="flex flex-wrap gap-4 border-t border-[var(--color-border)] pt-3 text-xs">
              <label className="flex min-h-[44px] items-center gap-2 text-[var(--color-text)]">
                <input
                  type="checkbox"
                  checked={includeMcp}
                  onChange={(e) => setIncludeMcp(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-action)]"
                />
                <span>Include MCP servers</span>
              </label>
              <label className="flex min-h-[44px] items-center gap-2 text-[var(--color-text)]">
                <input
                  type="checkbox"
                  checked={includeSkills}
                  onChange={(e) => setIncludeSkills(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-action)]"
                />
                <span>Include Agent Skills</span>
              </label>
            </div>
          </form>

          {/* Right blueprint output */}
          <div className="min-w-0 space-y-6">
            {!blueprint ? (
              <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-sm text-[var(--color-text-muted)]">
                Enter a project description on the left to compile an evidence-backed blueprint.
              </div>
            ) : (
              <>
                <section className="flex flex-col gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <p className="font-mono text-xs text-[var(--color-text-muted)]">
                      {blueprint.layers.length} layers · {blueprint.mcp_servers.length} MCP servers
                      · {blueprint.agent_skills.length} Agent Skills ·{" "}
                      {blueprint.stack_conflicts.length} conflict check(s) ·{" "}
                      {blueprint.unresolved_decisions.length} open decisions
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">{blueprint.note}</p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Button onClick={() => copyExport("md")} aria-live="polite">
                      {copiedMode === "md" ? (
                        <Check aria-hidden="true" className="mr-1.5 h-3.5 w-3.5" />
                      ) : (
                        <Copy aria-hidden="true" className="mr-1.5 h-3.5 w-3.5" />
                      )}
                      {copiedMode === "md" ? "Copied Markdown" : "Copy Markdown"}
                    </Button>
                    <Button variant="ghost" onClick={() => copyExport("json")} aria-live="polite">
                      {copiedMode === "json" ? "Copied JSON" : "Copy JSON"}
                    </Button>
                    <Button variant="ghost" onClick={downloadMarkdown}>
                      <Download aria-hidden="true" className="mr-1.5 h-3.5 w-3.5" />
                      Download .md
                    </Button>
                  </div>
                </section>

                {/* Agent Onboarding Starter Kit (AGENTS.md, .mcp.json, ADR-001) */}
                {starterKit && (
                  <section className="space-y-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h2 className="flex items-center gap-2 text-sm font-medium text-[var(--color-text)]">
                          <FileCode2
                            aria-hidden="true"
                            className="h-4 w-4 text-[var(--color-text-muted)]"
                          />
                          <span>Agent onboarding starter kit</span>
                        </h2>
                        <p className="text-xs text-[var(--color-text-muted)]">
                          Drop verified stack pins, read-only MCP config, and ADR-001 straight into
                          your repository.
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          variant="ghost"
                          onClick={() => copyExport("agents")}
                          aria-live="polite"
                        >
                          {copiedMode === "agents" ? "Copied AGENTS.md" : "Copy AGENTS.md"}
                        </Button>
                        <Button
                          variant="ghost"
                          onClick={() => copyExport("mcp")}
                          aria-live="polite"
                        >
                          {copiedMode === "mcp" ? "Copied .mcp.json" : "Copy .mcp.json"}
                        </Button>
                        <Button
                          variant="ghost"
                          onClick={() => copyExport("adr")}
                          aria-live="polite"
                        >
                          {copiedMode === "adr" ? "Copied ADR-001" : "Copy ADR-001"}
                        </Button>
                        <Button
                          variant="ghost"
                          onClick={() => downloadText("AGENTS.md", starterKit.agents_md)}
                        >
                          <Download aria-hidden="true" className="mr-1.5 h-3.5 w-3.5" />
                          AGENTS.md
                        </Button>
                      </div>
                    </div>
                  </section>
                )}

                {/* Stack Conflicts & Compatibility Warnings */}
                {blueprint.stack_conflicts.length > 0 && (
                  <section className="space-y-2.5 rounded-lg border border-[var(--color-warning)] bg-[var(--color-surface)] p-5">
                    <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--color-warning)]">
                      <AlertTriangle aria-hidden="true" className="h-4 w-4" />
                      <span>
                        Stack compatibility &amp; license alerts ({blueprint.stack_conflicts.length}
                        )
                      </span>
                    </h2>
                    <ul className="space-y-1.5 text-xs text-[var(--color-text)]">
                      {blueprint.stack_conflicts.map((c, idx) => (
                        <li key={`${c.kind}-${idx}`} className="flex items-start gap-2">
                          <span className="rounded border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-1.5 py-0.5 font-mono text-[10px] uppercase">
                            {c.severity}
                          </span>
                          <span>{c.detail}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* Architecture layers */}
                <div className="space-y-4">
                  {blueprint.layers.map((layer) => {
                    const compareIds = layer.candidates.map((c) => c.id).join(",");
                    return (
                      <section
                        key={layer.layer}
                        className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]"
                      >
                        <div className="flex flex-col gap-2 border-b border-[var(--color-border)] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <h2 className="text-base font-medium text-[var(--color-text)]">
                              {layer.label}
                            </h2>
                            <p className="text-xs text-[var(--color-text-muted)]">
                              {layer.purpose}
                            </p>
                          </div>
                          {layer.candidates.length >= 2 && (
                            <Link
                              to={`/compare?ids=${encodeURIComponent(compareIds)}`}
                              className="inline-flex min-h-[44px] shrink-0 items-center rounded-md border border-[var(--color-border-control)] px-3.5 py-2 text-xs font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
                            >
                              Compare options
                            </Link>
                          )}
                        </div>

                        <ul className="divide-y divide-[var(--color-border)]">
                          {layer.candidates.map((c) => (
                            <li key={c.id} className="space-y-2 p-5">
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-2">
                                  <Link
                                    to={`/resources/${encodeURIComponent(c.id)}`}
                                    className="text-sm font-medium text-[var(--color-text)] underline decoration-[var(--color-border-control)] underline-offset-4 hover:decoration-[var(--color-text)]"
                                  >
                                    {c.name}
                                  </Link>
                                  <span className="font-mono text-xs text-[var(--color-text-muted)]">
                                    {c.id}
                                  </span>
                                  <StatusBadge status={c.verification_status} />
                                </div>
                                <span className="font-mono text-xs text-[var(--color-text-muted)]">
                                  v{c.latest_stable ?? "unknown"} · {c.license_spdx ?? "unknown"} ·{" "}
                                  {formatPricingModel(c.pricing_model)}
                                </span>
                              </div>
                              <p className="text-xs text-[var(--color-text-muted)]">{c.summary}</p>
                              <p className="text-xs text-[var(--color-text)]">
                                <span className="font-mono text-[var(--color-text-muted)]">
                                  Matched:{" "}
                                </span>
                                {c.why_matched.join("; ")}
                              </p>
                              {c.tradeoffs[0] && (
                                <p className="text-xs text-[var(--color-text-muted)]">
                                  <span className="font-mono">Trade-off: </span>
                                  {c.tradeoffs[0]}
                                </p>
                              )}
                              <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs">
                                {c.docs_url && (
                                  <a
                                    href={c.docs_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-[var(--color-text)] underline underline-offset-4 hover:opacity-80"
                                  >
                                    Official docs
                                  </a>
                                )}
                                {c.install_command && (
                                  <code className="rounded bg-[var(--color-surface-subtle)] px-2 py-0.5 text-[var(--color-text)]">
                                    {c.install_command}
                                  </code>
                                )}
                              </div>
                            </li>
                          ))}
                        </ul>

                        {layer.unresolved_decision && (
                          <div className="border-t border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-5 py-2.5 text-xs text-[var(--color-text-muted)]">
                            <strong className="font-medium text-[var(--color-text)]">
                              Open decision:
                            </strong>{" "}
                            {layer.unresolved_decision}
                          </div>
                        )}
                      </section>
                    );
                  })}
                </div>

                {/* MCP servers & Agent Skills */}
                {(blueprint.mcp_servers.length > 0 || blueprint.agent_skills.length > 0) && (
                  <div className="grid gap-4 md:grid-cols-2">
                    {blueprint.mcp_servers.length > 0 && (
                      <section className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                        <h2 className="text-sm font-medium text-[var(--color-text)]">
                          Relevant MCP servers
                        </h2>
                        <ul className="mt-3 divide-y divide-[var(--color-border)]">
                          {blueprint.mcp_servers.map((m) => (
                            <li key={m.id} className="space-y-1 py-2.5 first:pt-0 last:pb-0">
                              <Link
                                to={`/resources/${encodeURIComponent(m.id)}`}
                                className="text-xs font-medium text-[var(--color-text)] underline underline-offset-4"
                              >
                                {m.name}
                              </Link>
                              <p className="text-xs text-[var(--color-text-muted)]">{m.summary}</p>
                              {m.security_notes && (
                                <p className="text-xs text-[var(--color-warning)]">
                                  Security: {m.security_notes}
                                </p>
                              )}
                            </li>
                          ))}
                        </ul>
                      </section>
                    )}

                    {blueprint.agent_skills.length > 0 && (
                      <section className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                        <h2 className="text-sm font-medium text-[var(--color-text)]">
                          Relevant Agent Skills
                        </h2>
                        <ul className="mt-3 divide-y divide-[var(--color-border)]">
                          {blueprint.agent_skills.map((s) => (
                            <li key={s.id} className="space-y-1 py-2.5 first:pt-0 last:pb-0">
                              <Link
                                to={`/resources/${encodeURIComponent(s.id)}`}
                                className="text-xs font-medium text-[var(--color-text)] underline underline-offset-4"
                              >
                                {s.name}
                              </Link>
                              <p className="text-xs text-[var(--color-text-muted)]">{s.summary}</p>
                            </li>
                          ))}
                        </ul>
                      </section>
                    )}
                  </div>
                )}

                {/* Security & Unresolved Decisions */}
                <section className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-3">
                  <h2 className="text-sm font-medium text-[var(--color-text)]">
                    Assumptions, security boundaries &amp; CLI equivalent
                  </h2>
                  {blueprint.assumptions.length > 0 && (
                    <ul className="list-disc space-y-1 pl-5 text-xs text-[var(--color-text-muted)]">
                      {blueprint.assumptions.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  )}
                  <pre className="overflow-x-auto rounded-md border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3 font-mono text-xs text-[var(--color-text)]">
                    <code>{`npm run catalog -- prepare "${escapeShellDoubleQuoted(description)}"${
                      languages.length > 0
                        ? ` --lang ${languages.map(escapeShellDoubleQuoted).join(" ")}`
                        : ""
                    }${deployment ? ` --deploy ${escapeShellDoubleQuoted(deployment)}` : ""}`}</code>
                  </pre>
                </section>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
