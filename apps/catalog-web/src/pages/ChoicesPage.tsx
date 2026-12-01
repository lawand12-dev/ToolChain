import type { CatalogRecord } from "@toolchain/catalog-schema";
import type { CatalogChoice } from "@toolchain/catalog-ui";
import { Button } from "@toolchain/catalog-ui";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { repo } from "../data";

export function ChoicesPage() {
  const [records, setRecords] = useState<CatalogRecord[]>([]);
  const [choices, setChoices] = useState<CatalogChoice[]>([]);
  const [resourceId, setResourceId] = useState("tech:postgresql");
  const [project, setProject] = useState("");
  const [rationale, setRationale] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project.trim() || !rationale.trim()) {
      setFormError("Enter both a project name and a rationale before saving.");
      return;
    }
    setFormError(null);
    await repo.saveChoice({
      id: `choice-${Date.now()}`,
      resource_id: resourceId,
      project: project.trim(),
      rationale: rationale.trim(),
      constraints: [],
      alternatives: [],
      saved_at: new Date().toISOString().slice(0, 10),
      cited_evidence_ids: [],
    });
    setProject("");
    setRationale("");
    await refresh();
  };

  return (
    <section className="mx-auto max-w-[780px] space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Project choices</h1>
        <p className="text-sm text-[var(--color-text-muted)]">
          Stored strictly in your browser localStorage. Never uploaded or synced to any server.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
      >
        <h2 className="text-sm font-semibold">Record a local engineering choice</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="choice-resource" className="mb-1 block text-xs font-medium">
              Resource
            </label>
            <select
              id="choice-resource"
              value={resourceId}
              onChange={(e) => setResourceId(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-sm"
            >
              {records.map((r) => (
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
              className="min-h-[44px] w-full rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-sm"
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
            className="min-h-[44px] w-full rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-sm"
          />
        </div>
        {formError && (
          <p role="alert" className="text-xs text-[var(--color-danger)]">
            {formError}
          </p>
        )}
        <Button type="submit">Save choice locally</Button>
      </form>

      {choices.length === 0 ? (
        <p className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-sm text-[var(--color-text-muted)]">
          No locally saved project choices yet.
        </p>
      ) : (
        <ul className="space-y-3">
          {choices.map((c) => (
            <li
              key={c.id}
              className="flex flex-col gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <p className="text-sm">
                  <strong>{c.project}</strong> ·{" "}
                  <Link
                    to={`/resources/${encodeURIComponent(c.resource_id)}`}
                    className="font-mono text-[var(--color-action)] underline"
                  >
                    {c.resource_id}
                  </Link>
                  <span className="ml-2 font-mono text-xs text-[var(--color-text-muted)]">
                    saved {c.saved_at}
                  </span>
                </p>
                <p className="text-sm text-[var(--color-text-muted)]">{c.rationale}</p>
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
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
