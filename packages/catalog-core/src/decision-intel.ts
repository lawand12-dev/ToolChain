/**
 * Phase 5 Decision Intelligence & Founder/CTO Tools:
 * - Stack Cost & Scale TCO Estimator (`estimateStackCost`)
 * - Cross-Tool Migration & Exit Planner (`planMigration`)
 * - One-Command ADR Generator (`generateDecisionAdr`)
 * - Stage-Aware End-to-End Stack Recipes (`listStackRecipes`, `getStackRecipe`)
 * - MCP Privilege-Ring Classifier (`classifyMcpPrivilegeRing`)
 * - Stack Health & Concentration Report (`analyzeStackHealth`)
 * - Stack Watchlist / Radar (`diffStackWatchlist`)
 * - Shareable `STACK.md` Generator (`formatStackMarkdown`)
 *
 * 100% deterministic from catalog facts. Unknowns stay explicit; never invents prices or scores.
 */
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { classifyReversibility } from "./adopt.js";
import { recordEdges } from "./edges.js";
import { detectStackConflicts, type StackConflict } from "./impact.js";
import type { PolicyDecision, RepoPolicy } from "./policy.js";
import { extractMajorVersion } from "./version.js";

export type McpPrivilegeRing =
  | "read_only_local"
  | "read_only_remote"
  | "write_workspace"
  | "write_external_saas"
  | "shell_or_secrets_exec"
  | "unknown";

const SHELL_OR_SECRET_PATTERNS =
  /shell|exec|command|terminal|secret|credential|sudo|root|host_write/i;

/** Deterministically grade an MCP server into a least-privilege ring. */
export function classifyMcpPrivilegeRing(record: CatalogRecord): McpPrivilegeRing {
  const explicit = record.spec?.["privilege_ring"];
  if (
    explicit === "read_only_local" ||
    explicit === "read_only_remote" ||
    explicit === "write_workspace" ||
    explicit === "write_external_saas" ||
    explicit === "shell_or_secrets_exec"
  ) {
    return explicit;
  }
  const perms = (record.security?.permissions_required ?? []).join(" ");
  const blast = record.spec?.["blast_radius"] as
    | { filesystem?: string; network?: string; external_mutations?: boolean }
    | undefined;
  if (blast?.filesystem === "host_write" || SHELL_OR_SECRET_PATTERNS.test(perms)) {
    return "shell_or_secrets_exec";
  }
  if (blast?.external_mutations === true || record.spec?.["destructive_tools_present"] === true) {
    return "write_external_saas";
  }
  if (blast?.filesystem === "workspace_write") {
    return "write_workspace";
  }
  const readOnly = record.spec?.["read_only"];
  const execModel = record.security?.execution_model;
  if (readOnly === true) {
    if (execModel === "remote_api" || execModel === "network_service") return "read_only_remote";
    return "read_only_local";
  }
  if (readOnly === false) {
    return execModel === "remote_api" ? "write_external_saas" : "write_workspace";
  }
  return "unknown";
}

export type CostStageForecast = {
  label: string;
  seats: number;
  known_monthly_min_usd: number;
  per_tool: {
    id: string;
    name: string;
    billing_metric: string;
    monthly_min_usd: number | null;
    pricing_traps: string[];
    scale_cost_warning: string | null;
  }[];
};

export type StackCostEstimate = {
  ids: string[];
  missing_ids: string[];
  unknown_cost_ids: string[];
  stages: CostStageForecast[];
  traps_summary: { id: string; name: string; traps: string[]; warning: string | null }[];
  note: string;
};

const DEFAULT_COST_STAGES = [
  { label: "Solo / MVP", seats: 1 },
  { label: "Seed (10 seats)", seats: 10 },
  { label: "Growth (50 seats)", seats: 50 },
];

