#!/usr/bin/env node
/**
 * Deterministic remediation helper for legacy source-trust violations
 * (ST-01 denied domains, ST-03 registry mislabeled Tier 1, ST-06 duplicate
 * evidence entries). Runs in --dry-run mode by default; pass --apply to write
 * changes and bump record_revision. Skips dirty git files unless --include-dirty.
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  auditEvidenceTrust,
  type CatalogRecord,
  DENIED_PRIMARY_DOMAINS,
  extractBaseDomain,
} from "@toolchain-run/catalog-schema";
import yaml from "js-yaml";

interface EvidenceItem {
  id: string;
  claim?: string;
  source_url?: string;
  source_tier?: string;
  [key: string]: unknown;
}

export interface RemediationStats {
  filesScanned: number;
  filesChanged: number;
  reclassifiedRegistries: number;
  reclassifiedDenied: number;
  deduplicatedEntries: number;
  skippedDirty: number;
}

function walkMarkdown(dir: string): string[] {
  const out: string[] = [];
  const stack = [dir];
  while (stack.length > 0) {
    const cur = stack.pop() ?? dir;
    for (const entry of readdirSync(cur, { withFileTypes: true })) {
      const full = join(cur, entry.name);
      if (entry.isDirectory()) stack.push(full);
      else if (entry.isFile() && entry.name.endsWith(".md")) out.push(full);
    }
  }
  return out.sort();
}

function dirtyGitFiles(): Set<string> {
  const out = execFileSync("git", ["status", "--porcelain"], { encoding: "utf8" });
  const dirty = new Set<string>();
  for (const line of out.split("\n")) {
    if (!line.trim()) continue;
    const rel = line.slice(3).trim();
    if (rel) dirty.add(rel);
  }
  return dirty;
}

function normalizeUrl(raw: string): string {
  try {
    const u = new URL(raw);
    u.hash = "";
    const path = u.pathname.replace(/\/+$/, "") || "/";
    return `${u.protocol}//${u.hostname.toLowerCase()}${path}${u.search}`;
  } catch {
    return raw.trim().toLowerCase();
  }
}

function rewriteEvidenceRefs(node: unknown, idMap: Map<string, string>): void {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const item of node) rewriteEvidenceRefs(item, idMap);
    return;
  }
  const rec = node as Record<string, unknown>;
  for (const [key, value] of Object.entries(rec)) {
    if (key === "evidence_ids" && Array.isArray(value)) {
      const mapped = value.map((v) => (typeof v === "string" ? (idMap.get(v) ?? v) : v));
      rec[key] = [...new Set(mapped)];
    } else if (typeof value === "object" && value !== null) {
      rewriteEvidenceRefs(value, idMap);
    }
  }
}

/** Remediate ST-01/ST-03/ST-06 issues on a parsed frontmatter object (pure copy). */
export function remediateFrontmatter(raw: Record<string, unknown>): {
  changed: boolean;
  frontmatter: Record<string, unknown>;
  reclassifiedRegistries: number;
  reclassifiedDenied: number;
  deduplicatedEntries: number;
} {
  const fm = structuredClone(raw);
  const evidence = Array.isArray(fm["evidence"]) ? (fm["evidence"] as EvidenceItem[]) : [];
  if (evidence.length === 0) {
    return {
      changed: false,
      frontmatter: fm,
      reclassifiedRegistries: 0,
      reclassifiedDenied: 0,
      deduplicatedEntries: 0,
    };
  }

  let reclassifiedRegistries = 0;
  let reclassifiedDenied = 0;
  let deduplicatedEntries = 0;

  const initialIssues = auditEvidenceTrust(fm as unknown as CatalogRecord);
  const registryErrorEvIds = new Set(
    initialIssues
      .filter((i) => i.rule === "ST-03:registry_mislabeled_tier1" && i.evidence_id)
      .map((i) => i.evidence_id!),
  );
  const deniedErrorEvIds = new Set(
    initialIssues
      .filter((i) => i.rule === "ST-01:denied_source_domain" && i.evidence_id)
      .map((i) => i.evidence_id!),
  );

  for (const ev of evidence) {
    if (!ev.source_url) continue;
    const domain = extractBaseDomain(ev.source_url);
    if (ev.source_tier === "tier1_official_primary" && registryErrorEvIds.has(ev.id)) {
      ev.source_tier = "tier2_registry_advisory";
      reclassifiedRegistries += 1;
    } else if (
      (ev.source_tier === "tier1_official_primary" ||
        ev.source_tier === "tier2_registry_advisory") &&
      (deniedErrorEvIds.has(ev.id) || (domain !== null && DENIED_PRIMARY_DOMAINS.has(domain)))
    ) {
      ev.source_tier = "tier4_community_unverified";
      reclassifiedDenied += 1;
    }
  }

  const seen = new Map<string, string>();
  const idMap = new Map<string, string>();
  const kept: EvidenceItem[] = [];
  for (const ev of evidence) {
    const key = `${normalizeUrl(ev.source_url ?? "")}::${(ev.claim ?? "").trim().toLowerCase()}`;
    const existingId = seen.get(key);
    if (existingId && ev.id) {
      idMap.set(ev.id, existingId);
      deduplicatedEntries += 1;
    } else {
      if (ev.id) seen.set(key, ev.id);
      kept.push(ev);
    }
  }

  if (deduplicatedEntries > 0) {
    fm["evidence"] = kept;
    rewriteEvidenceRefs(fm, idMap);
  }

  // If record was verified but now has 0 tier1 sources after reclassifying denied domains,
  // downgrade verification.status honestly to partially_verified.
  const hasTier1 = kept.some((ev) => ev.source_tier === "tier1_official_primary");
  const ver = fm["verification"] as Record<string, unknown> | undefined;
  if (!hasTier1 && ver && ver["status"] === "verified") {
    ver["status"] = "partially_verified";
  }

  const changed = reclassifiedRegistries > 0 || reclassifiedDenied > 0 || deduplicatedEntries > 0;
  if (changed && typeof fm["record_revision"] === "number") {
    fm["record_revision"] = (fm["record_revision"] as number) + 1;
  }
  return {
    changed,
    frontmatter: fm,
    reclassifiedRegistries,
    reclassifiedDenied,
    deduplicatedEntries,
  };
}

