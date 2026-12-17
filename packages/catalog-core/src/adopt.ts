/**
 * Verified Adoption Pack: close the loop from "which tool should I pick?"
 * to an exact, repo-checked, ready-to-adopt decision bundle.
 */
import { type GeneratedAdr, generateDecisionAdr } from "./decision-intel.js";
import { recordEdges } from "./edges.js";
import type { LicensePolicy } from "./firewall.js";
import { type PinResult, pinFor } from "./pin.js";
import { evaluateRepoFit, type RepoContext, type RepoFitAssessment } from "./repo-context.js";
import type { CatalogRecord } from "./types.js";

export type AdoptionPack = {
  id: string;
  name: string;
  kind: string;
  summary: string;
  pin: PinResult;
  repo_fit: RepoFitAssessment | null;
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
  const lines: string[] = [
    `ToolChain Adoption Pack: ${pack.name} (${pack.id})`,
    `  Verdict: ${pack.pin.status.toUpperCase()} | Pin: ${pack.pin.pinned_version ?? "unpinned"} | License: ${pack.pin.license_spdx ?? "unknown"}`,
  ];

  if (pack.pin.manifest_snippet) {
    lines.push(`  Snippet: ${pack.pin.manifest_snippet}`);
  }

  if (pack.repo_fit) {
    lines.push(
      `  Repo fit: ${pack.repo_fit.verdict.toUpperCase()} (runtime: ${pack.repo_fit.runtime_status})`,
    );
    for (const reason of pack.repo_fit.reasons.slice(0, 4)) {
      lines.push(`    - ${reason}`);
    }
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
