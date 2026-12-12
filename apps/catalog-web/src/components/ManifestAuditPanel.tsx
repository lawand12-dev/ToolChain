import { auditProjectManifests, formatAuditMarkdown } from "@toolchain-run/catalog-core";
import type { CatalogRecord, PlaybookRecord } from "@toolchain-run/catalog-schema/types";
import { Button } from "@toolchain-run/catalog-ui";
import { AlertTriangle, BookOpen, Check, Copy, Download, ShieldAlert } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router";
import { StatusBadge } from "./StatusBadge";

const SAMPLE_MANIFESTS: { label: string; filename: string; content: string }[] = [
  {
    label: "TypeScript SaaS (with EOL & AGPL)",
    filename: "package.json",
    content: JSON.stringify(
      {
        name: "acme-saas",
        engines: { node: ">=22.0.0" },
        dependencies: {
          next: "^15.1.0",
          react: "^19.0.0",
          "react-router": "^6.28.0",
          "drizzle-orm": "^0.45.0",
          pg: "^8.13.0",
          "better-auth": "^1.7.0",
          stripe: "^23.0.0",
          ioredis: "^5.4.0",
        },
        devDependencies: {
          vitest: "^5.1.0",
          "@biomejs/biome": "^2.6.0",
        },
      },
      null,
      2,
    ),
  },
  {
    label: "Python AI Agent API",
    filename: "pyproject.toml",
    content: `[project]
name = "agent-api"
requires-python = ">=3.12"
dependencies = [
  "fastapi>=0.117.0",
  "pydantic-ai>=2.60.0",
  "langgraph>=1.2.0",
  "langfuse>=3.0.0",
  "qdrant-client>=1.12.0",
  "psycopg>=3.2.0",
]
`,
  },
];

type ManifestAuditPanelProps = {
  records: CatalogRecord[];
  playbooks: PlaybookRecord[];
};

