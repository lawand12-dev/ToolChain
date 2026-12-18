/**
 * Verified Adoption Pack & Principal-Engineer Decision Signals:
 * closes the loop from "which tool should I pick?" to an exact, repo-checked,
 * reversibility-classified, capability-aware adoption bundle.
 */
import type { CapabilityEntry } from "@toolchain-run/catalog-schema";
import { type GeneratedAdr, generateDecisionAdr } from "./decision-intel.js";
import { recordEdges } from "./edges.js";
import type { LicensePolicy } from "./firewall.js";
import { type PinResult, pinFor } from "./pin.js";
import {
  type ConsolidationOpportunity,
  evaluateRepoFit,
  findConsolidationOpportunities,
  type RepoContext,
  type RepoFitAssessment,
} from "./repo-context.js";
import type { CatalogRecord } from "./types.js";

export type ReversibilityDoor = "one_way" | "two_way";

export type ReversibilityAssessment = {
  door: ReversibilityDoor;
  rationale: string;
  validation_spike: string[];
  escape_hatch: string;
};

export type PrincipalDecisionSignals = {
  reversibility: ReversibilityAssessment;
  capabilities: CapabilityEntry[];
  compliance: {
    self_hostable: boolean | null;
    certifications: string[];
    ai_training_opt_out: string | null;
    data_residency_regions: string[];
    byok_supported: boolean | null;
  };
  operability: {
    self_host_complexity: string | null;
    local_dev_parity: string | null;
    min_ops_dependencies: string[];
    uptime_sla_percent: number | null;
  };
  footprint: {
    maintainer_bus_factor: string | null;
    governance_model: string | null;
    release_cadence: string | null;
    lock_in_level: string | null;
    requires_native_build: boolean | null;
  };
};

export type AdoptionPack = {
  id: string;
  name: string;
  kind: string;
  summary: string;
  pin: PinResult;
  repo_fit: RepoFitAssessment | null;
  boring_default_alternatives: ConsolidationOpportunity[];
  signals: PrincipalDecisionSignals;
  companion_ids: string[];
  ai_traps: string[];
  unknowns: string[];
  docs: {
    official_docs: string | null;
    repository: string | null;
    context7_hint: string;
  };
  adr: GeneratedAdr | null;
};

export type BuildAdoptionPackOptions = {
  repoContext?: RepoContext;
  licensePolicy?: LicensePolicy;
  rejectedIds?: string[];
  rationale?: string;
  date?: string;
};

const STICKY_SUBCATEGORIES = new Set([
  "authentication-identity",
  "auth",
  "orm",
  "orms",
  "payments",
  "billing",
  "vector-databases",
  "relational-databases",
  "nosql-databases",
  "message-queues",
  "event-streaming",
]);

function escapeHatchFor(rec: CatalogRecord, isOneWay: boolean): string {
  if (!isOneWay) {
    return "Isolate behind a thin internal wrapper module so swapping implementations stays a single-PR change.";
  }
  const sub = rec.subcategory ?? "";
  const exports = rec.lock_in?.export_formats ?? [];
  const exportHint =
    exports.length > 0 ? ` using verified export formats (${exports.join(", ")})` : "";
  if (rec.kind === "database_engine" || sub.includes("database")) {
    return `Keep queries behind a repository/ORM boundary and schedule automated logical backups${exportHint} to verify clean restore onto an alternative engine.`;
  }
  if (sub.includes("auth") || sub.includes("identity")) {
    return "Keep your own internal user_id foreign keys, wrap session/token verification in an auth adapter, and verify password-hash or OIDC user export before launch.";
  }
  if (sub.includes("payment") || sub.includes("billing")) {
    return "Abstract checkout, subscription state, and webhook handlers behind an internal BillingService interface and store canonical entitlement state in your own database.";
  }
  if (rec.kind === "framework") {
    return "Keep core business logic, domain types, and data access in framework-agnostic modules so routes/UI handlers remain thin shells.";
  }
  return `Wrap vendor SDK/API calls behind an internal domain interface and verify periodic bulk export${exportHint} so production state stays portable.`;
}