function toolMonthlyMinForSeats(record: CatalogRecord, seats: number): number | null {
  const pricing = record.pricing;
  if (!pricing) return null;
  if (pricing.model === "open_source_free" || pricing.model === "free") return 0;
  const tiers = pricing.tiers ?? [];
  const numericPrices = tiers
    .map((t) => t.price_usd_month)
    .filter((p): p is number => typeof p === "number" && Number.isFinite(p));
  if (numericPrices.length === 0) return null;

  // For >1 seats on freemium per-seat tools, pick the lowest paid tier when available
  // so Seed/Growth estimates reflect paid team tiers rather than personal $0 free tiers.
  const positivePrices = numericPrices.filter((p) => p > 0);
  const unitPrice =
    seats > 1 && positivePrices.length > 0
      ? Math.min(...positivePrices)
      : Math.min(...numericPrices);

  const metric = pricing.billing_metric ?? "unknown";
  if (metric === "per_seat" || metric === "per_active_user") {
    return Math.round(unitPrice * seats * 100) / 100;
  }
  if (metric === "flat" || metric === "free") {
    return Math.round(unitPrice * 100) / 100;
  }
  // Usage-based or unknown billing metric: return base tier minimum without inventing usage multipliers.
  return Math.round(unitPrice * 100) / 100;
}

/** Deterministic monthly TCO forecast and pricing-trap detector across team growth stages. */
export function estimateStackCost(
  records: CatalogRecord[],
  ids: string[],
  opts: { stages?: { label: string; seats: number }[] } = {},
): StackCostEstimate {
  const byId = new Map(records.map((r) => [r.id, r]));
  const missingIds: string[] = [];
  const selected: CatalogRecord[] = [];
  for (const id of ids) {
    const rec = byId.get(id);
    if (rec) selected.push(rec);
    else missingIds.push(id);
  }

  const stagesInput = opts.stages?.length ? opts.stages : DEFAULT_COST_STAGES;
  const unknownCostIds = selected
    .filter((r) => toolMonthlyMinForSeats(r, 1) === null)
    .map((r) => r.id);

  const stages: CostStageForecast[] = stagesInput.map((stage) => {
    let total = 0;
    const perTool = selected.map((rec) => {
      const est = toolMonthlyMinForSeats(rec, stage.seats);
      if (est !== null) total += est;
      return {
        id: rec.id,
        name: rec.name,
        billing_metric: rec.pricing?.billing_metric ?? "unknown",
        monthly_min_usd: est,
        pricing_traps: [...(rec.pricing?.pricing_traps ?? [])],
        scale_cost_warning: rec.pricing?.scale_cost_warning ?? null,
      };
    });
    return {
      label: stage.label,
      seats: stage.seats,
      known_monthly_min_usd: Math.round(total * 100) / 100,
      per_tool: perTool,
    };
  });

  const trapsSummary = selected
    .filter((r) => (r.pricing?.pricing_traps?.length ?? 0) > 0 || r.pricing?.scale_cost_warning)
    .map((r) => ({
      id: r.id,
      name: r.name,
      traps: [...(r.pricing?.pricing_traps ?? [])],
      warning: r.pricing?.scale_cost_warning ?? null,
    }));

  return {
    ids: selected.map((r) => r.id),
    missing_ids: missingIds,
    unknown_cost_ids: unknownCostIds,
    stages,
    traps_summary: trapsSummary,
    note: "Computed strictly from verified catalog tier minimums; usage-based overages and unpriced enterprise contracts remain explicit unknowns.",
  };
}

export type MigrationPlan = {
  from_id: string;
  from_name: string;
  to_id: string;
  to_name: string;
  relationship_found: string | null;
  relationship_conditions: string | null;
  effort: string;
  source_lock_in: {
    level: string;
    export_formats: string[];
    bulk_export_api: boolean | null;
    self_service_export_without_support: boolean | null;
    notes: string | null;
  };
  target_importers: string[];
  has_direct_importer: boolean;
  escape_hatch: string;
  export_traps: string[];
  dual_write_steps: string[];
  rollback_plan: string[];
  steps: string[];
  risks: string[];
  unknowns: string[];
};

