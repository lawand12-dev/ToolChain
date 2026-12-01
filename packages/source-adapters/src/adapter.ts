/**
 * SourceAdapter seam. Read-only; produces UNVERIFIED SourceObservations into staging.
 * Staging -> schema validation -> HUMAN REVIEW PR -> canonical knowledge/resources.
 * Nothing auto-verifies; no LLM; no third-party execution.
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { SourceObservation } from "./parse.js";

export interface SourceAdapter {
  readonly name: string;
  /** Read-only collection. Returns untrusted observations; never writes canonical data. */
  collect(): Promise<SourceObservation[]>;
}

export const STAGING_DIR = "staging";

/** Write observations to staging/<adapter>/ for human review. Never touches knowledge/resources. */
export function toStaging(
  adapter: string,
  observations: SourceObservation[],
  dir = STAGING_DIR,
): string {
  const out = join(dir, adapter);
  if (!existsSync(out)) mkdirSync(out, { recursive: true });
  const file = join(out, `${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  writeFileSync(file, JSON.stringify(observations, null, 2));
  return file;
}
