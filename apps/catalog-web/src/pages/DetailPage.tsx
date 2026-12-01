import type { CatalogRecord } from "@toolchain/catalog-schema";
import { Button } from "@toolchain/catalog-ui";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { formatKindLabel, getRecordVersion, repo } from "../data";

export function DetailPage() {
  const navigate = useNavigate();
  const { id = "" } = useParams();
  const decodedId = decodeURIComponent(id);
  const [rec, setRec] = useState<CatalogRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setSavedNotice(false);
    repo
      .getResource(decodedId)
      .then(setRec)
      .catch((e) => setError(e instanceof Error ? e.message : String(e)))
      .finally(() => setLoading(false));
  }, [decodedId]);

  if (loading) {
    return <p className="text-sm text-[var(--color-text-muted)]">Loading record...</p>;
  }
  if (error) {
    return (
      <p role="alert" className="text-sm text-[var(--color-danger)]">
        Failed to load record: {error}
      </p>
    );
  }
  if (!rec) {
    return (
      <section className="space-y-3">
        <h1 className="text-xl font-semibold">Record not found</h1>
        <p className="font-mono text-sm text-[var(--color-text-muted)]">{decodedId}</p>
        <Link to="/browse" className="text-sm text-[var(--color-action)] underline">
          Return to catalog
        </Link>
      </section>
    );
  }

  const useWhen = rec.fit?.use_when ?? rec.profile?.use_when ?? [];
  const avoidWhen = rec.fit?.avoid_when ?? rec.profile?.avoid_when ?? [];
  const tradeoffs = rec.fit?.tradeoffs ?? rec.profile?.tradeoffs ?? [];
  const unknowns = rec.unknowns ?? rec.profile?.unknowns ?? [];
  const edges = rec.relationships ?? rec.profile?.compatibility ?? [];
  const githubEditUrl = rec._path
    ? `https://github.com/lawand12-dev/ToolChain/edit/main/${rec._path}`
    : "https://github.com/lawand12-dev/ToolChain";

  const handleSaveChoice = async () => {
    await repo.saveChoice({
      id: `choice-${rec.id}-${Date.now()}`,
      resource_id: rec.id,
      project: "current-project",
      rationale: rec.summary,
      constraints: [],
      alternatives: edges.filter((e) => e.relation === "alternative_to").map((e) => e.target_id),
      saved_at: new Date().toISOString(),
      cited_evidence_ids: rec.evidence.map((e) => e.id),
    });
    setSavedNotice(true);
  };

  return (
    <article className="mx-auto max-w-[820px] space-y-8 pb-8">
      {/* 1. Identity, breadcrumbs, and actions */}
      <header className="space-y-3 border-b border-[var(--color-border)] pb-5">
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
          <span className="text-[var(--color-text-muted)]">{rec.subcategory ?? rec.id}</span>
        </nav>

        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-3xl font-semibold text-[var(--color-text)]">{rec.name}</h1>
            <p className="mt-1 font-mono text-xs text-[var(--color-text-muted)]">
              {rec.id} · {formatKindLabel(rec.kind)} · latest {getRecordVersion(rec)} ·{" "}
              {rec.software_status?.state ?? rec.lifecycle.status} (
              {rec.verification?.status ?? "unknown"}, checked{" "}
              {rec.verification?.last_verified_at ?? rec.lifecycle.checked_at})
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="ghost"
              onClick={() => navigate(`/compare?ids=${encodeURIComponent(rec.id)}`)}
            >
              Compare
            </Button>
            <Button onClick={handleSaveChoice}>
              {savedNotice ? "Saved to local choices" : "Save project choice"}
            </Button>
          </div>
        </div>

        <p className="text-base text-[var(--color-text)]">{rec.summary}</p>

        <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-sm">
          {rec.links.official_site && (
            <a
              href={rec.links.official_site}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--color-action)] underline underline-offset-4"
            >
              Official site
            </a>
          )}
          {rec.links.documentation && (
            <a
              href={rec.links.documentation}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--color-action)] underline underline-offset-4"
            >
              Documentation
            </a>
          )}
          {rec.links.repository && (
            <a
              href={rec.links.repository}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--color-action)] underline underline-offset-4"
            >
              Repository
            </a>
          )}
          <a
            href={githubEditUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--color-text-muted)] underline underline-offset-4"
          >
            Edit canonical file on GitHub
          </a>
        </div>
      </header>

      {/* 2. License vs Price (strictly separated) */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
            Software license
          </h2>
          <p className="mt-1 font-mono text-base font-semibold">{rec.license?.spdx ?? "unknown"}</p>
          <p className="text-xs text-[var(--color-text-muted)]">
            Verification status: {rec.license?.status ?? "unknown"}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
            Pricing model
          </h2>
          <p className="mt-1 font-mono text-base font-semibold">
            {rec.pricing?.model ?? "unknown"}
          </p>
          <p className="text-xs text-[var(--color-text-muted)]">
            {rec.pricing?.summary ?? "Price not verified."}
          </p>
        </div>
      </section>

      {/* 3. When to use / When to avoid */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
          <h2 className="text-sm font-semibold text-[var(--color-success)]">When to use</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm">
            {useWhen.map((item, i) => (
              <li key={i}>{item.statement}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
          <h2 className="text-sm font-semibold text-[var(--color-warning)]">When to avoid</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm">
            {avoidWhen.map((item, i) => (
              <li key={i}>{item.statement}</li>
            ))}
          </ul>
        </div>
      </section>

      {tradeoffs.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-base font-semibold">Trade-offs</h2>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--color-text)]">
            {tradeoffs.map((t, i) => (
              <li key={i}>{t.statement}</li>
            ))}
          </ul>
        </section>
      )}

      {/* 4. Compatibility and alternatives */}
      {edges.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-semibold">Compatibility and alternatives</h2>
          <div className="overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-xs text-[var(--color-text-muted)]">
                  <th className="px-3 py-2">Target</th>
                  <th className="px-3 py-2">Relation</th>
                  <th className="px-3 py-2">Version scope</th>
                  <th className="px-3 py-2">Conditions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)] text-xs">
                {edges.map((e, idx) => (
                  <tr key={`${e.target_id}-${idx}`}>
                    <td className="px-3 py-2 font-mono">
                      <Link
                        to={`/resources/${encodeURIComponent(e.target_id)}`}
                        className="text-[var(--color-action)] hover:underline"
                      >
                        {e.target_id}
                      </Link>
                    </td>
                    <td className="px-3 py-2 font-mono">{e.relation}</td>
                    <td className="px-3 py-2 font-mono">{e.version_constraint ?? "any"}</td>
                    <td className="px-3 py-2 text-[var(--color-text-muted)]">
                      {e.conditions ?? "None noted"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 5. Version snapshots if present */}
      {(rec._version_snapshots ?? []).length > 0 && (
        <section className="space-y-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
          <h2 className="text-base font-semibold">Tracked older major-version deltas</h2>
          {(rec._version_snapshots ?? []).map((snap) => (
            <details key={snap.applies_to_major} className="text-sm">
              <summary className="font-mono font-medium text-[var(--color-action)]">
                Major v{snap.applies_to_major} ({snap.status})
              </summary>
              <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-lg bg-[var(--color-surface-subtle)] p-3 text-xs">
                {snap.body}
              </pre>
            </details>
          ))}
        </section>
      )}

      {/* 6. Security & Trust */}
      {rec.security && (
        <section className="space-y-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
          <h2 className="text-base font-semibold">Security and trust</h2>
          <p className="font-mono text-xs text-[var(--color-text-muted)]">
            Execution model: {rec.security.execution_model ?? "unknown"}
            {rec.security.osv_ecosystem ? ` · OSV ecosystem: ${rec.security.osv_ecosystem}` : ""}
          </p>
          {rec.security.trust_notes && <p className="text-sm">{rec.security.trust_notes}</p>}
        </section>
      )}

      {/* 7. Explicit Unknowns */}
      <section className="space-y-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
        <h2 className="text-base font-semibold text-[var(--color-warning)]">Explicit unknowns</h2>
        {unknowns.length === 0 ? (
          <p className="text-sm text-[var(--color-text-muted)]">No open unknowns recorded.</p>
        ) : (
          <ul className="list-disc space-y-1 pl-5 text-sm">
            {unknowns.map((u, i) => (
              <li key={i}>{u}</li>
            ))}
          </ul>
        )}
      </section>

      {/* 8. Evidence Ledger */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold">Primary evidence ({rec.evidence.length})</h2>
        <ul className="divide-y divide-[var(--color-border)] rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm">
          {rec.evidence.map((e) => (
            <li key={e.id} className="p-3">
              <div className="flex flex-wrap items-baseline gap-2">
                <a
                  href={e.source_url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs font-semibold text-[var(--color-action)] underline"
                >
                  {e.id}
                </a>
                <span className="font-mono text-xs text-[var(--color-text-muted)]">
                  observed {e.observed_at} · {e.source_tier ?? e.verification}
                </span>
              </div>
              <p className="mt-1 text-sm">{e.claim}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 9. Addressable Markdown sections */}
      {(rec._sections ?? []).length > 0 && (
        <section className="space-y-2">
          <h2 className="text-base font-semibold">Full section reference</h2>
          <div className="space-y-2">
            {(rec._sections ?? []).map((sec) => (
              <details
                key={sec.name}
                open={sec.name === "installation-and-setup"}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3"
              >
                <summary className="font-mono text-xs font-semibold text-[var(--color-text)]">
                  ## {sec.name}
                </summary>
                <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-lg bg-[var(--color-surface-subtle)] p-3 font-mono text-xs">
                  {sec.body}
                </pre>
              </details>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