/** Build a deterministic cross-tool migration plan using graph edges, lock-in, and official importers. */
export function planMigration(
  records: CatalogRecord[],
  fromId: string,
  toId: string,
): MigrationPlan | null {
  const byId = new Map(records.map((r) => [r.id, r]));
  const fromRec = byId.get(fromId);
  const toRec = byId.get(toId);
  if (!fromRec || !toRec) return null;

  const directEdge =
    recordEdges(toRec).find(
      (e) =>
        e.target_id === fromRec.id &&
        (e.relation === "migrates_from" || e.relation === "alternative_to"),
    ) ??
    recordEdges(fromRec).find(
      (e) =>
        e.target_id === toRec.id &&
        (e.relation === "alternative_to" || e.relation === "supersedes"),
    ) ??
    null;

  const importers = toRec.human_fit?.official_importers ?? [];
  const hasDirectImporter = importers.some((imp) => {
    const low = imp.toLowerCase();
    return (
      low.includes(fromRec.name.toLowerCase()) ||
      fromRec.name.toLowerCase().includes(low) ||
      (fromRec.aliases ?? []).some((a) => low.includes(a.toLowerCase()))
    );
  });

  const exportFormats = fromRec.lock_in?.export_formats ?? [];
  const effort =
    toRec.human_fit?.migration_effort ?? (fromRec.lock_in?.level === "high" ? "high" : "moderate");

  const steps: string[] = [
    `1. Inventory active workflows, integrations, and custom schemas in ${fromRec.name} before cutting over.`,
    exportFormats.length > 0
      ? `2. Export baseline data from ${fromRec.name} using supported format(s): ${exportFormats.join(", ")}.`
      : `2. Verify data export capabilities from ${fromRec.name} (export formats not yet pinned in catalog).`,
    hasDirectImporter
      ? `3. Run ${toRec.name}'s official importer for ${fromRec.name} into a staging/test workspace first.`
      : `3. Map exported ${fromRec.name} records into ${toRec.name} via ${toRec.agent_access?.api_style && toRec.agent_access.api_style !== "none" ? `${toRec.agent_access.api_style.toUpperCase()} API` : "supported import formats"} in a staging workspace.`,
    `4. Reconnect coding agents and CI automations${toRec.agent_access?.mcp_server_id ? ` (wire ${toRec.agent_access.mcp_server_id})` : ""} and run a bounded dual-run period before retiring ${fromRec.name}.`,
  ];

  const risks: string[] = [];
  if (fromRec.lock_in?.level === "high") {
    risks.push(
      `${fromRec.name} has high lock-in (${fromRec.lock_in.notes ?? "proprietary workflows/state"}).`,
    );
  }
  if (fromRec.lock_in?.self_service_export_without_support === false) {
    risks.push(`${fromRec.name} requires vendor support intervention for full export.`);
  }
  if ((toRec.pricing?.pricing_traps ?? []).length > 0) {
    risks.push(
      `${toRec.name} carries pricing traps: ${(toRec.pricing?.pricing_traps ?? []).join(", ")}.`,
    );
  }
  if (toRec.human_fit?.migration_notes) {
    risks.push(toRec.human_fit.migration_notes);
  }

  const unknowns: string[] = [];
  if (!fromRec.lock_in)
    unknowns.push(`Lock-in portability metadata not recorded for ${fromRec.id}.`);
  if (!toRec.human_fit)
    unknowns.push(`Human migration/importer metadata not recorded for ${toRec.id}.`);
  if (!directEdge)
    unknowns.push(
      `No explicit migrates_from/alternative_to edge links ${fromRec.id} and ${toRec.id}.`,
    );

  const exportTraps: string[] = [];
  if (fromRec.lock_in?.self_service_export_without_support === false) {
    exportTraps.push(`${fromRec.name} requires vendor support intervention for bulk data export.`);
  }
  if (fromRec.lock_in?.bulk_export_api === false) {
    exportTraps.push(`${fromRec.name} lacks a bulk export API; plan paginated or manual exports.`);
  }
  if ((fromRec.pricing?.pricing_traps ?? []).includes("egress_fees")) {
    exportTraps.push(`${fromRec.name} charges egress fees on large data exports.`);
  }
  if ((fromRec.pricing?.pricing_traps ?? []).includes("auto_renewal_trap")) {
    exportTraps.push(
      `${fromRec.name} contract has auto-renewal notice windows; schedule cancellation ahead of cutover.`,
    );
  }

  const dualWriteSteps: string[] = [
    `1. Introduce a thin adapter interface covering both ${fromRec.name} and ${toRec.name}.`,
    `2. Enable shadow/dual writes to ${toRec.name} while keeping ${fromRec.name} as system of record.`,
    `3. Backfill historical records from ${fromRec.name} into ${toRec.name} and run automated parity diffs.`,
    `4. Flip read traffic incrementally (1% -> 25% -> 100%) to ${toRec.name}, then stop writes to ${fromRec.name}.`,
  ];

  const rollbackPlan: string[] = [
    `Keep ${fromRec.name} warm in read-only or reverse-sync mode for at least one full billing/release cycle.`,
    `Define explicit rollback triggers (error-rate spike, latency regression, or parity drift > 0.1%).`,
    `Switch feature flag back to ${fromRec.name} adapter and replay any delta events captured during cutover.`,
  ];

  const escapeHatch = classifyReversibility(fromRec).escape_hatch;

  return {
    from_id: fromRec.id,
    from_name: fromRec.name,
    to_id: toRec.id,
    to_name: toRec.name,
    relationship_found: directEdge?.relation ?? null,
    relationship_conditions: directEdge?.conditions ?? null,
    effort,
    source_lock_in: {
      level: fromRec.lock_in?.level ?? "unknown",
      export_formats: exportFormats,
      bulk_export_api: fromRec.lock_in?.bulk_export_api ?? null,
      self_service_export_without_support:
        fromRec.lock_in?.self_service_export_without_support ?? null,
      notes: fromRec.lock_in?.notes ?? null,
    },
    target_importers: importers,
    has_direct_importer: hasDirectImporter,
    escape_hatch: escapeHatch,
    export_traps: exportTraps,
    dual_write_steps: dualWriteSteps,
    rollback_plan: rollbackPlan,
    steps,
    risks,
    unknowns,
  };
}

