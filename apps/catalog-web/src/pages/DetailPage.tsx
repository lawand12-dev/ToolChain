import type { CatalogRecord } from "@toolchain-run/catalog-schema";
import { Button } from "@toolchain-run/catalog-ui";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { CompatibilityExplorer } from "../components/CompatibilityExplorer";
import { DetailSidebar } from "../components/DetailSidebar";
import { DetailVersionSection } from "../components/DetailVersionSection";
import { MarkdownContent } from "../components/MarkdownContent";
import { ResourceIcon } from "../components/ResourceIcon";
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

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    setSavedNotice(false);
    Promise.all([
      repo.getResource(decodedId),
      repo.list(),
      fetchRelationshipsIndex().catch(() => ({}) as RelationshipsGraph),
    ])
      .then(([found, list, rels]) => {
        if (!active) return;
        setRec(found);
        setAllRecords(list);
        setRelGraph(rels);
        if (found) {
          document.title = `${found.name} (v${getRecordVersion(found)}) - ToolChain`;
        } else {
          document.title = `Record not found - ToolChain`;
        }
      })
      .catch((e) => {
        if (active) setError(e instanceof Error ? e.message : String(e));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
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
      <article className="min-w-0 space-y-8">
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
            <div className="flex items-start gap-3.5">
              <ResourceIcon
                name={rec.name}
                iconUrl={rec._icon_url}
                iconMode={rec._icon_mode}
                size="lg"
              />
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

          <div className="flex flex-wrap gap-2 pt-1">
            {canonicalLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-xs font-medium text-[var(--color-action)] hover:bg-[var(--color-surface-subtle)]"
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
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-3 py-2 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            >
              Edit canonical Markdown on GitHub
            </a>
          </div>
        </header>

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
            <CompatibilityExplorer rootId={rec.id} allRecords={allRecords} graph={relGraph} />
          </section>
        )}

        <DetailVersionSection rec={rec} />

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

      <DetailSidebar rec={rec} hasEdges={outgoingEdges.length > 0 || incomingEdges.length > 0} />
    </div>
  );
}
