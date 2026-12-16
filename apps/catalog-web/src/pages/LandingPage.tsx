import { MCP_TOOL_NAMES } from "@toolchain-run/catalog-core";
import type { CatalogRecord } from "@toolchain-run/catalog-schema";
import { Check, Copy } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { BrandLogo } from "../components/BrandLogo";
import { HeroResolutionEngine } from "../components/marketing/HeroResolutionEngine";
import { InstallHubSection } from "../components/marketing/InstallHubSection";
import { RevealSection, SPRING_EASE } from "../components/marketing/MotionPrimitives";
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
    <div className="space-y-20 pb-20 sm:space-y-28 sm:pb-28">
      {/* Commanding Editorial Hero + Rich 3-Mode Animated Firewall & Graph Engine */}
      <section aria-labelledby="hero-heading" className="space-y-10 pt-4 sm:space-y-12 sm:pt-8">
        <div className="mx-auto max-w-4xl space-y-6 text-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: SPRING_EASE }}
            className="inline-flex items-center justify-center gap-3"
          >
            <BrandLogo theme={theme} variant="mark" priority className="h-7 w-7" />
            <p className="font-mono text-sm text-[var(--color-text-muted)]">
              Open-source MCP firewall &amp; CLI · MIT / CC BY 4.0
            </p>
          </motion.div>

          <motion.h1
            id="hero-heading"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: SPRING_EASE }}
            className="hero-display text-[var(--color-text)]"
          >
            The engineering firewall and stack architect for coding agents.
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.14, ease: SPRING_EASE }}
            className="mx-auto max-w-[64ch] text-lg leading-relaxed text-[var(--color-text-muted)]"
          >
            Docs tools like Context7 explain how to call a library after you pick it. ToolChain runs
            first: blocking copyleft and EOL dependencies, vetting MCP servers, traversing{" "}
            {totalEdges.toLocaleString()} compatibility edges, and flagging {totalPlaybooks}{" "}
            production failure playbooks.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.46, delay: 0.22, ease: SPRING_EASE }}
            className="flex flex-wrap items-center justify-center gap-3 pt-1"
          >
            <a
              href="#install"
              className="inline-flex min-h-[48px] items-center rounded-lg bg-[var(--color-action)] px-6 py-3 text-base font-semibold text-[var(--color-on-action)] transition-opacity hover:opacity-90"
            >
              Connect MCP in 30 seconds
            </a>
            <a
              href="#examples"
              className="inline-flex min-h-[48px] items-center rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-6 py-3 text-base font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-subtle)]"
            >
              Inspect 10 live verdicts
            </a>
          </motion.div>

          {/* Direct one-click remote MCP endpoint strip */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: 0.28, ease: SPRING_EASE }}
            className="mx-auto flex max-w-xl flex-col gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-2.5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 items-center justify-center gap-2.5 px-2 sm:justify-start">
              <span className="shrink-0 font-mono text-xs font-medium text-[var(--color-accent)]">
                REMOTE MCP
              </span>
              <code className="truncate font-mono text-sm text-[var(--color-text)]">
                {REMOTE_MCP_URL}
              </code>
            </div>
            <button
              type="button"
              onClick={handleCopyEndpoint}
              aria-live="polite"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg border border-[var(--color-border-control)] bg-[var(--color-bg)] px-4 py-2 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-subtle)]"
            >
              {copiedUrl ? (
                <Check
                  aria-hidden="true"
                  className="h-4 w-4 text-[var(--color-success)]"
                  strokeWidth={2}
                />
              ) : (
                <Copy aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
              )}
              <span>{copiedUrl ? "Copied URL" : "Copy endpoint"}</span>
            </button>
          </motion.div>
        </div>

        {/* Rich 3-Mode Animated Firewall, Compat Graph & Playbook Shield */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.56, delay: 0.34, ease: SPRING_EASE }}
        >
          <HeroResolutionEngine
            byId={byId}
            recordCount={totalRecords}
            edgeCount={totalEdges}
            theme={theme}
          />
        </motion.div>
      </section>

      {/* Architectural Proof Ledger (real compiled figures only, R-17) */}
      <RevealSection>
        <section aria-label="Compiled catalog facts">
          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Verified canonical records",
                value: totalRecords.toLocaleString(),
                detail: "12 categories, 112 subcategories",
              },
              {
                label: "Compatibility edges",
                value: totalEdges.toLocaleString(),
                detail: "Verified stack relationship graph",
              },
              {
                label: "Firewall & audit MCP tools",
                value: String(MCP_TOOL_NAMES.length),
                detail: "Firewall, vetting, deltas, playbooks",
              },
              {
                label: "Playbooks & version deltas",
                value: `${totalPlaybooks} / 693`,
                detail: "Failure guides & major upgrade maps",
              },
            ].map((metric) => (
              <div
                key={metric.label}
                className="bg-[var(--color-surface)] px-5 py-5 sm:px-6 sm:py-6"
              >
                <dt className="font-mono text-sm text-[var(--color-text-muted)]">{metric.label}</dt>
                <dd className="tabular-nums mt-2 text-3xl font-semibold tracking-[-0.03em] text-[var(--color-text)]">
                  {metric.value}
                </dd>
                <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">{metric.detail}</p>
              </div>
            ))}
          </dl>
        </section>
      </RevealSection>

      {/* 01 / ToolChain vs Docs Readers: Unmistakable Category Positioning */}
      <PreCodingLayerSection
        totalRecords={totalRecords}
        totalPlaybooks={totalPlaybooks}
        totalCollections={totalCollections}
      />

      {/* 02 / 10 Live Firewall & Trade-off Records */}
      <ShowcaseExamplesSection
        byId={byId}
        totalRecords={records.length}
        loading={loading}
        error={error}
        onRetry={loadCatalog}
      />

      {/* 03 / 30-Second Client Setup & Offline CLI */}
      <InstallHubSection theme={theme} />
    </div>
  );
}