/** Classify whether adopting a resource is a sticky 1-way door or a reversible 2-way door. */
export function classifyReversibility(rec: CatalogRecord): ReversibilityAssessment {
  const lockIn = rec.lock_in?.level ?? "unknown";
  const sub = rec.subcategory ?? "";
  const isOneWay =
    lockIn === "high" ||
    rec.kind === "database_engine" ||
    rec.kind === "framework" ||
    STICKY_SUBCATEGORIES.has(sub) ||
    (lockIn === "medium" && rec.kind === "cloud_service");

  if (isOneWay) {
    const reasons: string[] = [];
    if (lockIn === "high") reasons.push("high lock-in");
    if (rec.kind === "database_engine") reasons.push("data persistence layer");
    if (rec.kind === "framework") reasons.push("core application framework");
    if (STICKY_SUBCATEGORIES.has(sub)) reasons.push(`sticky layer (${sub})`);
    if (reasons.length === 0) reasons.push("managed cloud coupling");
    return {
      door: "one_way",
      rationale: `Sticky architectural commitment (${reasons.join(", ")}); reversing later requires migration work.`,
      validation_spike: [
        `Run a 30-minute prototype on your exact target runtime (${(rec.runtime_targets ?? ["local"]).slice(0, 3).join("/")}).`,
        "Verify data export, backup/restore, or exit path before committing production state.",
        "Confirm pricing and quota behavior at 10x expected load.",
      ],
      escape_hatch: escapeHatchFor(rec, true),
    };
  }

  return {
    door: "two_way",
    rationale: `Low-friction reversible choice (${rec.kind}, lock-in: ${lockIn}); can be swapped behind a thin wrapper.`,
    validation_spike: ["Verify pinned install and basic smoke test in CI before merging."],
    escape_hatch: escapeHatchFor(rec, false),
  };
}

/** Extract principal-engineer decision signals (reversibility, capabilities, compliance, operability, footprint). */
export function extractDecisionSignals(rec: CatalogRecord): PrincipalDecisionSignals {
  return {
    reversibility: classifyReversibility(rec),
    capabilities: [...(rec.capabilities ?? [])],
    compliance: {
      self_hostable: rec.lock_in?.self_hostable ?? null,
      certifications: [...(rec.operations?.compliance_certifications ?? [])],
      ai_training_opt_out: rec.operations?.ai_training_opt_out ?? null,
      data_residency_regions: [...(rec.operations?.data_residency_regions ?? [])],
      byok_supported: rec.operations?.byok_supported ?? null,
    },
    operability: {
      self_host_complexity: rec.lock_in?.self_host_complexity ?? null,
      local_dev_parity: rec.lock_in?.local_dev_parity ?? null,
      min_ops_dependencies: [...(rec.lock_in?.min_ops_dependencies ?? [])],
      uptime_sla_percent: rec.operations?.uptime_sla_percent ?? null,
    },
    footprint: {
      maintainer_bus_factor: rec.ecosystem_health?.maintainer_bus_factor ?? null,
      governance_model: rec.ecosystem_health?.governance_model ?? null,
      release_cadence: rec.ecosystem_health?.release_cadence ?? null,
      lock_in_level: rec.lock_in?.level ?? null,
      requires_native_build: rec.security?.requires_native_build ?? null,
    },
  };
}

/** Build a deterministic, verified adoption pack for a chosen resource. */
export function buildAdoptionPack(
  records: CatalogRecord[],
  id: string,
  opts: BuildAdoptionPackOptions = {},
): AdoptionPack | null {
  const rec = records.find((r) => r.id === id);
  if (!rec) return null;

  const pin = pinFor(records, {
    id: rec.id,
    licensePolicy: opts.licensePolicy ?? "no-copyleft",
    rangeStyle: "exact",
  });

  const repoFit = opts.repoContext
    ? (evaluateRepoFit(records, [rec.id], opts.repoContext, {
        licensePolicy: opts.licensePolicy,
      })[0] ?? null)
    : null;

  const boringDefaults = opts.repoContext
    ? findConsolidationOpportunities(records, [rec.id], opts.repoContext.existing_ids)
    : [];

  const signals = extractDecisionSignals(rec);

  const companionIds = [
    ...new Set(
      recordEdges(rec)
        .filter((e) => e.relation === "requires")
        .map((e) => e.target_id),
    ),
  ]
    .sort()
    .slice(0, 8);

  const aiTraps = [...(rec.ai_coding_fit?.llm_hallucination_traps ?? [])];
  const unknowns = [...(rec.profile?.unknowns ?? [])];

  const adr = generateDecisionAdr(records, {
    chosenId: rec.id,
    rejectedIds: opts.rejectedIds ?? [],
    ...(opts.rationale ? { rationale: opts.rationale } : {}),
    ...(opts.date ? { date: opts.date } : {}),
  });

  return {
    id: rec.id,
    name: rec.name,
    kind: rec.kind,
    summary: rec.summary,
    pin,
    repo_fit: repoFit,
    boring_default_alternatives: boringDefaults,
    signals,
    companion_ids: companionIds,
    ai_traps: aiTraps,
    unknowns,
    docs: {
      official_docs: rec.links.documentation ?? rec.links.official_site ?? null,
      repository: rec.links.repository ?? null,
      context7_hint: `Query Context7 for "${rec.name}"${pin.pinned_version ? ` v${pin.pinned_version}` : ""} once adopted.`,
    },
    adr,
  };
}

