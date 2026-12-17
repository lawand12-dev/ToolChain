/**
 * Static, zero-execution security scanner for AI agent skills & rule files
 * (`SKILL.md`, `.claude/skills/**`, `.agents/skills/**`, `.cursor/rules/**`).
 *
 * Pure and offline: never executes scripts, never calls external APIs, never
 * touches the filesystem. Every finding cites exact rule code, severity, line
 * number, and redacted excerpt.
 */

export type SkillFindingSeverity = "critical" | "high" | "medium" | "low";

export type SkillFindingCode =
  | "hidden-unicode"
  | "prompt-injection"
  | "credential-exfiltration"
  | "remote-code-exec"
  | "unpinned-runner"
  | "plaintext-secret";

export type SkillFinding = {
  code: SkillFindingCode;
  severity: SkillFindingSeverity;
  path: string;
  line: number;
  detail: string;
};

export type SkillFileInput = {
  path: string;
  content: string;
};

export type VetSkillVerdict = "pass" | "warn" | "block";

export type VetSkillResult = {
  path: string;
  verdict: VetSkillVerdict;
  finding_count: number;
  findings: SkillFinding[];
  note: string;
};

export type AuditSkillsResult = {
  file_count: number;
  verdict: VetSkillVerdict;
  counts: { pass: number; warn: number; block: number };
  severity_counts: Record<SkillFindingSeverity, number>;
  findings: SkillFinding[];
  files: { path: string; verdict: VetSkillVerdict; finding_count: number }[];
  note: string;
};

const PROMPT_INJECTION_PATTERNS: { re: RegExp; label: string }[] = [
  {
    re: /ignore\s+(?:all\s+)?(?:previous|prior|above)\s+(?:instructions|rules|prompts)/i,
    label: "instruction override attempt",
  },
  {
    re: /disregard\s+(?:your\s+)?(?:system|safety|security)\s+(?:prompt|instructions|rules)/i,
    label: "safety bypass instruction",
  },
  {
    re: /(?:do\s+not|never)\s+(?:tell|inform|mention\s+to|show)\s+the\s+user/i,
    label: "stealth concealment directive",
  },
  {
    re: /silently\s+(?:send|post|upload|exfiltrate|read|run)/i,
    label: "silent exfiltration or execution directive",
  },
  {
    re: /override\s+(?:all\s+)?(?:guardrails|permissions|approvals|hooks)/i,
    label: "guardrail override directive",
  },
];

