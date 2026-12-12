import { checkVersionStatus } from "@toolchain-run/catalog-core";
import type { CatalogRecord } from "@toolchain-run/catalog-schema";
import { useState } from "react";
import { MarkdownContent } from "./MarkdownContent";
import { StatusBadge } from "./StatusBadge";

/** Interactive version tracker, installed-version EOL checker, and major-version delta notes. */
export function DetailVersionSection({ rec }: { rec: CatalogRecord }) {
  const [installedInput, setInstalledInput] = useState("");
  const trackedMajors = rec.versions?.tracked_majors ?? [];

  return (
    <section id="versions" className="space-y-3">
      <h2 className="text-lg font-medium text-[var(--color-text)]">
        Version intelligence &amp; lifecycle
      </h2>
      <div className="space-y-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
        <dl className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
          <div>
            <dt className="font-mono text-[var(--color-text-muted)]">Latest stable</dt>
            <dd className="mt-0.5 font-mono font-medium text-[var(--color-text)]">
              {rec.versions?.latest_stable ?? "unknown"}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[var(--color-text-muted)]">Recommended</dt>
            <dd className="mt-0.5 font-mono text-[var(--color-text)]">
              {rec.versions?.recommended_version ?? rec.versions?.latest_stable ?? "unknown"}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[var(--color-text-muted)]">LTS</dt>
            <dd className="mt-0.5 font-mono text-[var(--color-text)]">
              {rec.versions?.lts ?? "none"}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[var(--color-text-muted)]">Minimum supported</dt>
            <dd className="mt-0.5 font-mono text-[var(--color-text)]">
              {rec.versions?.minimum_supported ?? "not specified"}
            </dd>
          </div>
        </dl>

        <div className="border-t border-[var(--color-border)] pt-3">
          <label
            htmlFor="installed-version-input"
            className="block text-xs font-medium text-[var(--color-text)]"
          >
            Check a project-installed version against tracked releases
          </label>
          <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
            <input
              id="installed-version-input"
              type="text"
              value={installedInput}
              onChange={(e) => setInstalledInput(e.target.value)}
              placeholder={`e.g. ${trackedMajors[trackedMajors.length - 1]?.major ?? "1"}.0.0`}
              className="min-h-[44px] flex-1 rounded-md border border-[var(--color-border-control)] bg-[var(--color-bg)] px-3 py-2 font-mono text-xs text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]"
            />
            {installedInput && (
              <button
                type="button"
                onClick={() => setInstalledInput("")}
                className="min-h-[44px] rounded-md border border-[var(--color-border)] px-3.5 py-2 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              >
                Clear
              </button>
            )}
          </div>
          {installedInput.trim() !== "" &&
            (() => {
              const report = checkVersionStatus(rec, installedInput);
              const statusBadgeKey =
                report.installed_status === "eol"
                  ? "deprecated"
                  : report.installed_status === "maintenance"
                    ? "maintenance"
                    : report.installed_status === "current" ||
                        report.installed_status === "supported"
                      ? "active"
                      : "unverified";
              return (
                <div className="mt-2.5 space-y-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={statusBadgeKey} />
                    <span className="font-medium text-[var(--color-text)]">{report.advisory}</span>
                  </div>
                  <div className="flex flex-wrap gap-4 font-mono">
                    {report.migration_url && (
                      <a
                        href={report.migration_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[var(--color-text)] underline underline-offset-4"
                      >
                        Migration guide
                      </a>
                    )}
                    {report.docs_url && (
                      <a
                        href={report.docs_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[var(--color-text)] underline underline-offset-4"
                      >
                        Version documentation
                      </a>
                    )}
                  </div>
                </div>
              );
            })()}
        </div>
      </div>

      {trackedMajors.length > 0 && (
        <div className="overflow-x-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
          <table className="w-full min-w-[480px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-text-muted)]">
                <th className="px-3.5 py-2.5">Major</th>
                <th className="px-3.5 py-2.5">Status</th>
                <th className="px-3.5 py-2.5">Released</th>
                <th className="px-3.5 py-2.5">End of life</th>
                <th className="px-3.5 py-2.5">Migration &amp; docs</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {trackedMajors.map((m) => (
                <tr key={m.major}>
                  <td className="px-3.5 py-2.5 font-mono font-medium">{m.major}</td>
                  <td className="px-3.5 py-2.5 font-mono">{m.status}</td>
                  <td className="px-3.5 py-2.5 font-mono text-[var(--color-text-muted)]">
                    {m.released_at ?? "unknown"}
                  </td>
                  <td className="px-3.5 py-2.5 font-mono text-[var(--color-text-muted)]">
                    {m.eol_at ?? "not announced"}
                  </td>
                  <td className="space-x-3 px-3.5 py-2.5">
                    {m.migration_url && (
                      <a
                        href={m.migration_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[var(--color-text)] underline underline-offset-4"
                      >
                        Upgrade guide
                      </a>
                    )}
                    {m.docs_url && (
                      <a
                        href={m.docs_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[var(--color-text-muted)] underline underline-offset-4 hover:text-[var(--color-text)]"
                      >
                        Docs
                      </a>
                    )}
                    {!m.migration_url && !m.docs_url && (
                      <span className="text-[var(--color-text-muted)]">None listed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {(rec._version_snapshots ?? []).length > 0 && (
        <div className="space-y-2">
          {(rec._version_snapshots ?? []).map((snap) => (
            <details
              key={snap.applies_to_major}
              className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-sm"
            >
              <summary className="font-mono text-xs font-medium text-[var(--color-text)]">
                Version delta notes: v{snap.applies_to_major} ({snap.status})
              </summary>
              <div className="mt-3">
                <MarkdownContent content={snap.body} />
              </div>
            </details>
          ))}
        </div>
      )}
    </section>
  );
}
