/**
 * Executable compatibility matrix proof parser & report model.
 *
 * Parses real resolver outputs (`npm install --package-lock-only --dry-run`,
 * `uv pip compile --dry-run`, `cargo generate-lockfile`) into machine-verified
 * `CompatibilityProof` records so stack compatibility claims carry resolution proofs.
 */

export interface CompatibilityProof {
  pair: [string, string];
  specs: [string, string];
  resolver: "npm" | "pnpm" | "uv" | "cargo";
  status: "verified" | "conflict" | "error";
  verified_resolve_at: string;
  peer_conflicts: string[];
  summary: string;
}

/** Parse npm resolver stdout/stderr into a structured CompatibilityProof. */
export function parseNpmResolveProof(input: {
  pair: [string, string];
  specs: [string, string];
  exitCode: number;
  stdout: string;
  stderr: string;
  now?: string;
}): CompatibilityProof {
  const verified_resolve_at = input.now ?? new Date().toISOString();
  const combined = `${input.stdout}\n${input.stderr}`;
  if (input.exitCode === 0) {
    return {
      pair: input.pair,
      specs: input.specs,
      resolver: "npm",
      status: "verified",
      verified_resolve_at,
      peer_conflicts: [],
      summary: `Resolved ${input.specs[0]} + ${input.specs[1]} cleanly via npm.`,
    };
  }

  const conflicts: string[] = [];
  for (const line of combined.split(/\r?\n/)) {
    const clean = line.replace(/^npm (ERR!|error)\s*/i, "").trim();
    if (
      /ERESOLVE|Could not resolve dependency|peer .* from |Conflicting peer dependency/i.test(clean)
    ) {
      if (!conflicts.includes(clean)) conflicts.push(clean);
    }
  }

  const isConflict = conflicts.length > 0 || /ERESOLVE/i.test(combined);
  return {
    pair: input.pair,
    specs: input.specs,
    resolver: "npm",
    status: isConflict ? "conflict" : "error",
    verified_resolve_at,
    peer_conflicts: conflicts.slice(0, 8),
    summary: isConflict
      ? `Peer dependency conflict resolving ${input.specs[0]} + ${input.specs[1]}.`
      : `Resolver failed with exit code ${input.exitCode}.`,
  };
}

/** Parse `uv` / `pip` resolver stderr into a structured CompatibilityProof. */
export function parseUvResolveProof(input: {
  pair: [string, string];
  specs: [string, string];
  exitCode: number;
  stderr: string;
  now?: string;
}): CompatibilityProof {
  const verified_resolve_at = input.now ?? new Date().toISOString();
  if (input.exitCode === 0) {
    return {
      pair: input.pair,
      specs: input.specs,
      resolver: "uv",
      status: "verified",
      verified_resolve_at,
      peer_conflicts: [],
      summary: `Resolved ${input.specs[0]} + ${input.specs[1]} cleanly via uv.`,
    };
  }
  const conflicts = input.stderr
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => /incompatible|depends on|No solution found|conflict/i.test(l))
    .slice(0, 8);
  return {
    pair: input.pair,
    specs: input.specs,
    resolver: "uv",
    status: conflicts.length > 0 ? "conflict" : "error",
    verified_resolve_at,
    peer_conflicts: conflicts,
    summary:
      conflicts.length > 0
        ? `Resolution conflict for ${input.specs[0]} + ${input.specs[1]}.`
        : `uv failed with exit code ${input.exitCode}.`,
  };
}