/** Render a concise, high-signal human summary of a verified adoption pack. */
export function formatAdoptionPackHuman(pack: AdoptionPack): string {
  const doorLabel = pack.signals.reversibility.door === "one_way" ? "ONE-WAY DOOR" : "TWO-WAY DOOR";
  const bus = pack.signals.footprint.maintainer_bus_factor ?? "unknown";
  const lockIn = pack.signals.footprint.lock_in_level ?? "unknown";

  const lines: string[] = [
    `ToolChain Adoption Pack: ${pack.name} (${pack.id})`,
    `  Verdict:  ${pack.pin.status.toUpperCase()} | Pin: ${pack.pin.pinned_version ?? "unpinned"} | License: ${pack.pin.license_spdx ?? "unknown"}`,
    `  Decision: ${doorLabel} | Lock-in: ${lockIn} | Maintainer bus-factor: ${bus}`,
  ];

  if (pack.pin.manifest_snippet) {
    lines.push(`  Snippet:  ${pack.pin.manifest_snippet}`);
  }

  if (pack.boring_default_alternatives.length > 0) {
    lines.push("", "Boring-default check (you may already own this capability):");
    for (const alt of pack.boring_default_alternatives) {
      lines.push(
        `  - ${alt.existing_name} (${alt.existing_id}) -> ${alt.capability_name}: ${alt.docs_url}`,
      );
    }
  }

  if (pack.repo_fit) {
    lines.push(
      `  Repo fit: ${pack.repo_fit.verdict.toUpperCase()} (runtime: ${pack.repo_fit.runtime_status})`,
    );
    for (const reason of pack.repo_fit.reasons.slice(0, 4)) {
      lines.push(`    - ${reason}`);
    }
  }

  if (pack.signals.capabilities.length > 0) {
    lines.push("", "Verified capabilities & direct feature docs:");
    for (const cap of pack.signals.capabilities.slice(0, 6)) {
      const replaces =
        cap.can_replace && cap.can_replace.length > 0
          ? ` [can replace: ${cap.can_replace.join(", ")}]`
          : "";
      const launched = cap.launched_at ? ` (${cap.launched_at})` : "";
      lines.push(`  - ${cap.name}${launched}${replaces} -> ${cap.docs_url}`);
    }
  }

  const { compliance, operability } = pack.signals;
  const opsSummary: string[] = [];
  if (compliance.self_hostable !== null) {
    opsSummary.push(`self-hostable: ${compliance.self_hostable ? "yes" : "no"}`);
  }
  if (operability.self_host_complexity) {
    opsSummary.push(`ops: ${operability.self_host_complexity}`);
  }
  if (operability.local_dev_parity) {
    opsSummary.push(`local-dev: ${operability.local_dev_parity}`);
  }
  if (compliance.certifications.length > 0) {
    opsSummary.push(`certs: ${compliance.certifications.join(", ")}`);
  }
  if (compliance.ai_training_opt_out) {
    opsSummary.push(`AI training opt-out: ${compliance.ai_training_opt_out}`);
  }
  if (opsSummary.length > 0) {
    lines.push("", `Compliance & Day-2 operability: ${opsSummary.join(" | ")}`);
  }

  if (pack.signals.reversibility.door === "one_way") {
    lines.push("", "Validation spike (1-way door — verify before full commitment):");
    for (const step of pack.signals.reversibility.validation_spike) {
      lines.push(`  - ${step}`);
    }
    lines.push(`  Escape hatch: ${pack.signals.reversibility.escape_hatch}`);
  }

  if (pack.ai_traps.length > 0) {
    lines.push("", "AI coding traps to watch:");
    for (const trap of pack.ai_traps.slice(0, 4)) {
      lines.push(`  - ${trap}`);
    }
  }

  if (pack.unknowns.length > 0) {
    lines.push("", "Explicit unknowns:");
    for (const u of pack.unknowns.slice(0, 3)) {
      lines.push(`  - ${u}`);
    }
  }

  lines.push("", "Next step (docs handoff):");
  if (pack.docs.official_docs) lines.push(`  Docs:     ${pack.docs.official_docs}`);
  lines.push(`  Context7: ${pack.docs.context7_hint}`);

  return lines.join("\n");
}
