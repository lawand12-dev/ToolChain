import { checkVersionStatus } from "@toolchain/catalog-core";
import type { CatalogRecord } from "@toolchain/catalog-schema";
import { Button } from "@toolchain/catalog-ui";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { MarkdownContent } from "../components/MarkdownContent";
import { StatusBadge } from "../components/StatusBadge";
import type { RelationshipsGraph } from "../data";
import {
  fetchRelationshipsIndex,
  formatKindLabel,
  formatPricingModel,
  getDomainFromUrl,
  getRecordVersion,
  repo,
} from "../data";

function formatSectionTitle(slug: string): string {
  return slug
    .split("-")
    .map((w, idx) => (idx === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w))
    .join(" ");
}

function formatSpecValue(val: unknown): string {
  if (val === null || val === undefined) return "unknown";
  if (typeof val === "boolean") return val ? "Yes" : "No";
  if (Array.isArray(val)) return val.map((v) => String(v)).join(", ");
  if (typeof val === "object") return JSON.stringify(val);
  return String(val);
}

export function DetailPage() {
  const navigate = useNavigate();
  const { id = "" } = useParams();
  const decodedId = decodeURIComponent(id);
  const [rec, setRec] = useState<CatalogRecord | null>(null);
  const [allRecords, setAllRecords] = useState<CatalogRecord[]>([]);
  const [relGraph, setRelGraph] = useState<RelationshipsGraph>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [installedInput, setInstalledInput] = useState("");

  useEffect(() => {
    setLoading(true);
    setError(null);
    setSavedNotice(false);
    Promise.all([
      repo.getResource(decodedId),
      repo.list(),
      fetchRelationshipsIndex().catch(() => ({}) as RelationshipsGraph),
    ])
      .then(([found, list, rels]) => {
        setRec(found);
        setAllRecords(list);
        setRelGraph(rels);
      })
      .catch((e) => setError(e instanceof Error ? e.message : String(e)))
      .finally(() => setLoading(false));
  }, [decodedId]);

  const byId = useMemo(() => new Map(allRecords.map((r) => [r.id, r])), [allRecords]);

  if (loading) {
    return (
      <p className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-sm text-[var(--color-text-muted)]">
        Loading canonical record {decodedId}...
      </p>
    );
  }
  if (error) {
    return (
      <p
        role="alert"
        className="rounded-xl border border-[var(--color-danger)] bg-[var(--color-surface)] p-5 text-sm text-[var(--color-danger)]"
      >
        Failed to load record: {error}
      </p>
    );
  }
  if (!rec) {
    return (
      <section className="space-y-3 py-6">
        <h1 className="text-xl font-semibold">Record not found</h1>
        <p className="font-mono text-sm text-[var(--color-text-muted)]">{decodedId}</p>
        <p className="text-sm text-[var(--color-text-muted)]">
          This canonical ID is not present in the compiled catalog or redirect registry.
        </p>
        <Link
          to="/browse"
          className="inline-flex min-h-[44px] items-center rounded-lg bg-[var(--color-action)] px-4 py-2 text-sm font-medium text-[var(--color-on-action)]"
        >
          Return to catalog
        </Link>
      </section>
    );
  }

  const useWhen = rec.fit?.use_when ?? rec.profile?.use_when ?? [];
  const avoidWhen = rec.fit?.avoid_when ?? rec.profile?.avoid_when ?? [];
  const tradeoffs = rec.fit?.tradeoffs ?? rec.profile?.tradeoffs ?? [];
  const unknowns = rec.unknowns ?? rec.profile?.unknowns ?? [];
  const outgoingEdges = rec.relationships ?? rec.profile?.compatibility ?? [];
  const incomingEdges = relGraph[rec.id]?.incoming ?? [];
  const sections = rec._sections ?? [];
  const trackedMajors = rec.versions?.tracked_majors ?? [];
  const platforms = rec.profile?.platforms ?? [];
  const languages = rec.profile?.languages ?? [];
  const specEntries = Object.entries(rec.spec ?? {}).filter(
    ([, v]) => v !== null && v !== undefined && !(Array.isArray(v) && v.length === 0),
  );
  const githubEditUrl = rec._path
    ? `https://github.com/lawand12-dev/ToolChain/edit/main/${rec._path}`
    : "https://github.com/lawand12-dev/ToolChain";

  const canonicalLinks = [
    { label: "Official site", url: rec.links.official_site },
    { label: "Documentation", url: rec.links.documentation },
    { label: "Repository", url: rec.links.repository },
    { label: "Changelog", url: rec.links.changelog },
    { label: "Security advisories", url: rec.links.security_advisories ?? rec.links.advisories },
    { label: "Pricing", url: rec.links.pricing },
  ].filter((item): item is { label: string; url: string } => Boolean(item.url));

  const handleSaveChoice = async () => {
    await repo.saveChoice({
      id: `choice-${rec.id}-${Date.now()}`,
      resource_id: rec.id,
      project: "current-project",
      rationale: rec.summary,
      constraints: [],
      alternatives: outgoingEdges
        .filter((e) => e.relation === "alternative_to")
        .map((e) => e.target_id),
      saved_at: new Date().toISOString().slice(0, 10),
      cited_evidence_ids: rec.evidence.map((e) => e.id),
    });
    setSavedNotice(true);
  };

  const handleCopyAgentCall = async () => {
    const cmd = `npm run catalog -- get ${rec.id}`;
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1600);
    } catch {
      setCopiedCmd(false);
    }
  };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 pb-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
      {/* Main editorial column */}
      <article className="min-w-0 space-y-8">
        {/* 1. Identity, breadcrumbs, canonical links, and actions */}
        <header className="space-y-4 border-b border-[var(--color-border)] pb-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-1.5 font-mono text-xs">
            <Link to="/browse" className="text-[var(--color-action)] hover:underline">
              catalog
            </Link>
            <span className="text-[var(--color-text-muted)]">/</span>
            {rec.primary_category && (
              <>
                <Link
                  to={`/browse?category=${encodeURIComponent(rec.primary_category)}`}
                  className="text-[var(--color-action)] hover:underline"
                >
                  {rec.primary_category}
                </Link>
                <span className="text-[var(--color-text-muted)]">/</span>
              </>
            )}
            {rec.subcategory && rec.primary_category ? (
              <Link
                to={`/browse?category=${encodeURIComponent(rec.primary_category)}&subcategory=${encodeURIComponent(rec.subcategory)}`}
                className="text-[var(--color-action)] hover:underline"
              >
                {rec.subcategory}
              </Link>
            ) : (
              <span className="text-[var(--color-text-muted)]">{rec.id}</span>
            )}
          </nav>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-3xl font-semibold text-[var(--color-text)]">{rec.name}</h1>
                <StatusBadge status={rec.software_status?.state ?? rec.lifecycle.status} />
                <StatusBadge status={rec.verification?.status} />
              </div>
              <p className="font-mono text-xs text-[var(--color-text-muted)]">
                {rec.id} · {formatKindLabel(rec.kind)} · latest v{getRecordVersion(rec)} · checked{" "}
                {rec.verification?.last_verified_at ?? rec.lifecycle.checked_at}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="ghost"
                onClick={() => navigate(`/compare?ids=${encodeURIComponent(rec.id)}`)}
              >
                Compare
              </Button>
              <Button variant="ghost" onClick={handleCopyAgentCall} aria-live="polite">
                {copiedCmd ? "Copied CLI command" : "Copy CLI command"}
              </Button>
              <Button onClick={handleSaveChoice}>
                {savedNotice ? "Saved to local choices" : "Save project choice"}
              </Button>
            </div>
          </div>

          <p className="max-w-[72ch] text-base leading-relaxed text-[var(--color-text)]">
            {rec.summary}
          </p>

          {/* Canonical Links Bar */}
          <div className="flex flex-wrap gap-2 pt-1">
            {canonicalLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-action)] hover:bg-[var(--color-surface-subtle)]"
              >
                <span>{link.label}</span>
                <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
                  ({getDomainFromUrl(link.url)})
                </span>
              </a>
            ))}
            <a
              href={githubEditUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[38px] items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-3 py-1.5 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            >
              Edit canonical Markdown on GitHub
            </a>
          </div>
        </header>

        {/* 2. License vs Pricing (strictly separated per DESIGN.md) */}
        <section id="license-pricing" className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
            <h2 className="font-mono text-xs font-semibold text-[var(--color-text-muted)]">
              SOFTWARE LICENSE
            </h2>
            <p className="mt-1.5 font-mono text-lg font-semibold text-[var(--color-text)]">
              {rec.license?.spdx ?? "unknown"}
            </p>
            <p className="mt-1 text-xs text-[var(--color-text-muted)]">
              Verification status:{" "}
              <span className="font-mono">{rec.license?.status ?? "unknown"}</span>
            </p>
          </div>
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
            <h2 className="font-mono text-xs font-semibold text-[var(--color-text-muted)]">
              PRICING MODEL
            </h2>
            <p className="mt-1.5 text-lg font-semibold text-[var(--color-text)]">
              {formatPricingModel(rec.pricing?.model)}
            </p>
            <p className="mt-1 text-xs text-[var(--color-text-muted)]">
              {rec.pricing?.summary ?? "Price not verified from official pricing page."}
            </p>
          </div>
        </section>

        {/* 3. Structured Fit Signals (Use when / Avoid when / Trade-offs) */}
        <section id="fit-signals" className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
              <h2 className="text-sm font-semibold text-[var(--color-success)]">When to use</h2>
              <ul className="mt-2.5 list-disc space-y-2 pl-5 text-sm">
                {useWhen.map((item, i) => (
                  <li key={i}>{item.statement}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
              <h2 className="text-sm font-semibold text-[var(--color-warning)]">When to avoid</h2>
              <ul className="mt-2.5 list-disc space-y-2 pl-5 text-sm">
                {avoidWhen.map((item, i) => (
                  <li key={i}>{item.statement}</li>
                ))}
              </ul>
            </div>
          </div>

          {tradeoffs.length > 0 && (
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
              <h2 className="text-sm font-semibold text-[var(--color-text)]">Known trade-offs</h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-[var(--color-text)]">
                {tradeoffs.map((t, i) => (
                  <li key={i}>{t.statement}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* 4. Compatibility & Alternatives Graph (Outgoing + Incoming) */}
        {(outgoingEdges.length > 0 || incomingEdges.length > 0) && (
          <section id="compatibility" className="space-y-3">
            <h2 className="text-lg font-semibold text-[var(--color-text)]">
              Compatibility &amp; alternatives ({outgoingEdges.length + incomingEdges.length})
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-xs text-[var(--color-text-muted)]">
                    <th className="px-3.5 py-2.5">Resource</th>
                    <th className="px-3.5 py-2.5">Relation</th>
                    <th className="px-3.5 py-2.5">Version scope</th>
                    <th className="px-3.5 py-2.5">Conditions</th>
                    <th className="px-3.5 py-2.5">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)] text-xs">
                  {outgoingEdges.map((e, idx) => {
                    const target = byId.get(e.target_id);
                    return (
                      <tr key={`out-${e.target_id}-${idx}`}>
                        <td className="px-3.5 py-2.5">
                          <Link
                            to={`/resources/${encodeURIComponent(e.target_id)}`}
                            className="font-medium text-[var(--color-action)] hover:underline"
                          >
                            {target?.name ?? e.target_id}
                          </Link>
                          <div className="font-mono text-[11px] text-[var(--color-text-muted)]">
                            {e.target_id}
                          </div>
                        </td>
                        <td className="px-3.5 py-2.5 font-mono">{e.relation}</td>
                        <td className="px-3.5 py-2.5 font-mono">
                          {e.target_version_range ?? e.version_constraint ?? "any"}
                        </td>
                        <td className="px-3.5 py-2.5 text-[var(--color-text-muted)]">
                          {e.conditions ?? "None noted"}
                        </td>
                        <td className="px-3.5 py-2.5">
                          <Link
                            to={`/compare?ids=${encodeURIComponent(`${rec.id},${e.target_id}`)}`}
                            className="font-medium text-[var(--color-action)] hover:underline"
                          >
                            Compare
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                  {incomingEdges.map((e, idx) => {
                    const srcId = e.source_id ?? "";
                    const src = byId.get(srcId);
                    return (
                      <tr key={`in-${srcId}-${idx}`}>
                        <td className="px-3.5 py-2.5">
                          <Link
                            to={`/resources/${encodeURIComponent(srcId)}`}
                            className="font-medium text-[var(--color-action)] hover:underline"
                          >
                            {src?.name ?? srcId}
                          </Link>
                          <div className="font-mono text-[11px] text-[var(--color-text-muted)]">
                            {srcId} (incoming)
                          </div>
                        </td>
                        <td className="px-3.5 py-2.5 font-mono">{e.relation}</td>
                        <td className="px-3.5 py-2.5 font-mono">
                          {e.source_version_range ?? "any"}
                        </td>
                        <td className="px-3.5 py-2.5 text-[var(--color-text-muted)]">
                          {e.conditions ?? "None noted"}
                        </td>
                        <td className="px-3.5 py-2.5">
                          <Link
                            to={`/compare?ids=${encodeURIComponent(`${rec.id},${srcId}`)}`}
                            className="font-medium text-[var(--color-action)] hover:underline"
                          >
                            Compare
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* 5. Version Intelligence, Installed Version Checker & Tracked Releases */}
        <section id="versions" className="space-y-3">
          <h2 className="text-lg font-medium text-[var(--color-text)]">
            Version intelligence &amp; lifecycle
          </h2>
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 space-y-3">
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
                  className="min-h-[40px] flex-1 rounded-md border border-[var(--color-border-control)] bg-[var(--color-bg)] px-3 py-1.5 font-mono text-xs text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]"
                />
                {installedInput && (
                  <button
                    type="button"
                    onClick={() => setInstalledInput("")}
                    className="min-h-[40px] rounded-md border border-[var(--color-border)] px-3 py-1.5 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                  >
                    Clear
                  </button>
                )}
              </div>
              {installedInput.trim() !== "" &&
                (() => {
                  const report = checkVersionStatus(rec, installedInput);
                  return (
                    <div className="mt-2.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3 text-xs space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <StatusBadge
                          status={
                            report.installed_status === "eol"
                              ? "deprecated"
                              : report.installed_status === "maintenance"
                                ? "maintenance"
                                : report.installed_status === "current" ||
                                    report.installed_status === "supported"
                                  ? "active"
                                  : "unverified"
                          }
                        />
                        <span className="font-medium text-[var(--color-text)]">
                          {report.advisory}
                        </span>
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
                      <td className="px-3.5 py-2.5 space-x-3">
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

        {/* 6. Full Rendered Markdown Documentation */}
        {sections.length > 0 && (
          <section id="documentation" className="space-y-4">
            <h2 className="text-lg font-semibold text-[var(--color-text)]">
              Technical reference documentation
            </h2>
            <div className="space-y-4">
              {sections.map((sec) => (
                <section
                  key={sec.name}
                  id={`sec-${sec.name}`}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
                >
                  <h3 className="mb-3 border-b border-[var(--color-border)] pb-2 text-base font-semibold text-[var(--color-text)]">
                    {formatSectionTitle(sec.name)}
                  </h3>
                  <MarkdownContent content={sec.body} />
                </section>
              ))}
            </div>
          </section>
        )}

        {/* 7. Security & Trust */}
        {rec.security && (
          <section
            id="security"
            className="space-y-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
          >
            <h2 className="text-base font-semibold text-[var(--color-text)]">
              Security &amp; execution model
            </h2>
            <p className="font-mono text-xs text-[var(--color-text-muted)]">
              Execution model: {rec.security.execution_model ?? "unknown"}
              {rec.security.osv_ecosystem ? ` · OSV ecosystem: ${rec.security.osv_ecosystem}` : ""}
            </p>
            {(rec.security.permissions_required ?? []).length > 0 && (
              <p className="font-mono text-xs text-[var(--color-text-muted)]">
                Permissions: {(rec.security.permissions_required ?? []).join(", ")}
              </p>
            )}
            {rec.security.trust_notes && <p className="text-sm">{rec.security.trust_notes}</p>}
          </section>
        )}

        {/* 8. Explicit Unknowns */}
        <section
          id="unknowns"
          className="space-y-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
        >
          <h2 className="text-base font-semibold text-[var(--color-warning)]">Explicit unknowns</h2>
          {unknowns.length === 0 ? (
            <p className="text-sm text-[var(--color-text-muted)]">
              No open unknowns recorded for this revision.
            </p>
          ) : (
            <ul className="list-disc space-y-1.5 pl-5 text-sm">
              {unknowns.map((u, i) => (
                <li key={i}>{u}</li>
              ))}
            </ul>
          )}
        </section>

        {/* 9. Primary Evidence Ledger */}
        <section id="evidence" className="space-y-3">
          <h2 className="text-lg font-semibold text-[var(--color-text)]">
            Primary evidence ledger ({rec.evidence.length})
          </h2>
          <ul className="divide-y divide-[var(--color-border)] rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm">
            {rec.evidence.map((e) => (
              <li key={e.id} className="p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <a
                    href={e.source_url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs font-semibold text-[var(--color-action)] underline"
                  >
                    {e.id} ({getDomainFromUrl(e.source_url)})
                  </a>
                  <span className="font-mono text-xs text-[var(--color-text-muted)]">
                    observed {e.observed_at} · {e.source_tier ?? e.verification}
                    {e.version_scope ? ` · scope ${e.version_scope}` : ""}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[var(--color-text)]">{e.claim}</p>
              </li>
            ))}
          </ul>
        </section>
      </article>

      {/* Sticky Right Reference Sidebar */}
      <aside
        aria-label="Record metadata and navigation"
        className="min-w-0 space-y-4 lg:sticky lg:top-20"
      >
        {/* Quick Specs Ledger */}
        <div className="space-y-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-xs">
          <h2 className="font-mono text-xs font-semibold text-[var(--color-text-muted)]">
            SPECIFICATIONS
          </h2>
          <dl className="space-y-2.5">
            {rec.maintainer && (
              <div>
                <dt className="text-[var(--color-text-muted)]">Maintainer</dt>
                <dd className="mt-0.5 font-medium text-[var(--color-text)]">
                  {rec.maintainer.url ? (
                    <a
                      href={rec.maintainer.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--color-action)] hover:underline"
                    >
                      {rec.maintainer.name}
                    </a>
                  ) : (
                    rec.maintainer.name
                  )}{" "}
                  <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
                    ({rec.maintainer.type})
                  </span>
                </dd>
              </div>
            )}
            {platforms.length > 0 && (
              <div>
                <dt className="text-[var(--color-text-muted)]">Platforms</dt>
                <dd className="mt-0.5 font-mono text-[var(--color-text)]">
                  {platforms.join(", ")}
                </dd>
              </div>
            )}
            {languages.length > 0 && (
              <div>
                <dt className="text-[var(--color-text-muted)]">Languages</dt>
                <dd className="mt-0.5 font-mono text-[var(--color-text)]">
                  {languages.join(", ")}
                </dd>
              </div>
            )}
            {rec.external_ids?.github_repo && (
              <div>
                <dt className="text-[var(--color-text-muted)]">GitHub</dt>
                <dd className="mt-0.5 font-mono text-[var(--color-text)]">
                  {rec.external_ids.github_repo}
                </dd>
              </div>
            )}
            {rec.external_ids?.purl && (
              <div>
                <dt className="text-[var(--color-text-muted)]">Package URL</dt>
                <dd className="mt-0.5 break-all font-mono text-[var(--color-text)]">
                  {rec.external_ids.purl}
                </dd>
              </div>
            )}
            {specEntries.slice(0, 8).map(([key, val]) => (
              <div key={key}>
                <dt className="text-[var(--color-text-muted)]">{key.replace(/_/g, " ")}</dt>
                <dd className="mt-0.5 break-words font-mono text-[var(--color-text)]">
                  {formatSpecValue(val)}
                </dd>
              </div>
            ))}
          </dl>

          {(rec.tags ?? []).length > 0 && (
            <div className="border-t border-[var(--color-border)] pt-3">
              <p className="mb-1.5 text-[var(--color-text-muted)]">Controlled tags</p>
              <div className="flex flex-wrap gap-1.5">
                {(rec.tags ?? []).map((t) => (
                  <Link
                    key={t}
                    to={`/browse?tag=${encodeURIComponent(t)}`}
                    className="rounded border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--color-action)] hover:underline"
                  >
                    #{t}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Section Jump TOC */}
        <nav
          aria-label="On this page"
          className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-xs"
        >
          <p className="mb-2 font-mono font-semibold text-[var(--color-text-muted)]">
            ON THIS PAGE
          </p>
          <ul className="space-y-1.5">
            <li>
              <a href="#license-pricing" className="text-[var(--color-action)] hover:underline">
                License &amp; pricing
              </a>
            </li>
            <li>
              <a href="#fit-signals" className="text-[var(--color-action)] hover:underline">
                When to use / avoid
              </a>
            </li>
            {(outgoingEdges.length > 0 || incomingEdges.length > 0) && (
              <li>
                <a href="#compatibility" className="text-[var(--color-action)] hover:underline">
                  Compatibility graph
                </a>
              </li>
            )}
            {sections.map((sec) => (
              <li key={sec.name}>
                <a
                  href={`#sec-${sec.name}`}
                  className="text-[var(--color-text-muted)] hover:text-[var(--color-action)] hover:underline"
                >
                  {formatSectionTitle(sec.name)}
                </a>
              </li>
            ))}
            <li>
              <a href="#unknowns" className="text-[var(--color-action)] hover:underline">
                Explicit unknowns
              </a>
            </li>
            <li>
              <a href="#evidence" className="text-[var(--color-action)] hover:underline">
                Primary evidence ({rec.evidence.length})
              </a>
            </li>
          </ul>
        </nav>
      </aside>
    </div>
  );
}
