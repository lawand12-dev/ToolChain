import type { CatalogRecord } from "@toolchain-run/catalog-schema";
import { Link } from "react-router";

function formatSpecValue(val: unknown): string {
  if (val === null || val === undefined) return "unknown";
  if (typeof val === "boolean") return val ? "Yes" : "No";
  if (Array.isArray(val)) return val.map((v) => String(v)).join(", ");
  if (typeof val === "object") return JSON.stringify(val);
  return String(val);
}

function formatSectionTitle(slug: string): string {
  return slug
    .split("-")
    .map((w, idx) => (idx === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w))
    .join(" ");
}

/** Sticky right-hand specifications ledger and in-page section TOC for a resource record. */
export function DetailSidebar({ rec, hasEdges }: { rec: CatalogRecord; hasEdges: boolean }) {
  const platforms = rec.profile?.platforms ?? [];
  const languages = rec.profile?.languages ?? [];
  const sections = rec._sections ?? [];
  const specEntries = Object.entries(rec.spec ?? {}).filter(
    ([, v]) => v !== null && v !== undefined && !(Array.isArray(v) && v.length === 0),
  );

  return (
    <aside
      aria-label="Record metadata and navigation"
      className="min-w-0 space-y-4 lg:sticky lg:top-20"
    >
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
              <dd className="mt-0.5 font-mono text-[var(--color-text)]">{platforms.join(", ")}</dd>
            </div>
          )}
          {languages.length > 0 && (
            <div>
              <dt className="text-[var(--color-text-muted)]">Languages</dt>
              <dd className="mt-0.5 font-mono text-[var(--color-text)]">{languages.join(", ")}</dd>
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
                  className="inline-flex min-h-[32px] items-center rounded border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--color-action)] hover:underline"
                >
                  #{t}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <nav
        aria-label="On this page"
        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-xs"
      >
        <p className="mb-2 font-mono font-semibold text-[var(--color-text-muted)]">ON THIS PAGE</p>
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
          {hasEdges && (
            <li>
              <a href="#compatibility" className="text-[var(--color-action)] hover:underline">
                Compatibility graph
              </a>
            </li>
          )}
          <li>
            <a href="#versions" className="text-[var(--color-action)] hover:underline">
              Version intelligence
            </a>
          </li>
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
  );
}