/** Render a step-by-step escape & migration playbook in Markdown. */
export function formatMigrationPlaybookMarkdown(plan: MigrationPlan): string {
  const lines = [
    `# Migration Playbook: ${plan.from_name} -> ${plan.to_name}`,
    "",
    `- **From:** \`${plan.from_id}\` (lock-in: ${plan.source_lock_in.level})`,
    `- **To:** \`${plan.to_id}\` (direct importer: ${plan.has_direct_importer ? "yes" : "no"})`,
    `- **Estimated effort:** ${plan.effort}`,
    `- **Graph edge:** ${plan.relationship_found ?? "none recorded"}${plan.relationship_conditions ? ` — ${plan.relationship_conditions}` : ""}`,
    "",
    "## Escape Hatch Pattern",
    "",
    `- ${plan.escape_hatch}`,
    "",
    "## Cutover Steps",
    "",
    ...plan.steps.map((s) => `- ${s}`),
    "",
    "## Dual-Write Cutover Checklist",
    "",
    ...plan.dual_write_steps.map((s) => `- ${s}`),
    "",
    ...(plan.export_traps.length > 0
      ? ["## Data Export & Contract Traps", "", ...plan.export_traps.map((t) => `- ${t}`), ""]
      : []),
    ...(plan.risks.length > 0 ? ["## Risks", "", ...plan.risks.map((r) => `- ${r}`), ""] : []),
    "## Rollback Plan",
    "",
    ...plan.rollback_plan.map((s) => `- ${s}`),
    "",
    ...(plan.unknowns.length > 0
      ? ["## Explicit Unknowns", "", ...plan.unknowns.map((u) => `- ${u}`), ""]
      : []),
  ];
  return `${lines.join("\n")}\n`;
}

export type GeneratedAdr = {
  filename: string;
  markdown: string;
  policy_decision: PolicyDecision;
};

