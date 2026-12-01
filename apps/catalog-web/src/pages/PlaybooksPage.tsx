import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { MarkdownContent } from "../components/MarkdownContent";
import { ResourceIcon } from "../components/ResourceIcon";
import type { HydratedPlaybook } from "../data";
import { fetchPlaybooksIndex, formatKindLabel } from "../data";

export function PlaybooksPage() {
  const [playbooks, setPlaybooks] = useState<HydratedPlaybook[]>([]);
  const [domainFilter, setDomainFilter] = useState<string>("all");
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPlaybooksIndex()
      .then((list) => {
        setPlaybooks(list);
        const hashSlug = window.location.hash.replace(/^#/, "");
        if (hashSlug && list.some((p) => p.slug === hashSlug)) {
          setExpandedSlug(hashSlug);
        } else if (list[0]) {
          setExpandedSlug(list[0].slug);
        }
      })
      .catch((e) => setError(e instanceof Error ? e.message : String(e)))
      .finally(() => setLoading(false));
  }, []);

  const domains = useMemo(
    () => ["all", ...Array.from(new Set(playbooks.map((p) => p.domain))).sort()],
    [playbooks],
  );

  const visible = useMemo(() => {
    if (domainFilter === "all") return playbooks;
    return playbooks.filter((p) => p.domain === domainFilter);
  }, [playbooks, domainFilter]);

  return (
    <section className="space-y-6 pb-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">
            Engineering problem playbooks
          </h1>
          <p className="mt-1 max-w-[70ch] text-sm text-[var(--color-text-muted)]">
            Canonical failure modes, pitfalls, production SQL/code patterns, and verification
            checklists. Queryable by AI agents via the{" "}
            <code className="rounded bg-[var(--color-surface-subtle)] px-1.5 py-0.5 font-mono text-xs text-[var(--color-text)]">
              get_playbook
            </code>{" "}
            MCP tool before choosing libraries.
          </p>
        </div>

        <fieldset className="flex flex-wrap gap-2 border-0 p-0">
          <legend className="sr-only">Filter playbooks by engineering domain</legend>
          {domains.map((dom) => (
            <button
              key={dom}
              type="button"
              aria-pressed={domainFilter === dom}
              onClick={() => setDomainFilter(dom)}
              className={`min-h-[44px] rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                domainFilter === dom
                  ? "bg-[var(--color-action)] text-[var(--color-on-action)]"
                  : "border border-[var(--color-border-control)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
              }`}
            >
              {dom === "all" ? `All (${playbooks.length})` : formatKindLabel(dom)}
            </button>
          ))}
        </fieldset>
      </div>

      {loading && (
        <p className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-sm text-[var(--color-text-muted)]">
          Loading problem playbooks...
        </p>
      )}
      {error && (
        <p
          role="alert"
          className="rounded-xl border border-[var(--color-danger)] bg-[var(--color-surface)] p-5 text-sm text-[var(--color-danger)]"
        >
          Failed to load playbooks: {error}
        </p>
      )}

      <div className="space-y-5">
        {visible.map((pb) => {
          const isOpen = expandedSlug === pb.slug;
          return (
            <article
              key={pb.slug}
              id={pb.slug}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6"
            >
              <div className="flex flex-col gap-3 border-b border-[var(--color-border)] pb-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold text-[var(--color-text)]">{pb.title}</h2>
                    <span className="rounded border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2 py-0.5 font-mono text-xs text-[var(--color-text-muted)]">
                      {pb.domain}
                    </span>
                  </div>
                  <p className="max-w-[76ch] text-sm text-[var(--color-text-muted)]">
                    {pb.summary}
                  </p>
                  <p className="font-mono text-xs text-[var(--color-text-muted)]">
                    slug: {pb.slug} · {pb.pitfalls.length} pitfalls · reviewed {pb.last_reviewed_at}
                  </p>
                </div>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedSlug(isOpen ? null : pb.slug)}
                  className="inline-flex min-h-[44px] shrink-0 items-center rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--color-text)] hover:bg-[var(--color-surface)]"
                >
                  {isOpen ? "Hide full guide" : "Read full guide"}
                </button>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <h3 className="font-mono text-[11px] font-medium text-[var(--color-text-muted)]">
                    COMMON FAILURE MODES &amp; PITFALLS
                  </h3>
                  <ul className="space-y-2 text-xs text-[var(--color-text)]">
                    {pb.pitfalls.map((pit) => (
                      <li
                        key={pit.title}
                        className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3"
                      >
                        <p className="font-semibold text-[var(--color-text)]">{pit.title}</p>
                        <p className="mt-1 leading-relaxed text-[var(--color-text-muted)]">
                          {pit.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-mono text-[11px] font-medium text-[var(--color-text-muted)]">
                      RECOMMENDED PATTERNS
                    </h3>
                    <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--color-text)]">
                      {pb.recommended_patterns.map((pat) => (
                        <li key={pat}>{pat}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-mono text-[11px] font-medium text-[var(--color-text-muted)]">
                      VERIFICATION CHECKLIST
                    </h3>
                    <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--color-text-muted)]">
                      {pb.verification_checklist.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {pb.resolved_resources.length > 0 && (
                <div className="mt-4 border-t border-[var(--color-border)] pt-4">
                  <h3 className="mb-2.5 font-mono text-[11px] font-medium text-[var(--color-text-muted)]">
                    RELATED VERIFIED CATALOG RECORDS
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {pb.resolved_resources.map((res) => (
                      <Link
                        key={res.id}
                        to={`/resources/${encodeURIComponent(res.id)}`}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--color-action)] hover:border-[var(--color-action)]"
                      >
                        <ResourceIcon
                          name={res.name ?? res.id}
                          iconUrl={res.icon_url}
                          iconMode={res.icon_mode}
                          size="sm"
                        />
                        <span>{res.name ?? res.id}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {isOpen && (
                <div className="mt-5 space-y-4 border-t border-[var(--color-border)] pt-5">
                  <MarkdownContent content={pb.body} />
                  <div className="border-t border-[var(--color-border)] pt-3">
                    <h3 className="mb-1.5 font-mono text-[11px] font-medium text-[var(--color-text-muted)]">
                      PRIMARY SOURCES
                    </h3>
                    <ul className="flex flex-wrap gap-3 text-xs">
                      {pb.sources.map((src) => (
                        <li key={src.url}>
                          <a
                            href={src.url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[var(--color-action)] underline underline-offset-2"
                          >
                            {src.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
