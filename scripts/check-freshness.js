#!/usr/bin/env node
/**
 * check-freshness.js
 * Evidence-first freshness audit. Re-checks evidence/lifecycle staleness.
 * Usage: node scripts/check-freshness.js [catalog.json] [today] [maxEvidenceAgeDays]
 */
const fs = require("node:fs");
const path = "generated/catalog.json";
const input = process.argv[2] || path;

if (!fs.existsSync(input)) {
  console.error(`No catalog at ${input}. Run node scripts/build-catalog.js first.`);
  process.exit(1);
}

const records = JSON.parse(fs.readFileSync(input, "utf8"));
const today = process.argv[3] || new Date().toISOString().slice(0, 10);
const maxEvidenceAgeDays = Number.parseInt(process.argv[4] || "180", 10);

function daysBetween(from, to) {
  const a = Date.parse(from);
  const b = Date.parse(to);
  if (Number.isNaN(a) || Number.isNaN(b)) return null;
  return Math.round((b - a) / 86400000);
}

const issues = [];
for (const r of records) {
  const lcAge = daysBetween(r.lifecycle?.checked_at || "", today);
  if (lcAge === null)
    issues.push({
      resource_id: r.id,
      kind: "missing_checked_at",
      detail: "lifecycle.checked_at unparseable",
    });
  else if (lcAge > 365)
    issues.push({
      resource_id: r.id,
      kind: "stale_lifecycle",
      detail: `checked ${lcAge} days ago`,
      age_days: lcAge,
    });
  if (r.lifecycle?.status === "deprecated" || r.lifecycle?.status === "unavailable") {
    issues.push({ resource_id: r.id, kind: "deprecated", detail: `status: ${r.lifecycle.status}` });
  }
  for (const ev of r.evidence || []) {
    const evAge = daysBetween(ev.observed_at || "", today);
    if (evAge !== null && evAge > maxEvidenceAgeDays) {
      issues.push({
        resource_id: r.id,
        kind: "stale_evidence",
        detail: `${ev.id} observed ${evAge} days ago`,
        age_days: evAge,
      });
    }
  }
}
issues.sort((a, b) => a.resource_id.localeCompare(b.resource_id));
console.log(
  JSON.stringify({ today, checked: records.length, issue_count: issues.length, issues }, null, 2),
);