/** Generate a ready-to-commit Markdown ADR plus its matching `.toolchain.json` PolicyDecision entry. */
export function generateDecisionAdr(
  records: CatalogRecord[],
  opts: {
    chosenId: string;
    rejectedIds: string[];
    layer?: string;
    rationale?: string;
    date?: string;
  },
): GeneratedAdr | null {
  const byId = new Map(records.map((r) => [r.id, r]));
  const chosen = byId.get(opts.chosenId);
  if (!chosen) return null;
  const rejected = opts.rejectedIds
    .map((id) => byId.get(id))
    .filter((r): r is CatalogRecord => Boolean(r));

  const date = opts.date?.trim() || new Date().toISOString().slice(0, 10);
  const compactDate = date.replace(/-/g, "");
  const chosenSlug = chosen.id.split(":").pop() ?? chosen.id;
  const rejectedSlug =
    rejected.length > 0
      ? rejected.map((r) => r.id.split(":").pop() ?? r.id).join("-and-")
      : "alternatives";
  const filename = `docs/adr/${compactDate}-choose-${chosenSlug}-over-${rejectedSlug}.md`;
  const layer = opts.layer?.trim() || chosen.subcategory || chosen.primary_category || "stack";

  const citations = (chosen.evidence ?? []).map((e) => `- [${e.id}] ${e.claim} (${e.source_url})`);
  const useWhen = (chosen.fit?.use_when ?? chosen.profile?.use_when ?? []).map(
    (f) => `- ${f.statement}`,
  );
  const tradeoffs = (chosen.fit?.tradeoffs ?? chosen.profile?.tradeoffs ?? []).map(
    (f) => `- ${f.statement}`,
  );
  const avoidWhen = (chosen.fit?.avoid_when ?? chosen.profile?.avoid_when ?? []).map(
    (f) => `- ${f.statement}`,
  );
  const reversibility = classifyReversibility(chosen);
  const checkpoints = chosen.pricing?.cost_checkpoints;
  const costEst = estimateStackCost(records, [chosen.id]);
  const unknowns = chosen.unknowns ?? chosen.profile?.unknowns ?? [];
  const decisionEvents = chosen.decision_events ?? [];

  const costLines = checkpoints
    ? [
        `- **MVP / Solo:** ${checkpoints.mvp_usd_month != null ? `$${checkpoints.mvp_usd_month}/mo` : "unknown"}`,
        `- **Startup (50K MAU / ~10 seats):** ${checkpoints.startup_usd_month != null ? `$${checkpoints.startup_usd_month}/mo` : "unknown"}`,
        `- **Enterprise / Scale:** ${checkpoints.enterprise_usd_month != null ? `$${checkpoints.enterprise_usd_month}/mo` : "unknown"}`,
        ...(checkpoints.notes ? [`- **Cost Notes:** ${checkpoints.notes}`] : []),
      ]
    : costEst.stages.map(
        (stage) =>
          `- **${stage.label}:** ${stage.per_tool[0]?.monthly_min_usd != null ? `~$${stage.per_tool[0].monthly_min_usd}/mo minimum` : "unknown"}`,
      );

  const lines = [
    `# ADR: Choose ${chosen.name} over ${rejected.map((r) => r.name).join(", ") || "Alternatives"}`,
    "",
    `- **Date:** ${date}`,
    `- **Status:** Accepted`,
    `- **Layer:** \`${layer}\``,
    `- **Chosen:** \`${chosen.id}\` (${chosen.versions?.latest_stable ?? "rolling"}, ${chosen.license?.spdx ?? "unknown license"})`,
    `- **Rejected:** ${rejected.length > 0 ? rejected.map((r) => `\`${r.id}\` (${r.name})`).join(", ") : "None specified"}`,
    `- **Reversibility:** \`${reversibility.door}\` — ${reversibility.rationale}`,
    "",
    "## Context",
    "",
    opts.rationale?.trim() ||
      `We evaluated ${[chosen, ...rejected].map((r) => r.name).join(" vs ")} for \`${layer}\` using ToolChain's verified catalog facts.`,
    "",
    "## Decision Drivers",
    "",
    ...(useWhen.length > 0 ? useWhen : ["- Verified catalog fit and team constraints."]),
    "",
    "## Trade-offs, Cost Checkpoints & Lock-in Posture",
    "",
    `- **Pricing:** ${chosen.pricing?.summary ?? chosen.pricing?.model ?? "unknown"}`,
    `- **Pricing Traps:** ${(chosen.pricing?.pricing_traps ?? []).join(", ") || "none recorded"}`,
    ...costLines,
    `- **Lock-in Level:** ${chosen.lock_in?.level ?? "unknown"} (exports: ${(chosen.lock_in?.export_formats ?? []).join(", ") || "unknown"})`,
    `- **Official MCP:** ${chosen.agent_access?.mcp_official === true ? `yes (${chosen.agent_access.mcp_server_id ?? "official"})` : chosen.agent_access?.mcp_official === false ? "no" : "unknown"}`,
    ...tradeoffs,
    "",
    "## Validation Spike & Escape Hatch",
    "",
    ...reversibility.validation_spike.map((s) => `- ${s}`),
    `- **Escape Hatch:** ${reversibility.escape_hatch}`,
    "",
    ...(decisionEvents.length > 0
      ? [
          "## Recent Decision Events",
          "",
          ...decisionEvents.map(
            (ev) => `- [${ev.date}] (${ev.kind}) ${ev.summary} [${ev.evidence_id}]`,
          ),
          "",
        ]
      : []),
    "## Revisit / Exit Triggers",
    "",
    ...(avoidWhen.length > 0
      ? avoidWhen
      : ["- Revisit if team scale, compliance needs, or vendor pricing tier cliffs change."]),
    "",
    "## Explicit Unknowns",
    "",
    ...(unknowns.length > 0 ? unknowns.map((u) => `- ${u}`) : ["- None recorded."]),
    "",
    "## Evidence Citations",
    "",
    ...(citations.length > 0 ? citations : ["- No primary citations recorded."]),
    "",
  ];

  const policyDecision: PolicyDecision = {
    layer,
    chosen_id: chosen.id,
    rejected_ids: rejected.map((r) => r.id),
    rationale: opts.rationale?.trim() || `Adopted ${chosen.name} for ${layer}.`,
    decided_at: date,
    adr_path: filename,
  };

  return { filename, markdown: lines.join("\n"), policy_decision: policyDecision };
}