function main(): void {
  const args = new Set(process.argv.slice(2));
  const apply = args.has("--apply");
  const includeDirty = args.has("--include-dirty");
  const dirty = includeDirty ? new Set<string>() : dirtyGitFiles();
  const files = walkMarkdown(join("knowledge", "resources"));

  const stats: RemediationStats = {
    filesScanned: files.length,
    filesChanged: 0,
    reclassifiedRegistries: 0,
    reclassifiedDenied: 0,
    deduplicatedEntries: 0,
    skippedDirty: 0,
  };

  for (const file of files) {
    if (dirty.has(file)) {
      stats.skippedDirty += 1;
      continue;
    }
    const content = readFileSync(file, "utf8");
    const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---(\r?\n[\s\S]*)$/);
    if (!match) continue;
    const parsed = yaml.load(match[1] ?? "");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) continue;
    const res = remediateFrontmatter(parsed as Record<string, unknown>);
    if (!res.changed) continue;
    stats.filesChanged += 1;
    stats.reclassifiedRegistries += res.reclassifiedRegistries;
    stats.reclassifiedDenied += res.reclassifiedDenied;
    stats.deduplicatedEntries += res.deduplicatedEntries;
    if (apply) {
      let dumped = yaml.dump(res.frontmatter, { lineWidth: -1, noRefs: true });
      const bodyPart = match[2] ?? "";
      if (`---\n${dumped}---${bodyPart}`.split("\n").length > 600) {
        dumped = yaml.dump(res.frontmatter, { lineWidth: -1, noRefs: true, flowLevel: 2 });
      }
      writeFileSync(file, `---\n${dumped}---${bodyPart}`, "utf8");
    }
  }

  process.stdout.write(
    `fix-source-trust (${apply ? "apply" : "dry-run"}): scanned=${stats.filesScanned} changed=${stats.filesChanged} registries=${stats.reclassifiedRegistries} denied=${stats.reclassifiedDenied} dedup=${stats.deduplicatedEntries} skipped_dirty=${stats.skippedDirty}\n`,
  );
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