export function ManifestAuditPanel({ records, playbooks }: ManifestAuditPanelProps) {
  const [filename, setFilename] = useState(SAMPLE_MANIFESTS[0]!.filename);
  const [content, setContent] = useState(SAMPLE_MANIFESTS[0]!.content);
  const [copied, setCopied] = useState<"md" | "sbom" | null>(null);

  const report = useMemo(() => {
    if (records.length === 0 || !content.trim()) return null;
    return auditProjectManifests(records, playbooks, [{ filename, content }]);
  }, [records, playbooks, filename, content]);

  const copyPayload = async (mode: "md" | "sbom") => {
    if (!report) return;
    const text =
      mode === "md"
        ? formatAuditMarkdown(report)
        : `${JSON.stringify(report.cyclonedx_bom, null, 2)}\n`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(mode);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  };

  const downloadFile = (name: string, body: string, mime: string) => {
    const blob = new Blob([body], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="space-y-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5 lg:sticky lg:top-20"
      >
        <div>
          <p className="font-mono text-xs text-[var(--color-text-muted)]">Sample manifests</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {SAMPLE_MANIFESTS.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => {
                  setFilename(s.filename);
                  setContent(s.content);
                }}
                className="min-h-[44px] rounded-md border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-3 py-1.5 text-xs text-[var(--color-text)] transition-colors hover:border-[var(--color-border-control)]"
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="audit-filename"
            className="block text-xs font-medium text-[var(--color-text)]"
          >
            Manifest format
          </label>
          <select
            id="audit-filename"
            value={filename}
            onChange={(e) => setFilename(e.target.value)}
            className="min-h-[44px] w-full rounded-md border border-[var(--color-border-control)] bg-[var(--color-bg)] px-3 text-xs text-[var(--color-text)]"
          >
            <option value="package.json">package.json (Node / npm)</option>
            <option value="pyproject.toml">pyproject.toml (Python PEP 621 / Poetry)</option>
            <option value="Cargo.toml">Cargo.toml (Rust)</option>
            <option value="go.mod">go.mod (Go)</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="audit-content"
            className="block text-xs font-medium text-[var(--color-text)]"
          >
            Paste manifest contents (runs locally in your browser)
          </label>
          <textarea
            id="audit-content"
            rows={12}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste package.json, pyproject.toml, Cargo.toml, or go.mod..."
            className="w-full rounded-md border border-[var(--color-border-control)] bg-[var(--color-bg)] px-3 py-2 font-mono text-xs text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]"
          />
        </div>
        <p className="text-xs text-[var(--color-text-muted)]">
          Nothing is uploaded. Auditing runs deterministically in your browser against the local
          catalog index.
        </p>
      </form>

      <div className="min-w-0 space-y-6">
        {!report ? (
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-sm text-[var(--color-text-muted)]">
            Paste a manifest on the left to inspect EOL majors, license obligations, SemVer stack
            conflicts, and matching engineering playbooks.
          </div>
        ) : (
          <>
            <section className="flex flex-col gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="font-mono text-xs text-[var(--color-text-muted)]">
                  {report.summary.resolved_count} resolved · {report.summary.unresolved_count}{" "}
                  outside catalog · {report.summary.eol_count} EOL · {report.summary.conflict_count}{" "}
                  conflict(s) · {report.summary.license_alert_count} license alert(s)
                </p>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Deterministic audit with CycloneDX 1.6 SBOM projection.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Button onClick={() => copyPayload("md")} aria-live="polite">
                  {copied === "md" ? (
                    <Check aria-hidden="true" className="mr-1.5 h-3.5 w-3.5" />
                  ) : (
                    <Copy aria-hidden="true" className="mr-1.5 h-3.5 w-3.5" />
                  )}
                  {copied === "md" ? "Copied Audit MD" : "Copy Audit MD"}
                </Button>
                <Button
                  variant="ghost"
                  onClick={() =>
                    downloadFile(
                      "toolchain-cyclonedx-sbom.json",
                      `${JSON.stringify(report.cyclonedx_bom, null, 2)}\n`,
                      "application/json;charset=utf-8",
                    )
                  }
                >
                  <Download aria-hidden="true" className="mr-1.5 h-3.5 w-3.5" />
                  CycloneDX SBOM
                </Button>
              </div>
            </section>

            {report.eol_or_outdated.length > 0 && (
              <section className="space-y-2 rounded-lg border border-[var(--color-danger)] bg-[var(--color-surface)] p-5">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--color-danger)]">
                  <AlertTriangle aria-hidden="true" className="h-4 w-4" />
                  <span>EOL &amp; maintenance advisories ({report.eol_or_outdated.length})</span>
                </h2>
                <ul className="space-y-2 text-xs text-[var(--color-text)]">
                  {report.eol_or_outdated.map((d) => (
                    <li
                      key={d.resource_id}
                      className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          to={`/resources/${encodeURIComponent(d.resource_id)}`}
                          className="font-medium underline underline-offset-4"
                        >
                          {d.resource_name}
                        </Link>
                        <span className="font-mono text-[var(--color-text-muted)]">
                          installed {d.installed_spec}
                        </span>
                        <StatusBadge status={d.version_check.installed_status} />
                      </div>
                      <p className="mt-1 text-[var(--color-text-muted)]">
                        {d.version_check.advisory}
                      </p>
                      {d.version_check.migration_url && (
                        <a
                          href={d.version_check.migration_url}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1 inline-block font-mono text-[var(--color-action)] underline"
                        >
                          Migration guide
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {(report.stack_conflicts.length > 0 || report.license_alerts.length > 0) && (
              <section className="space-y-3 rounded-lg border border-[var(--color-warning)] bg-[var(--color-surface)] p-5">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--color-warning)]">
                  <ShieldAlert aria-hidden="true" className="h-4 w-4" />
                  <span>
                    Compatibility &amp; license checks (
                    {report.stack_conflicts.length + report.license_alerts.length})
                  </span>
                </h2>
                <ul className="space-y-1.5 text-xs text-[var(--color-text)]">
                  {report.stack_conflicts.map((c, idx) => (
                    <li key={`conf-${idx}`} className="flex items-start gap-2">
                      <span className="rounded border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-1.5 py-0.5 font-mono text-[10px] uppercase">
                        {c.severity}
                      </span>
                      <span>{c.detail}</span>
                    </li>
                  ))}
                  {report.license_alerts.map((l) => (
                    <li key={`lic-${l.resource_id}`} className="flex items-start gap-2">
                      <span className="rounded border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-1.5 py-0.5 font-mono text-[10px]">
                        {l.license_spdx}
                      </span>
                      <span>{l.detail}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {report.recommended_playbooks.length > 0 && (
              <section className="space-y-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                <h2 className="flex items-center gap-2 text-sm font-medium text-[var(--color-text)]">
                  <BookOpen aria-hidden="true" className="h-4 w-4 text-[var(--color-text-muted)]" />
                  <span>
                    Matching engineering playbooks ({report.recommended_playbooks.length})
                  </span>
                </h2>
                <ul className="divide-y divide-[var(--color-border)] text-xs">
                  {report.recommended_playbooks.map((pb) => (
                    <li key={pb.slug} className="py-2.5 first:pt-0 last:pb-0">
                      <Link
                        to={`/playbooks#${encodeURIComponent(pb.slug)}`}
                        className="font-medium text-[var(--color-text)] underline underline-offset-4"
                      >
                        {pb.title}
                      </Link>
                      <p className="mt-0.5 font-mono text-[11px] text-[var(--color-text-muted)]">
                        {pb.domain} · matched {pb.matched_resource_ids.join(", ")}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="overflow-x-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
              <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-text-muted)]">
                    <th className="px-4 py-2.5">Package</th>
                    <th className="px-4 py-2.5">Canonical ID</th>
                    <th className="px-4 py-2.5">Installed</th>
                    <th className="px-4 py-2.5">Latest</th>
                    <th className="px-4 py-2.5">Status</th>
                    <th className="px-4 py-2.5">License</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)]">
                  {report.resolved_dependencies.map((dep) => (
                    <tr key={`${dep.package_name}:${dep.resource_id}`}>
                      <td className="px-4 py-2.5 font-mono text-[var(--color-text)]">
                        {dep.package_name}
                      </td>
                      <td className="px-4 py-2.5">
                        <Link
                          to={`/resources/${encodeURIComponent(dep.resource_id)}`}
                          className="font-mono text-[var(--color-action)] hover:underline"
                        >
                          {dep.resource_id}
                        </Link>
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[var(--color-text-muted)]">
                        {dep.installed_spec}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[var(--color-text)]">
                        {dep.version_check.latest_stable ?? "unknown"}
                      </td>
                      <td className="px-4 py-2.5">
                        <StatusBadge status={dep.version_check.installed_status} />
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[var(--color-text-muted)]">
                        {dep.license_spdx ?? "unknown"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