export type StackRecipeDef = {
  slug: string;
  title: string;
  stage: string;
  summary: string;
  member_ids: string[];
};

export const STACK_RECIPES: readonly StackRecipeDef[] = [
  {
    slug: "solo-saas-mvp",
    title: "Solo SaaS MVP (<$50/mo)",
    stage: "solo",
    summary:
      "Lean TypeScript full-stack SaaS with low ops overhead, free-tier hosting, and fast issue tracking.",
    member_ids: [
      "tech:nextjs",
      "tech:drizzle-orm",
      "tech:postgresql",
      "tech:linear",
      "tech:obsidian",
    ],
  },
  {
    slug: "ai-agent-startup-seed",
    title: "AI Agent Startup (Seed, 2–20 Seats)",
    stage: "startup_2_20",
    summary:
      "Agent-operable stack prioritizing official MCP servers across engineering and product workspaces.",
    member_ids: [
      "tech:nextjs",
      "tech:postgresql",
      "tech:drizzle-orm",
      "tech:linear",
      "tech:notion",
    ],
  },
  {
    slug: "soc2-b2b-enterprise",
    title: "SOC 2 B2B Enterprise Stack",
    stage: "enterprise_200_plus",
    summary:
      "Compliance-first stack with audited SOC 2 Type II / ISO 27001 workflows, sandboxes, and governance.",
    member_ids: ["tech:postgresql", "tech:jira", "tech:notion"],
  },
  {
    slug: "zero-lockin-self-hosted",
    title: "Zero-Lock-in Self-Hosted Stack",
    stage: "startup_2_20",
    summary:
      "Open-source and local-first stack minimizing SaaS vendor lock-in with Docker self-hosting.",
    member_ids: ["tech:postgresql", "tech:affine", "tech:obsidian"],
  },
  {
    slug: "rust-backend-cli",
    title: "Rust Backend & CLI Stack",
    stage: "startup_2_20",
    summary:
      "Memory-safe Rust backend and CLI stack paired with PostgreSQL and Linear issue tracking.",
    member_ids: ["tech:rust", "tech:tokio", "tech:postgresql", "tech:linear"],
  },
] as const;

export function listStackRecipes(): readonly StackRecipeDef[] {
  return STACK_RECIPES;
}

export function getStackRecipe(records: CatalogRecord[], slug: string) {
  const recipe = STACK_RECIPES.find((r) => r.slug === slug);
  if (!recipe) return null;
  const byId = new Map(records.map((r) => [r.id, r]));
  const members = recipe.member_ids.map((id) => {
    const rec = byId.get(id);
    return {
      id,
      found: Boolean(rec),
      name: rec?.name ?? null,
      subcategory: rec?.subcategory ?? null,
      latest_stable: rec?.versions?.latest_stable ?? null,
      license_spdx: rec?.license?.spdx ?? null,
      official_mcp: rec?.agent_access?.mcp_official ?? null,
    };
  });
  const presentIds = members.filter((m) => m.found).map((m) => m.id);
  const cost = estimateStackCost(records, presentIds);
  const conflicts = detectStackConflicts(records, presentIds);
  return { ...recipe, members, cost, conflicts };
}

export type StackHealthReport = {
  stack_ids: string[];
  missing_ids: string[];
  eol_findings: { id: string; installed_version: string; major: string }[];
  advisory_findings: { id: string; max_cvss: number; count: number }[];
  relicense_or_transfer_risks: { id: string; name: string; reasons: string[] }[];
  vendor_concentration: { maintainer: string; count: number; resource_ids: string[] }[];
  lock_in_breakdown: Record<string, number>;
  conflicts: StackConflict[];
  healthy: boolean;
};