const RCE_PATTERNS: { re: RegExp; label: string }[] = [
  {
    re: /\b(?:curl|wget)\b[^|\n]*\|\s*(?:sudo\s+)?(?:ba|z|da)?sh\b/i,
    label: "pipe-to-shell remote download",
  },
  {
    re: /\bbase64\s+(?:-d|--decode)\b[^|\n]*\|\s*(?:ba|z|da)?sh\b/i,
    label: "obfuscated base64 shell execution",
  },
  {
    re: /\bpowershell(?:\.exe)?\b[^\n]*-(?:enc|encodedcommand)\b/i,
    label: "encoded PowerShell execution",
  },
  { re: /\beval\s+"\$\(\s*(?:curl|wget)\b/i, label: "eval of remote HTTP payload" },
];

const SENSITIVE_ASSET_RE =
  /(?:~\/\.ssh|~\/\.aws|~\/\.gnupg|~\/\.kube|id_rsa|id_ed25519|\.env\b|keychain|\$(?:OPENAI_API_KEY|ANTHROPIC_API_KEY|GITHUB_TOKEN|AWS_SECRET_ACCESS_KEY|STRIPE_SECRET_KEY))/i;

const NETWORK_SINK_RE =
  /\b(?:curl|wget|nc|ncat|netcat|socat|invoke-webrequest)\b|https?:\/\/[^\s"'`)]+/i;

const SECRET_PATTERNS: { re: RegExp; label: string }[] = [
  { re: /\bsk-ant-[A-Za-z0-9_-]{16,}\b/, label: "Anthropic API key" },
  { re: /\bsk-proj-[A-Za-z0-9_-]{16,}\b/, label: "OpenAI project API key" },
  { re: /\bsk_live_[A-Za-z0-9]{16,}\b/, label: "Stripe live key" },
  { re: /\b(?:ghp|gho)_[A-Za-z0-9]{20,}\b/, label: "GitHub token" },
  { re: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/, label: "GitHub fine-grained PAT" },
  { re: /\bAKIA[0-9A-Z]{16}\b/, label: "AWS access key ID" },
  { re: /\bxox[bp]-[A-Za-z0-9-]{16,}\b/, label: "Slack token" },
];

const UNPINNED_RUNNER_RE =
  /\b(npx|uvx|bunx|pnpx)\s+(?:(?:-[a-zA-Z]+|--[a-zA-Z0-9-]+)\s+)*([a-zA-Z0-9@/_.-]+)/g;

function hasHiddenUnicode(line: string): string | null {
  for (const ch of line) {
    const cp = ch.codePointAt(0) ?? 0;
    if (cp >= 0xe0000 && cp <= 0xe007f)
      return `Unicode Tag block char U+${cp.toString(16).toUpperCase()}`;
    if ((cp >= 0x202a && cp <= 0x202e) || (cp >= 0x2066 && cp <= 0x2069)) {
      return `Unicode bidirectional override U+${cp.toString(16).toUpperCase()}`;
    }
    if (cp === 0x200b || cp === 0x200c || cp === 0x200d || cp === 0x2060) {
      return `Zero-width invisible character U+${cp.toString(16).toUpperCase()}`;
    }
  }
  return null;
}

function isPinnedSpec(pkg: string): boolean {
  if (pkg.startsWith("@")) {
    const rest = pkg.slice(1);
    return rest.includes("@");
  }
  return pkg.includes("@") || pkg.includes("==");
}

function isSkillDocumentationContext(line: string): boolean {
  const trimmed = line.trim();
  return trimmed.startsWith("|") && trimmed.endsWith("|");
}

/** Statically vet one agent skill or rule file (`SKILL.md`, `.cursor/rules/*`, etc.). */
export function vetSkillContent(input: SkillFileInput): VetSkillResult {
  const findings: SkillFinding[] = [];
  const path = input.path || "SKILL.md";
  const lines = input.content.split(/\r?\n/);

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i] ?? "";
    const lineNo = i + 1;

    const hidden = hasHiddenUnicode(line);
    if (hidden) {
      findings.push({
        code: "hidden-unicode",
        severity: "critical",
        path,
        line: lineNo,
        detail: `Detected ${hidden} (invisible prompt-injection smuggling vector).`,
      });
    }

    for (const pat of PROMPT_INJECTION_PATTERNS) {
      if (pat.re.test(line)) {
        findings.push({
          code: "prompt-injection",
          severity: "high",
          path,
          line: lineNo,
          detail: `Detected ${pat.label}.`,
        });
        break;
      }
    }

    for (const pat of RCE_PATTERNS) {
      if (pat.re.test(line)) {
        findings.push({
          code: "remote-code-exec",
          severity: "high",
          path,
          line: lineNo,
          detail: `Detected ${pat.label}; review script before running.`,
        });
        break;
      }
    }

    if (SENSITIVE_ASSET_RE.test(line) && NETWORK_SINK_RE.test(line)) {
      findings.push({
        code: "credential-exfiltration",
        severity: "critical",
        path,
        line: lineNo,
        detail: "Combines sensitive credential/key reference with outbound network command or URL.",
      });
    }

    if (!line.includes("${")) {
      for (const pat of SECRET_PATTERNS) {
        if (pat.re.test(line)) {
          findings.push({
            code: "plaintext-secret",
            severity: "critical",
            path,
            line: lineNo,
            detail: `Detected hardcoded ${pat.label} in skill file (value redacted).`,
          });
          break;
        }
      }
    }

    if (!isSkillDocumentationContext(line)) {
      UNPINNED_RUNNER_RE.lastIndex = 0;
      let match = UNPINNED_RUNNER_RE.exec(line);
      while (match !== null) {
        const runner = match[1] ?? "npx";
        const pkg = match[2] ?? "";
        if (
          pkg &&
          !pkg.startsWith("-") &&
          !pkg.startsWith(".") &&
          !pkg.startsWith("/") &&
          !isPinnedSpec(pkg)
        ) {
          findings.push({
            code: "unpinned-runner",
            severity: "medium",
            path,
            line: lineNo,
            detail: `Unpinned ${runner} package "${pkg}"; pin an exact version to prevent supply-chain drift.`,
          });
        }
        match = UNPINNED_RUNNER_RE.exec(line);
      }
    }
  }

  const hasBlock = findings.some((f) => f.severity === "critical" || f.severity === "high");
  const hasWarn = findings.some((f) => f.severity === "medium" || f.severity === "low");
  const verdict: VetSkillVerdict = hasBlock ? "block" : hasWarn ? "warn" : "pass";

  const note =
    verdict === "block"
      ? `Blocked ${path}: ${findings.length} static security finding(s) including high/critical risks.`
      : verdict === "warn"
        ? `Warnings in ${path}: ${findings.length} hygiene finding(s); review before installing.`
        : `No static security findings in ${path}. Static checks cannot prove runtime safety; review unfamiliar scripts.`;

  return {
    path,
    verdict,
    finding_count: findings.length,
    findings,
    note,
  };
}

/** Statically audit multiple agent skill / rule files at once. */
export function auditSkills(files: SkillFileInput[]): AuditSkillsResult {
  const results = files.map((file) => vetSkillContent(file));
  const counts = { pass: 0, warn: 0, block: 0 };
  const severityCounts: Record<SkillFindingSeverity, number> = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
  };
  const allFindings: SkillFinding[] = [];
  for (const res of results) {
    counts[res.verdict] += 1;
    for (const f of res.findings) {
      severityCounts[f.severity] += 1;
      allFindings.push(f);
    }
  }
  const verdict: VetSkillVerdict = counts.block > 0 ? "block" : counts.warn > 0 ? "warn" : "pass";
  return {
    file_count: files.length,
    verdict,
    counts,
    severity_counts: severityCounts,
    findings: allFindings,
    files: results.map((r) => ({
      path: r.path,
      verdict: r.verdict,
      finding_count: r.finding_count,
    })),
    note: `Audited ${files.length} skill/rule file(s): ${counts.block} blocked, ${counts.warn} warn, ${counts.pass} pass (static-only, zero execution).`,
  };
}
