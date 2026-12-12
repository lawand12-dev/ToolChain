import type { CatalogRecord } from "@toolchain-run/catalog-schema";
import type { CatalogChoice } from "@toolchain-run/catalog-ui";
import { Button } from "@toolchain-run/catalog-ui";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { z } from "zod";
import { StatusBadge } from "../components/StatusBadge";
import { repo } from "../data";

const ChoiceFormSchema = z.object({
  resource_id: z.string().min(1, "Select a catalog resource."),
  project: z.string().trim().min(2, "Project name must be at least 2 characters.").max(80),
  rationale: z
    .string()
    .trim()
    .min(8, "Enter a concrete rationale (at least 8 characters).")
    .max(400),
  constraintsRaw: z.string().max(300).optional(),
  alternativesRaw: z.string().max(300).optional(),
});

function splitCommaList(raw?: string): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function ChoicesPage() {
  const [records, setRecords] = useState<CatalogRecord[]>([]);
  const [choices, setChoices] = useState<CatalogChoice[]>([]);
  const [resourceId, setResourceId] = useState("tech:postgresql");
  const [project, setProject] = useState("");
  const [rationale, setRationale] = useState("");
  const [constraintsRaw, setConstraintsRaw] = useState("");
  const [alternativesRaw, setAlternativesRaw] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const refresh = async () => {
    setChoices(await repo.listChoices());
  };

  useEffect(() => {
    repo
      .list()
      .then((list) => {
        setRecords(list);
        if (list[0] && !list.some((r) => r.id === resourceId)) setResourceId(list[0].id);
      })
      .catch(() => null);
    refresh();
  }, []);

  const byId = useMemo(() => new Map(records.map((r) => [r.id, r])), [records]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = ChoiceFormSchema.safeParse({
      resource_id: resourceId,
      project,
      rationale,
      constraintsRaw,
      alternativesRaw,
    });
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Check required fields.");
      return;
    }
    setFormError(null);
    const matchedRecord = byId.get(parsed.data.resource_id);
    await repo.saveChoice({
      id: `choice-${Date.now()}`,
      resource_id: parsed.data.resource_id,
      project: parsed.data.project,
      rationale: parsed.data.rationale,
      constraints: splitCommaList(parsed.data.constraintsRaw),
      alternatives: splitCommaList(parsed.data.alternativesRaw),
      saved_at: new Date().toISOString().slice(0, 10),
      cited_evidence_ids: matchedRecord ? matchedRecord.evidence.map((ev) => ev.id) : [],
    });
    setProject("");
    setRationale("");
    setConstraintsRaw("");
    setAlternativesRaw("");
    await refresh();
  };

  const handleCopyMarkdownAdr = async () => {
    const lines = [
      "# Project Architecture Choices (ToolChain Export)",
      "",
      ...choices.flatMap((c) => {
        const rec = byId.get(c.resource_id);
        return [
          `## ${c.project}: ${rec?.name ?? c.resource_id} (\`${c.resource_id}\`)`,
          `- **Saved:** ${c.saved_at}`,
          `- **Rationale:** ${c.rationale}`,
          ...(c.constraints.length ? [`- **Constraints:** ${c.constraints.join(", ")}`] : []),
          ...(c.alternatives.length
            ? [`- **Considered alternatives:** ${c.alternatives.join(", ")}`]
            : []),
          ...(rec?.links.official_site ? [`- **Primary site:** ${rec.links.official_site}`] : []),
          "",
        ];
      }),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setExportNotice("Copied Markdown ADR to clipboard.");
      window.setTimeout(() => setExportNotice(null), 2200);
    } catch {
      setExportNotice("Clipboard unavailable in this browser context.");
    }
  };

  return (
    <section className="mx-auto max-w-[840px] space-y-6 pb-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">Project choices</h1>
          <p className="text-sm text-[var(--color-text-muted)]">
            Stored strictly in your browser localStorage. Never uploaded or synced to any server.
          </p>
        </div>
        {choices.length > 0 && (
          <Button variant="ghost" onClick={handleCopyMarkdownAdr} aria-live="polite">
            {exportNotice ?? "Copy as Markdown ADR"}
          </Button>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
      >
        <h2 className="text-sm font-semibold text-[var(--color-text)]">
          Record a local engineering choice
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="choice-resource" className="mb-1 block text-xs font-medium">
              Catalog resource
            </label>
            <select
              id="choice-resource"
              value={resourceId}
              onChange={(e) => setResourceId(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)]"
            >
              {[...records]
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.id})
                  </option>
                ))}
            </select>
          </div>
          <div>
            <label htmlFor="choice-project" className="mb-1 block text-xs font-medium">
              Project name
            </label>
            <input
              id="choice-project"
              type="text"
              value={project}
              onChange={(e) => setProject(e.target.value)}
              placeholder="e.g. billing-api"
              className="min-h-[44px] w-full rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="choice-rationale" className="mb-1 block text-xs font-medium">
            Rationale
          </label>
          <input
            id="choice-rationale"
            type="text"
            value={rationale}
            onChange={(e) => setRationale(e.target.value)}
            placeholder="e.g. Zero-binary ORM fits Cloudflare Workers deployment"
            className="min-h-[44px] w-full rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)]"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="choice-constraints" className="mb-1 block text-xs font-medium">
              Constraints (optional, comma-separated)
            </label>
            <input
              id="choice-constraints"
              type="text"
              value={constraintsRaw}
              onChange={(e) => setConstraintsRaw(e.target.value)}
              placeholder="e.g. MIT license, edge runtime, self-hostable"
              className="min-h-[44px] w-full rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)]"
            />
          </div>
          <div>
            <label htmlFor="choice-alternatives" className="mb-1 block text-xs font-medium">
              Considered alternatives (optional, comma-separated)
            </label>
            <input
              id="choice-alternatives"
              type="text"
              value={alternativesRaw}
              onChange={(e) => setAlternativesRaw(e.target.value)}
              placeholder="e.g. tech:prisma, tech:sqlite"
              className="min-h-[44px] w-full rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)]"
            />
          </div>
        </div>

        {formError && (
          <p role="alert" className="text-xs font-medium text-[var(--color-danger)]">
            {formError}
          </p>
        )}
        <Button type="submit">Save choice locally</Button>
      </form>

      {choices.length === 0 ? (
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-sm text-[var(--color-text-muted)]">
          <p className="font-medium text-[var(--color-text)]">
            No locally saved project choices yet.
          </p>
          <p className="mt-1">
            Record a choice above or click &ldquo;Save project choice&rdquo; on any resource page to
            track your stack decisions and watch for upstream freshness alerts.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {choices.map((c) => {
            const liveRec = byId.get(c.resource_id);
            const liveStatus = liveRec?.software_status?.state ?? liveRec?.lifecycle.status;
            const liveVerifiedAt =
              liveRec?.verification?.last_verified_at ?? liveRec?.lifecycle.checked_at;
            const needsReview =
              liveStatus === "deprecated" ||
              liveStatus === "archived" ||
              liveStatus === "discontinued" ||
              liveRec?.verification?.status === "stale" ||
              liveRec?.verification?.status === "disputed" ||
              Boolean(liveVerifiedAt && c.saved_at && liveVerifiedAt > c.saved_at.slice(0, 10));

            return (
              <li
                key={c.id}
                className="space-y-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <strong>{c.project}</strong>
                      <span className="text-[var(--color-text-muted)]">/</span>
                      <Link
                        to={`/resources/${encodeURIComponent(c.resource_id)}`}
                        className="font-mono font-medium text-[var(--color-action)] underline"
                      >
                        {liveRec?.name ?? c.resource_id}
                      </Link>
                      {liveRec && <StatusBadge status={liveRec.verification?.status} />}
                      <span className="font-mono text-xs text-[var(--color-text-muted)]">
                        saved {c.saved_at.slice(0, 10)}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--color-text)]">{c.rationale}</p>
                    {c.constraints.length > 0 && (
                      <p className="text-xs text-[var(--color-text-muted)]">
                        Constraints: {c.constraints.join(", ")}
                      </p>
                    )}
                    {c.alternatives.length > 0 && (
                      <p className="text-xs text-[var(--color-text-muted)]">
                        Considered alternatives: {c.alternatives.join(", ")}
                      </p>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    onClick={async () => {
                      await repo.removeChoice(c.id);
                      await refresh();
                    }}
                  >
                    Remove
                  </Button>
                </div>

                {needsReview && liveRec && (
                  <div
                    role="status"
                    className="rounded-lg border border-[var(--color-warning)] bg-[var(--color-surface-subtle)] px-3 py-2 text-xs text-[var(--color-warning)]"
                  >
                    Review recommended: {liveRec.name} is currently{" "}
                    <span className="font-mono">{liveStatus}</span> (checked{" "}
                    <span className="font-mono">{liveVerifiedAt}</span>).{" "}
                    <Link to={`/resources/${encodeURIComponent(liveRec.id)}`} className="underline">
                      Inspect updated evidence
                    </Link>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