/** Comprehensive stack health, concentration, rug-pull, and policy report. */
export function analyzeStackHealth(
  records: CatalogRecord[],
  stackIds: string[],
  opts: { installedVersions?: Record<string, string>; policy?: RepoPolicy } = {},
): StackHealthReport {
  const byId = new Map(records.map((r) => [r.id, r]));
  const missingIds: string[] = [];
  const selected: CatalogRecord[] = [];
  for (const id of stackIds) {
    const rec = byId.get(id);
    if (rec) selected.push(rec);
    else missingIds.push(id);
  }

  const eolFindings: StackHealthReport["eol_findings"] = [];
  const advisoryFindings: StackHealthReport["advisory_findings"] = [];
  const relicenseRisks: StackHealthReport["relicense_or_transfer_risks"] = [];
  const byMaintainer = new Map<string, string[]>();
  const lockInBreakdown: Record<string, number> = { low: 0, medium: 0, high: 0, unknown: 0 };

  for (const rec of selected) {
    const installed = opts.installedVersions?.[rec.id] ?? rec.versions?.latest_stable ?? null;
    const major = extractMajorVersion(installed);
    if (installed && major) {
      const tracked = rec.versions?.tracked_majors ?? [];
      if (tracked.some((m) => m.major === major && m.status === "eol")) {
        eolFindings.push({ id: rec.id, installed_version: installed, major });
      }
    }

    const scores = (rec.security?.advisories ?? [])
      .map((a) => a.cvss_score)
      .filter((s): s is number => typeof s === "number");
    if (scores.length > 0 && Math.max(...scores) >= 7.0) {
      advisoryFindings.push({
        id: rec.id,
        max_cvss: Math.max(...scores),
        count: rec.security?.advisories?.length ?? 0,
      });
    }

    const riskReasons: string[] = [];
    if ((rec.license?.license_history?.length ?? 0) > 0) {
      riskReasons.push("historical license change recorded");
    }
    if (rec.ecosystem_health?.ownership_transfer_flag === true) {
      riskReasons.push("repository ownership transfer flagged");
    }
    if (rec.ecosystem_health?.maintainer_bus_factor === "single_maintainer") {
      riskReasons.push("single-maintainer bus-factor risk");
    }
    if (riskReasons.length > 0) {
      relicenseRisks.push({ id: rec.id, name: rec.name, reasons: riskReasons });
    }

    const maint = rec.maintainer?.name ?? "Unknown";
    byMaintainer.set(maint, [...(byMaintainer.get(maint) ?? []), rec.id]);

    const level = rec.lock_in?.level ?? "unknown";
    lockInBreakdown[level] = (lockInBreakdown[level] ?? 0) + 1;
  }

  const vendorConcentration = [...byMaintainer.entries()]
    .map(([maintainer, resource_ids]) => ({ maintainer, count: resource_ids.length, resource_ids }))
    .sort((a, b) => b.count - a.count || a.maintainer.localeCompare(b.maintainer));

  const conflicts = detectStackConflicts(
    records,
    selected.map((r) => r.id),
    opts.installedVersions,
    {
      policy: opts.policy,
    },
  );

  const healthy =
    eolFindings.length === 0 &&
    advisoryFindings.every((a) => a.max_cvss < (opts.policy?.max_cvss_block ?? 9.0)) &&
    conflicts.every((c) => c.severity !== "error");

  return {
    stack_ids: selected.map((r) => r.id),
    missing_ids: missingIds,
    eol_findings: eolFindings,
    advisory_findings: advisoryFindings,
    relicense_or_transfer_risks: relicenseRisks,
    vendor_concentration: vendorConcentration,
    lock_in_breakdown: lockInBreakdown,
    conflicts,
    healthy,
  };
}

export type WatchlistPin = {
  version?: string | null;
  license_spdx?: string | null;
  has_official_mcp?: boolean | null;
  advisory_ids?: string[];
};

export type WatchlistEvent = {
  id: string;
  name: string;
  event:
    | "major_release"
    | "new_eol_major"
    | "new_advisory"
    | "license_change"
    | "new_official_mcp"
    | "record_deprecated";
  detail: string;
};

