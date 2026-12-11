/**
 * CVSS v3.1 base-score calculation from a vector string (FIRST specification).
 * Returns the score rounded up to one decimal place, or null for malformed
 * input (including CVSS v4.x vectors, which use a different formula).
 */

const AV: Record<string, number> = { N: 0.85, A: 0.62, L: 0.55, P: 0.2 };
const AC: Record<string, number> = { L: 0.77, H: 0.44 };
const UI: Record<string, number> = { N: 0.85, R: 0.62 };
const PR_UNCHANGED: Record<string, number> = { N: 0.85, L: 0.62, H: 0.27 };
const PR_CHANGED: Record<string, number> = { N: 0.85, L: 0.68, H: 0.5 };
const CIA: Record<string, number> = { N: 0, L: 0.22, H: 0.56 };

function roundUp(input: number): number {
  const intInput = Math.round(input * 100_000);
  if (intInput % 10_000 === 0) return intInput / 100_000;
  return (Math.floor(intInput / 10_000) + 1) / 10;
}

export function cvssBaseScore(vector: string | null | undefined): number | null {
  if (!vector || typeof vector !== "string") return null;
  const parts = vector.trim().split("/").filter(Boolean);
  if (parts.length === 0) return null;

  let metricParts = parts;
  const first = parts[0]?.toUpperCase() ?? "";
  if (/^CVSS:3\.[01]$/.test(first)) {
    metricParts = parts.slice(1);
  } else if (first.startsWith("CVSS:")) {
    return null;
  }
  if (metricParts.length !== 8) return null;

  const metrics = new Map<string, string>();
  for (const part of metricParts) {
    const idx = part.indexOf(":");
    if (idx <= 0 || idx === part.length - 1) return null;
    const key = part.slice(0, idx).toUpperCase();
    const value = part.slice(idx + 1).toUpperCase();
    if (metrics.has(key)) return null;
    metrics.set(key, value);
  }
  for (const key of ["AV", "AC", "PR", "UI", "S", "C", "I", "A"]) {
    if (!metrics.has(key)) return null;
  }

  const scope = metrics.get("S");
  if (scope !== "U" && scope !== "C") return null;
  const scopeChanged = scope === "C";

  const av = AV[metrics.get("AV") ?? ""];
  const ac = AC[metrics.get("AC") ?? ""];
  const ui = UI[metrics.get("UI") ?? ""];
  const pr = (scopeChanged ? PR_CHANGED : PR_UNCHANGED)[metrics.get("PR") ?? ""];
  const c = CIA[metrics.get("C") ?? ""];
  const i = CIA[metrics.get("I") ?? ""];
  const a = CIA[metrics.get("A") ?? ""];
  if (
    av === undefined ||
    ac === undefined ||
    ui === undefined ||
    pr === undefined ||
    c === undefined ||
    i === undefined ||
    a === undefined
  ) {
    return null;
  }

  const iscBase = 1 - (1 - c) * (1 - i) * (1 - a);
  const impact = scopeChanged
    ? 7.52 * (iscBase - 0.029) - 3.25 * (iscBase - 0.02) ** 15
    : 6.42 * iscBase;
  if (impact <= 0) return 0;

  const exploitability = 8.22 * av * ac * pr * ui;
  const base = scopeChanged
    ? Math.min(1.08 * (impact + exploitability), 10)
    : Math.min(impact + exploitability, 10);
  return Math.min(roundUp(base), 10);
}
