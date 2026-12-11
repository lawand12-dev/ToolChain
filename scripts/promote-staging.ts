#!/usr/bin/env node
/**
 * Promotes staged weekly-freshness outputs into canonical resource records.
 * Reads staging/weekly-freshness/advisories.json (and scorecard.json when
 * present), merges security.advisories + advisories_checked_at and
 * security.openssf_scorecard into the matching knowledge/resources/** record,
 * and bumps record_revision by 1 only when something actually changed.
 * CVSS scores missing from staged advisories are computed locally from the
 * CVSS v3.1 vector. Re-running is idempotent: a second run makes no changes.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import yaml from "js-yaml";
import { cvssBaseScore } from "./cvss-score";

const ADVISORIES_FILE = join("staging", "weekly-freshness", "advisories.json");
const SCORECARD_FILE = join("staging", "weekly-freshness", "scorecard.json");
const RESOURCES_DIR = join("knowledge", "resources");

type Advisory = {
  id: string;
  severity: string | null;
  cvss_vector: string | null;
  cvss_score: number | null;
  fixed_in: string | null;
  url: string | null;
};

type StagedAdvisoryRecord = {
  resource_id: string;
  for_version?: string | null;
  advisories?: Advisory[];
};

type StagedAdvisories = {
  checked_at?: string;
  records?: StagedAdvisoryRecord[];
};

type ScorecardEntry = {
  resource_id: string;
  github_repo?: string;
  score: number;
  checked_at?: string;
};

function walkMarkdownFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  const stack = [dir];
  while (stack.length > 0) {
    const current = stack.pop() ?? dir;
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      const full = join(current, entry.name);
      if (entry.isDirectory()) stack.push(full);
      else if (entry.isFile() && entry.name.endsWith(".md")) out.push(full);
    }
  }
  return out.sort();
}

function frontmatterId(text: string): string | null {
  const match = text.match(/^---\s*\n([\s\S]*?)\n---/m);
  if (!match) return null;
  const idMatch = (match[1] ?? "").match(/^id:\s*"?([^"\n]+?)"?\s*$/m);
  return idMatch?.[1]?.trim() ?? null;
}

function buildResourceIndex(): Map<string, string> {
  const index = new Map<string, string>();
  for (const file of walkMarkdownFiles(RESOURCES_DIR)) {
    const id = frontmatterId(readFileSync(file, "utf8"));
    if (id && !index.has(id)) index.set(id, file);
  }
  return index;
}

function splitFrontmatter(text: string): { fmLines: string[]; restLines: string[] } | null {
  const lines = text.split(/\r?\n/);
  if ((lines[0] ?? "").trim() !== "---") return null;
  const closeIdx = lines.findIndex((line, idx) => idx > 0 && line.trim() === "---");
  if (closeIdx < 0) return null;
  return { fmLines: lines.slice(1, closeIdx), restLines: lines.slice(closeIdx + 1) };
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function dateString(value: unknown): string | null {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return typeof value === "string" && value.length > 0 ? value : null;
}

function normalizeAdvisory(raw: unknown, computeScore: boolean): Advisory | null {
  const adv = asRecord(raw);
  const id = typeof adv["id"] === "string" ? adv["id"] : "";
  if (!id) return null;
  const vector = typeof adv["cvss_vector"] === "string" ? adv["cvss_vector"] : null;
  const stagedScore = typeof adv["cvss_score"] === "number" ? adv["cvss_score"] : null;
  return {
    id,
    severity: typeof adv["severity"] === "string" ? adv["severity"] : null,
    cvss_vector: vector,
    cvss_score: stagedScore ?? (computeScore ? cvssBaseScore(vector) : null),
    fixed_in: typeof adv["fixed_in"] === "string" ? adv["fixed_in"] : null,
    url: typeof adv["url"] === "string" ? adv["url"] : null,
  };
}

type ComparableAdvisory = Omit<Advisory, "cvss_score"> & {
  cvss_score: number | null | undefined;
};

function toComparable(raw: unknown): ComparableAdvisory | null {
  const adv = asRecord(raw);
  const id = typeof adv["id"] === "string" ? adv["id"] : "";
  if (!id) return null;
  const scoreRaw = adv["cvss_score"];
  return {
    id,
    severity: typeof adv["severity"] === "string" ? adv["severity"] : null,
    cvss_vector: typeof adv["cvss_vector"] === "string" ? adv["cvss_vector"] : null,
    cvss_score: typeof scoreRaw === "number" ? scoreRaw : scoreRaw === null ? null : undefined,
    fixed_in: typeof adv["fixed_in"] === "string" ? adv["fixed_in"] : null,
    url: typeof adv["url"] === "string" ? adv["url"] : null,
  };
}

function advisoriesEqual(existing: unknown[], next: Advisory[]): boolean {
  if (existing.length !== next.length) return false;
  return existing.every((raw, idx) => {
    const current = toComparable(raw);
    const incoming = next[idx];
    if (!current || !incoming) return false;
    return (
      current.id === incoming.id &&
      current.severity === incoming.severity &&
      current.cvss_vector === incoming.cvss_vector &&
      current.cvss_score === incoming.cvss_score &&
      current.fixed_in === incoming.fixed_in &&
      current.url === incoming.url
    );
  });
}

function yamlScalar(value: string): string {
  return /^[A-Za-z0-9][A-Za-z0-9._\-/:+@]*$/.test(value) ? value : JSON.stringify(value);
}

function serializeAdvisories(advisories: Advisory[]): string[] {
  const lines = ["  advisories:"];
  for (const adv of advisories) {
    lines.push(`  - id: ${yamlScalar(adv.id)}`);
    lines.push(`    severity: ${adv.severity ?? "null"}`);
    lines.push(`    cvss_vector: ${adv.cvss_vector ? JSON.stringify(adv.cvss_vector) : "null"}`);
    lines.push(`    cvss_score: ${adv.cvss_score ?? "null"}`);
    lines.push(`    fixed_in: ${adv.fixed_in ? yamlScalar(adv.fixed_in) : "null"}`);
    lines.push(`    url: ${adv.url ? yamlScalar(adv.url) : "null"}`);
  }
  return lines;
}

function findTopLevel(lines: string[], key: string): number {
  return lines.findIndex((line) => new RegExp(`^${key}:(\\s|$)`).test(line));
}

function blockEnd(lines: string[], start: number): number {
  for (let i = start + 1; i < lines.length; i++) {
    const line = lines[i] ?? "";
    if (line.length > 0 && !/^[ \t]/.test(line)) return i;
  }
  return lines.length;
}

function findSecuritySubKey(
  lines: string[],
  secStart: number,
  secEnd: number,
  key: string,
): number {
  for (let i = secStart + 1; i < secEnd; i++) {
    if (new RegExp(`^  ${key}:(\\s|$)`).test(lines[i] ?? "")) return i;
  }
  return -1;
}

function subBlockEnd(lines: string[], start: number, limit: number): number {
  for (let i = start + 1; i < limit; i++) {
    const line = lines[i] ?? "";
    if (/^[^ \t]/.test(line) && line.trim() !== "") return i;
    if (/^ {2}[A-Za-z_][\w]*:(\s|$)/.test(line)) return i;
  }
  return limit;
}

function applyChanges(
  fmLines: string[],
  advisories: Advisory[] | null,
  checkedAt: string | null,
  openssfScore: number | null,
): string[] {
  const lines = [...fmLines];
  let secStart = findTopLevel(lines, "security");

  if (secStart < 0) {
    const block = ["security:"];
    if (openssfScore !== null) block.push(`  openssf_scorecard: ${openssfScore}`);
    if (advisories) block.push(...serializeAdvisories(advisories));
    if (checkedAt) block.push(`  advisories_checked_at: ${JSON.stringify(checkedAt)}`);
    const evidenceIdx = findTopLevel(lines, "evidence");
    const insertAt = evidenceIdx >= 0 ? evidenceIdx : lines.length;
    lines.splice(insertAt, 0, ...block);
    return lines;
  }

  if (openssfScore !== null) {
    let secEnd = blockEnd(lines, secStart);
    const idx = findSecuritySubKey(lines, secStart, secEnd, "openssf_scorecard");
    if (idx >= 0) lines[idx] = `  openssf_scorecard: ${openssfScore}`;
    else lines.splice(secStart + 1, 0, `  openssf_scorecard: ${openssfScore}`);
    secStart = findTopLevel(lines, "security");
    secEnd = blockEnd(lines, secStart);
  }

  if (advisories) {
    const secEnd = blockEnd(lines, secStart);
    const idx = findSecuritySubKey(lines, secStart, secEnd, "advisories");
    const serialized = serializeAdvisories(advisories);
    if (idx >= 0) {
      const end = subBlockEnd(lines, idx, secEnd);
      lines.splice(idx, end - idx, ...serialized);
    } else {
      lines.splice(secEnd, 0, ...serialized);
    }
  }

  if (checkedAt) {
    const secEnd = blockEnd(lines, secStart);
    const idx = findSecuritySubKey(lines, secStart, secEnd, "advisories_checked_at");
    if (idx >= 0) {
      lines[idx] = `  advisories_checked_at: ${JSON.stringify(checkedAt)}`;
    } else {
      const advIdx = findSecuritySubKey(lines, secStart, secEnd, "advisories");
      const insertAt = advIdx >= 0 ? subBlockEnd(lines, advIdx, secEnd) : secEnd;
      lines.splice(insertAt, 0, `  advisories_checked_at: ${JSON.stringify(checkedAt)}`);
    }
  }
  return lines;
}

function bumpRevision(lines: string[]): { lines: string[]; from: number; to: number } {
  const out = [...lines];
  const idx = out.findIndex((line) => /^record_revision:\s*\d+/.test(line));
  if (idx >= 0) {
    const current = Number((out[idx] ?? "").match(/^record_revision:\s*(\d+)/)?.[1] ?? "0");
    out[idx] = `record_revision: ${current + 1}`;
    return { lines: out, from: current, to: current + 1 };
  }
  const idIdx = findTopLevel(out, "id");
  out.splice(idIdx >= 0 ? idIdx + 1 : 0, 0, "record_revision: 1");
  return { lines: out, from: 0, to: 1 };
}

function loadScorecard(): Map<string, ScorecardEntry> {
  const map = new Map<string, ScorecardEntry>();
  if (!existsSync(SCORECARD_FILE)) return map;
  try {
    const parsed: unknown = JSON.parse(readFileSync(SCORECARD_FILE, "utf8"));
    const list = Array.isArray(parsed)
      ? parsed
      : Array.isArray(asRecord(parsed)["records"])
        ? (asRecord(parsed)["records"] as unknown[])
        : [];
    for (const raw of list) {
      const entry = asRecord(raw);
      const resourceId = typeof entry["resource_id"] === "string" ? entry["resource_id"] : "";
      const score = typeof entry["score"] === "number" ? entry["score"] : null;
      if (resourceId && score !== null) {
        map.set(resourceId, {
          resource_id: resourceId,
          github_repo: typeof entry["github_repo"] === "string" ? entry["github_repo"] : undefined,
          score,
          checked_at: typeof entry["checked_at"] === "string" ? entry["checked_at"] : undefined,
        });
      }
    }
  } catch {
    process.stderr.write(`Warning: could not parse ${SCORECARD_FILE}; ignoring scorecard.\n`);
  }
  return map;
}

function main(): void {
  const hasAdvisories = existsSync(ADVISORIES_FILE);
  const scorecard = loadScorecard();
  if (!hasAdvisories && scorecard.size === 0) {
    process.stdout.write(
      `No staged inputs found (${ADVISORIES_FILE}, ${SCORECARD_FILE}); nothing to promote.\n`,
    );
    return;
  }

  const staged: StagedAdvisories = hasAdvisories
    ? (JSON.parse(readFileSync(ADVISORIES_FILE, "utf8")) as StagedAdvisories)
    : { records: [] };
  const defaultCheckedAt = staged.checked_at ?? new Date().toISOString().slice(0, 10);
  const advisoryById = new Map<string, StagedAdvisoryRecord>();
  for (const rec of staged.records ?? []) {
    if (rec?.resource_id) advisoryById.set(rec.resource_id, rec);
  }

  const orderedIds = [...new Set([...advisoryById.keys(), ...scorecard.keys()])];
  const index = buildResourceIndex();

  let updated = 0;
  let unchanged = 0;
  let missing = 0;

  for (const resourceId of orderedIds) {
    const file = index.get(resourceId);
    if (!file) {
      process.stdout.write(`skip ${resourceId}: no resource file found\n`);
      missing++;
      continue;
    }
    const text = readFileSync(file, "utf8");
    const split = splitFrontmatter(text);
    if (!split) {
      process.stdout.write(`skip ${resourceId}: malformed frontmatter in ${file}\n`);
      missing++;
      continue;
    }

    let frontmatter: Record<string, unknown> = {};
    try {
      frontmatter = asRecord(yaml.load(split.fmLines.join("\n")));
    } catch {
      process.stdout.write(`skip ${resourceId}: could not parse frontmatter in ${file}\n`);
      missing++;
      continue;
    }
    const security = asRecord(frontmatter["security"]);
    const existingAdvisories = Array.isArray(security["advisories"])
      ? (security["advisories"] as unknown[])
      : [];
    const existingCheckedAt = dateString(security["advisories_checked_at"]);
    const existingOpenssf =
      typeof security["openssf_scorecard"] === "number" ? security["openssf_scorecard"] : null;
    const revision =
      typeof frontmatter["record_revision"] === "number" ? frontmatter["record_revision"] : 0;

    const stagedRecord = advisoryById.get(resourceId) ?? null;
    const nextAdvisories = stagedRecord
      ? (stagedRecord.advisories ?? [])
          .map((raw) => normalizeAdvisory(raw, true))
          .filter((adv): adv is Advisory => adv !== null)
      : null;
    const advChanged = nextAdvisories
      ? !advisoriesEqual(existingAdvisories, nextAdvisories)
      : false;
    const checkedChanged = stagedRecord ? existingCheckedAt !== defaultCheckedAt : false;

    const scorecardEntry = scorecard.get(resourceId) ?? null;
    const openssfChanged = scorecardEntry ? existingOpenssf !== scorecardEntry.score : false;

    if (stagedRecord?.for_version) {
      const versions = asRecord(frontmatter["versions"]);
      const latest =
        typeof versions["latest_stable"] === "string" ? versions["latest_stable"] : null;
      if (latest && latest !== stagedRecord.for_version) {
        process.stdout.write(
          `warning ${resourceId}: staged for_version ${stagedRecord.for_version} != record latest_stable ${latest}\n`,
        );
      }
    }

    if (!advChanged && !checkedChanged && !openssfChanged) {
      process.stdout.write(`unchanged ${resourceId} (rev ${revision})\n`);
      unchanged++;
      continue;
    }

    let nextLines = applyChanges(
      split.fmLines,
      nextAdvisories,
      stagedRecord ? defaultCheckedAt : null,
      scorecardEntry?.score ?? null,
    );
    const bumped = bumpRevision(nextLines);
    nextLines = bumped.lines;
    const outText = ["---", ...nextLines, "---", ...split.restLines].join("\n");
    writeFileSync(file, outText, "utf8");
    updated++;
    const parts: string[] = [];
    if (nextAdvisories) parts.push(`advisories=${nextAdvisories.length}`);
    if (checkedChanged) parts.push(`checked_at=${defaultCheckedAt}`);
    if (scorecardEntry) parts.push(`openssf=${scorecardEntry.score}`);
    process.stdout.write(
      `updated ${resourceId}: ${parts.join(", ")} record_revision ${bumped.from}->${bumped.to} (${file})\n`,
    );
  }

  process.stdout.write(
    `Promote summary: ${updated} updated, ${unchanged} unchanged, ${missing} skipped/missing.\n`,
  );
}

main();
