/** Local project choices + change alerts. Stored on disk; never uploaded. */
import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { resolveEntity } from "@toolchain-run/catalog-core";
import type { CatalogRecord, RedirectsRegistry } from "@toolchain-run/catalog-schema";

export type CatalogChoice = {
  id: string;
  resource_id: string;
  project: string;
  rationale: string;
  constraints: string[];
  alternatives: string[];
  saved_at: string;
  cited_evidence_ids: string[];
  reviewed?: boolean;
};

const DEFAULT_FILE = ".catalog-choices.json";

export function loadChoices(file = DEFAULT_FILE): CatalogChoice[] {
  if (!existsSync(file)) return [];
  try {
    const parsed: unknown = JSON.parse(readFileSync(file, "utf8"));
    if (
      !Array.isArray(parsed) ||
      !parsed.every((c) => c !== null && typeof c === "object" && !Array.isArray(c))
    ) {
      throw new Error("invalid choices shape");
    }
    return parsed as CatalogChoice[];
  } catch {
    // Quarantine corrupt data instead of letting the next save overwrite it.
    try {
      renameSync(file, `${file}.corrupt`);
    } catch {
      // best effort only
    }
    return [];
  }
}

export function saveChoice(choice: CatalogChoice, file = DEFAULT_FILE): CatalogChoice[] {
  const next = [...loadChoices(file).filter((c) => c.id !== choice.id), choice];
  writeFileSync(file, JSON.stringify(next, null, 2));
  return next;
}

export function removeChoice(id: string, file = DEFAULT_FILE): CatalogChoice[] {
  const next = loadChoices(file).filter((c) => c.id !== id);
  writeFileSync(file, JSON.stringify(next, null, 2));
  return next;
}

export type ChoiceResourceResolution =
  | { status: "resolved"; canonical_id: string; record: CatalogRecord }
  | { status: "not_found"; reason: string }
  | { status: "ambiguous"; reason: string; candidates: string[] };

/** Resolve a `choose --resource` input to a canonical record, or refuse to save. */
export function resolveChoiceResource(
  records: CatalogRecord[],
  redirects: RedirectsRegistry | null,
  input: string,
): ChoiceResourceResolution {
  const res = resolveEntity(records, redirects, input);
  if (res.status === "resolved") {
    return { status: "resolved", canonical_id: res.canonical_id, record: res.record };
  }
  if (res.status === "ambiguous") {
    return {
      status: "ambiguous",
      reason: res.reason,
      candidates: res.candidates.map((c) => c.id),
    };
  }
  const suggestions = res.suggestions.map((s) => s.id);
  return {
    status: "not_found",
    reason:
      suggestions.length > 0
        ? `${res.reason} Did you mean: ${suggestions.join(", ")}?`
        : res.reason,
  };
}

/** Flag a saved choice if any cited evidence id is no longer present, or resource is stale/deprecated. */
export function alertsFor(
  choices: CatalogChoice[],
  currentEvidence: Map<string, string[]>,
  lifecycle: Map<string, string>,
) {
  const out: { choice_id: string; resource_id: string; kind: string; detail: string }[] = [];
  for (const c of choices) {
    const ev = currentEvidence.get(c.resource_id) ?? [];
    for (const id of c.cited_evidence_ids ?? []) {
      if (!ev.includes(id))
        out.push({
          choice_id: c.id,
          resource_id: c.resource_id,
          kind: "evidence_changed",
          detail: `cited evidence ${id} no longer present`,
        });
    }
    const lc = lifecycle.get(c.resource_id);
    if (lc && lc !== "active")
      out.push({
        choice_id: c.id,
        resource_id: c.resource_id,
        kind: "lifecycle",
        detail: `resource lifecycle=${lc}`,
      });
  }
  return out;
}
