/** Local project choices + change alerts. Stored on disk; never uploaded. */
import { existsSync, readFileSync, writeFileSync } from "node:fs";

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
    return JSON.parse(readFileSync(file, "utf8")) as CatalogChoice[];
  } catch {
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

/** Flag a saved choice if any cited evidence id is no longer present, or resource is stale/deprecated. */
export function alertsFor(
  choices: CatalogChoice[],
  currentEvidence: Map<string, string[]>,
  lifecycle: Map<string, string>,
) {
  const out: { choice_id: string; resource_id: string; kind: string; detail: string }[] = [];
  for (const c of choices) {
    const ev = currentEvidence.get(c.resource_id) ?? [];
    for (const id of c.cited_evidence_ids) {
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