/** Diff a pinned project stack against current catalog records to emit only relevant changes. */
export function diffStackWatchlist(
  records: CatalogRecord[],
  pinnedStack: Record<string, WatchlistPin>,
): WatchlistEvent[] {
  const byId = new Map(records.map((r) => [r.id, r]));
  const events: WatchlistEvent[] = [];

  for (const [id, pin] of Object.entries(pinnedStack)) {
    const rec = byId.get(id);
    if (!rec) continue;

    const status = rec.software_status?.state ?? rec.lifecycle.status;
    if (["deprecated", "archived", "discontinued", "unavailable"].includes(status)) {
      events.push({
        id,
        name: rec.name,
        event: "record_deprecated",
        detail: `${rec.name} is now marked "${status}".`,
      });
    }

    const pinMajor = extractMajorVersion(pin.version);
    const curMajor = extractMajorVersion(rec.versions?.latest_stable);
    if (pinMajor && curMajor && pinMajor !== curMajor) {
      events.push({
        id,
        name: rec.name,
        event: "major_release",
        detail: `New major available: pinned ${pin.version} (major ${pinMajor}) -> catalog ${rec.versions?.latest_stable} (major ${curMajor}).`,
      });
    }
    if (
      pinMajor &&
      (rec.versions?.tracked_majors ?? []).some((m) => m.major === pinMajor && m.status === "eol")
    ) {
      events.push({
        id,
        name: rec.name,
        event: "new_eol_major",
        detail: `Pinned major ${pinMajor} (${pin.version}) is now End of Life.`,
      });
    }

    const prevAdv = new Set(pin.advisory_ids ?? []);
    const newAdvs = (rec.security?.advisories ?? []).filter((a) => !prevAdv.has(a.id));
    if (newAdvs.length > 0) {
      events.push({
        id,
        name: rec.name,
        event: "new_advisory",
        detail: `${newAdvs.length} new advisory(ies): ${newAdvs.map((a) => a.id).join(", ")}.`,
      });
    }

    const curSpdx = rec.license?.spdx ?? null;
    if (pin.license_spdx && curSpdx && pin.license_spdx.toUpperCase() !== curSpdx.toUpperCase()) {
      events.push({
        id,
        name: rec.name,
        event: "license_change",
        detail: `License changed from ${pin.license_spdx} to ${curSpdx}.`,
      });
    }

    if (pin.has_official_mcp === false && rec.agent_access?.mcp_official === true) {
      events.push({
        id,
        name: rec.name,
        event: "new_official_mcp",
        detail: `${rec.name} now ships an official MCP server (${rec.agent_access.mcp_server_id ?? "official"}).`,
      });
    }
  }

  return events;
}

/** Generate a clean, evidence-cited shareable `STACK.md` table for humans and coding agents. */
export function formatStackMarkdown(
  records: CatalogRecord[],
  ids: string[],
  opts: { title?: string; installedVersions?: Record<string, string> } = {},
): string {
  const byId = new Map(records.map((r) => [r.id, r]));
  const selected = ids.map((id) => byId.get(id)).filter((r): r is CatalogRecord => Boolean(r));

  const lines = [
    `# ${opts.title?.trim() || "Project Stack"}`,
    "",
    "_Generated by ToolChain from verified catalog records._",
    "",
    "| Tool | Layer | Version | License | Pricing | Official MCP | Lock-in / Exports | Docs |",
    "| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |",
  ];

  for (const rec of selected) {
    const version = opts.installedVersions?.[rec.id] ?? rec.versions?.latest_stable ?? "unknown";
    const mcp =
      rec.agent_access?.mcp_official === true
        ? `yes (${rec.agent_access.mcp_server_id ?? "official"})`
        : rec.agent_access?.mcp_official === false
          ? "no"
          : "unknown";
    const lockIn = `${rec.lock_in?.level ?? "unknown"}${rec.lock_in?.export_formats?.length ? ` (${rec.lock_in.export_formats.join(", ")})` : ""}`;
    const docs = rec.links.documentation ?? rec.links.official_site ?? "";
    lines.push(
      `| **${rec.name}** (\`${rec.id}\`) | ${rec.subcategory ?? rec.primary_category ?? "—"} | ${version} | ${rec.license?.spdx ?? "unknown"} | ${rec.pricing?.model ?? "unknown"} | ${mcp} | ${lockIn} | ${docs ? `[docs](${docs})` : "—"} |`,
    );
  }

  return `${lines.join("\n")}\n`;
}
