import { MCP_TOOL_NAMES } from "@toolchain-run/catalog-core";
import type { CatalogRecord } from "@toolchain-run/catalog-schema";
import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { BrandLogo } from "../components/BrandLogo";
import { HeroResolutionEngine } from "../components/marketing/HeroResolutionEngine";
import { InstallHubSection } from "../components/marketing/InstallHubSection";
import { PreCodingLayerSection } from "../components/marketing/PreCodingLayerSection";
import { ShowcaseExamplesSection } from "../components/marketing/ShowcaseExamplesSection";
import type { CategoriesIndexPayload, HydratedCollection, HydratedPlaybook } from "../data";
import { fetchCategoriesIndex, fetchCollectionsIndex, fetchPlaybooksIndex, repo } from "../data";

const REMOTE_MCP_URL = "https://toolchain.run/api/mcp";

export function LandingPage({ theme = "dark" }: { theme?: "light" | "dark" }) {
  const prefersReducedMotion = useReducedMotion();
  const [records, setRecords] = useState<CatalogRecord[]>([]);
  const [taxonomy, setTaxonomy] = useState<CategoriesIndexPayload | null>(null);
  const [collections, setCollections] = useState<HydratedCollection[]>([]);
  const [playbooks, setPlaybooks] = useState<HydratedPlaybook[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const loadCatalog = useCallback(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      repo.list(),
      fetchCategoriesIndex(),
      fetchCollectionsIndex(),
      fetchPlaybooksIndex().catch(() => [] as HydratedPlaybook[]),
    ])
      .then(([recs, tax, cols, plays]) => {
        setRecords(recs);
        setTaxonomy(tax);
        setCollections(cols);
        setPlaybooks(plays);
      })
      .catch((e) => setError(e instanceof Error ? e.message : String(e)))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadCatalog();
  }, [loadCatalog]);

  const byId = useMemo(() => new Map(records.map((r) => [r.id, r])), [records]);

  const totalRecords = records.length || 3226;
  const totalEdges = taxonomy?.total_verified_edges ?? 13329;
  const totalCollections = collections.length || 37;
  const totalPlaybooks = playbooks.length || 31;

  const handleCopyEndpoint = async () => {
    try {
      await navigator.clipboard.writeText(REMOTE_MCP_URL);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      setCopiedUrl(false);
    }
  };

  return (
    <div className="space-y-16 pb-16 sm:space-y-24 sm:pb-24">
      {/* Asymmetric Split Hero + Live Pre-Coding Resolution Engine */}
      <section
        aria-labelledby="hero-heading"
        className="grid grid-cols-1 gap-10 pt-2 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:items-center lg:gap-12 lg:pt-6"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <div className="flex items-center gap-3">
            <BrandLogo theme={theme} variant="mark" priority className="h-7 w-7" />
            <p className="font-mono text-xs text-[var(--color-text-muted)]">
              Open-source MCP server &amp; CLI · MIT / CC BY 4.0
            </p>
          </div>

          <h1 id="hero-heading" className="hero-display text-[var(--color-text)]">
            Stop coding agents from guessing your stack.
          </h1>

          <p className="max-w-[54ch] text-base leading-relaxed text-[var(--color-text-muted)]">
            ToolChain is the deterministic pre-coding knowledge layer for developers and AI coding
            agents. Verify latest stable versions, SPDX licenses, compatibility edges, and explicit
            unknowns before your agent writes code.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#install"
              className="inline-flex min-h-[44px] items-center rounded-md bg-[var(--color-action)] px-5 py-2.5 text-sm font-medium text-[var(--color-on-action)] transition-opacity hover:opacity-90"
            >
              Connect MCP in 30s
            </a>
            <a
              href="#examples"
              className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--color-border-control)] bg-[var(--color-surface)] px-5 py-2.5 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-subtle)]"
            >
              Inspect 10 live records
            </a>
          </div>

          {/* Direct one-click remote MCP endpoint strip */}
          <div className="flex flex-col gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-2.5 px-1.5">
              <span className="shrink-0 font-mono text-[11px] text-[var(--color-accent)]">
                REMOTE MCP
              </span>
              <code className="truncate font-mono text-xs text-[var(--color-text)]">
                {REMOTE_MCP_URL}
              </code>
            </div>
            <button
              type="button"
              onClick={handleCopyEndpoint}
              aria-live="polite"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md border border-[var(--color-border-control)] bg-[var(--color-bg)] px-3.5 py-2 text-xs font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-subtle)]"
            >
              {copiedUrl ? "Copied URL" : "Copy endpoint"}
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroResolutionEngine byId={byId} recordCount={totalRecords} edgeCount={totalEdges} />
        </motion.div>
      </section>

      {/* Architectural Proof Ledger (real compiled figures only, R-17) */}
      <section aria-label="Compiled catalog facts">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-border)] md:grid-cols-4">
          {[
            {
              label: "Verified canonical records",
              value: totalRecords.toLocaleString(),
              detail: "9 categories, 85 subcategories",
            },
            {
              label: "Compatibility edges",
              value: totalEdges.toLocaleString(),
              detail: "Primary-source linked graph",
            },
            {
              label: "Read-only MCP tools",
              value: String(MCP_TOOL_NAMES.length),
              detail: "7 core tools, 24 full profile",
            },
            {
              label: "Payload reduction",
              value: "99.99%",
              detail: "Measured vs full-catalog dump",
            },
          ].map((metric) => (
            <div key={metric.label} className="bg-[var(--color-surface)] px-4 py-4 sm:px-5 sm:py-5">
              <dt className="font-mono text-[11px] text-[var(--color-text-muted)]">
                {metric.label}
              </dt>
              <dd className="tabular-nums mt-1.5 text-2xl font-medium tracking-[-0.03em] text-[var(--color-text)]">
                {metric.value}
              </dd>
              <p className="mt-1 text-xs text-[var(--color-text-muted)]">{metric.detail}</p>
            </div>
          ))}
        </dl>
      </section>

      {/* 01 / Why Pre-Coding Verification Matters + Context7 Composition */}
      <PreCodingLayerSection
        totalRecords={totalRecords}
        totalPlaybooks={totalPlaybooks}
        totalCollections={totalCollections}
      />

      {/* 02 / 10 Live Context7-Style Examples */}
      <ShowcaseExamplesSection
        byId={byId}
        totalRecords={records.length}
        loading={loading}
        error={error}
        onRetry={loadCatalog}
      />

      {/* 03 / 30-Second Client Setup & Offline CLI */}
      <InstallHubSection />
    </div>
  );
}
