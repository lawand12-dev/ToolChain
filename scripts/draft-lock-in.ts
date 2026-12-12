#!/usr/bin/env node
/**
 * Draft lock-in suggestions from explicit signals only.
 * Reads generated/catalog.json and writes UNVERIFIED suggestions to
 * staging/lock-in-drafts.json for human review. Never edits resource records.
 *
 * Rules (first match wins):
 * - kind cloud_service + pricing.model proprietary|usage_based -> high
 * - kind database_engine + open source + profile.database.sql === true -> low
 *   (generated/catalog.json does not currently populate profile.database, so an
 *   explicit spec.data_model relational/sql value is accepted as the same SQL
 *   signal and labeled as such in `signals`.)
 * Everything else is skipped.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import type { CatalogRecord } from "@toolchain-run/catalog-schema";

const CATALOG_FILE =
  process.argv.find((a, idx) => idx >= 2 && !a.startsWith("--")) ?? "generated/catalog.json";
const OUTPUT_FILE = join("staging", "lock-in-drafts.json");

type LockInDraft = {
  resource_id: string;
  suggested_level: "high" | "low";
  signals: string[];
  checked_at: string;
};

function isOpenSource(rec: CatalogRecord): string | null {
  const model = String(rec.pricing?.model ?? "");
  if (model === "open_source" || model === "open_source_free") {
    return `pricing.model:${model}`;
  }
  const tags = [...(rec.tags ?? []), ...(rec.categories ?? [])];
  if (tags.includes("open-source")) return "tag:open-source";
  return null;
}

function sqlSignal(rec: CatalogRecord): string | null {
  const profileDb = (rec as { profile?: { database?: { sql?: boolean } } }).profile?.database;
  if (profileDb?.sql === true) return "profile.database.sql:true";
  const specDb = (rec.spec as { database?: { sql?: boolean } } | undefined)?.database;
  if (specDb?.sql === true) return "spec.database.sql:true";
  const dataModel = (rec.spec as { data_model?: string } | undefined)?.data_model;
  if (typeof dataModel === "string" && /(^|_)relational($|_)/i.test(dataModel)) {
    return `spec.data_model:${dataModel}`;
  }
  return null;
}

function draftFor(rec: CatalogRecord, checkedAt: string): LockInDraft | null {
  const model = String(rec.pricing?.model ?? "");
  if (rec.kind === "cloud_service" && (model === "proprietary" || model === "usage_based")) {
    return {
      resource_id: rec.id,
      suggested_level: "high",
      signals: ["kind:cloud_service", `pricing.model:${model}`],
      checked_at: checkedAt,
    };
  }
  if (rec.kind === "database_engine") {
    const openSignal = isOpenSource(rec);
    const sql = sqlSignal(rec);
    if (openSignal && sql) {
      return {
        resource_id: rec.id,
        suggested_level: "low",
        signals: ["kind:database_engine", openSignal, sql],
        checked_at: checkedAt,
      };
    }
  }
  return null;
}

function main(): void {
  if (!existsSync(CATALOG_FILE)) {
    throw new Error(`Missing ${CATALOG_FILE}. Run npm run build:catalog first.`);
  }
  const records = JSON.parse(readFileSync(CATALOG_FILE, "utf8")) as CatalogRecord[];
  const checkedAt = new Date().toISOString().slice(0, 10);

  const drafts: LockInDraft[] = [];
  for (const rec of records) {
    const draft = draftFor(rec, checkedAt);
    if (draft) drafts.push(draft);
  }
  drafts.sort((a, b) => a.resource_id.localeCompare(b.resource_id));

  mkdirSync(dirname(OUTPUT_FILE), { recursive: true });
  writeFileSync(OUTPUT_FILE, JSON.stringify(drafts, null, 2), "utf8");

  const high = drafts.filter((d) => d.suggested_level === "high").length;
  const low = drafts.filter((d) => d.suggested_level === "low").length;
  process.stdout.write(
    `Lock-in drafts: scanned ${records.length} records, wrote ${drafts.length} suggestion(s) ` +
      `(${high} high, ${low} low, ${records.length - drafts.length} skipped) -> ${OUTPUT_FILE}\n`,
  );
}

main();
