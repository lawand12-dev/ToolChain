import type { ScoredRecord } from "@ai-agents/catalog-core";
import type { CatalogRecord } from "@ai-agents/catalog-schema";
import { Button, StaticCatalogRepository } from "@ai-agents/catalog-ui";
import type { CatalogChoice, CatalogRepository } from "@ai-agents/catalog-ui";
import { useEffect, useMemo, useState } from "react";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";

const repo: CatalogRepository = new StaticCatalogRepository("/catalog.json");

export function App() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <nav className="mx-auto flex max-w-[1440px] items-center gap-4 p-4">
          <Link to="/browse" className="font-semibold">
            AI-agents catalog
          </Link>
          <NavLink to="/browse">Browse</NavLink>
          <NavLink to="/compare">Compare</NavLink>
          <NavLink to="/choices">Project choices</NavLink>
          <span className="ml-auto text-sm text-[var(--color-text-muted)]">local · offline</span>
        </nav>
      </header>
      <main className="mx-auto max-w-[1440px] p-4">
        <Routes>
          <Route path="/" element={<Browse />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/choices" element={<Choices />} />
          <Route path="/resources/:id" element={<Detail />} />
          <Route path="*" element={<p>Not found.</p>} />
        </Routes>
      </main>
    </div>
  );
}

function Browse() {
  const [params, setParams] = useSearchParams();
  const query = params.get("query") ?? "";
  const kind = params.get("kind") ?? "";
  const [results, setResults] = useState<ScoredRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    repo
      .search({ query, kind: kind ? [kind as never] : undefined, limit: 50 })
      .then(setResults)
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false));
  }, [query, kind]);

  return (
    <section>
      <h1 className="mb-3 text-xl font-semibold">Browse</h1>
      <div className="mb-4 flex flex-wrap gap-2">
        <input
          aria-label="Search"
          className="rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2"
          placeholder="Search tools, capabilities, tasks…"
          value={query}
          onChange={(e) => {
            const p = new URLSearchParams(params);
            if (e.target.value) p.set("query", e.target.value);
            else p.delete("query");
            setParams(p);
          }}
        />
        <label className="sr-only" htmlFor="kind">
          Kind
        </label>
        <select
          id="kind"
          aria-label="Kind"
          className="rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2"
          value={kind}
          onChange={(e) => {
            const p = new URLSearchParams(params);
            if (e.target.value) p.set("kind", e.target.value);
            else p.delete("kind");
            setParams(p);
          }}
        >
          <option value="">All kinds</option>
          {[
            "language",
            "framework",
            "library",
            "mcp_server",
            "agent_skill",
            "plugin",
            "developer_tool",
            "repository",
            "stack_recipe",
          ].map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      </div>
      {loading && <p>Loading…</p>}
      {error && (
        <p role="alert" className="text-[var(--color-danger)]">
          {error}
        </p>
      )}
      {!loading && !error && results.length === 0 && <p>No matches. Try a broader query.</p>}
      <ul className="space-y-2">
        {results.map((r) => (
          <li
            key={r.record.id}
            className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3"
          >
            <Link
              to={`/resources/${r.record.id}`}
              className="font-medium text-[var(--color-action)]"
            >
              {r.record.name}
            </Link>
            <span className="ml-2 text-sm text-[var(--color-text-muted)]">{r.record.kind}</span>
            <p className="text-sm">{r.record.summary}</p>
            {r.fit.matched.length > 0 && (
              <p className="text-xs text-[var(--color-text-muted)]">
                Why: {r.fit.matched.join("; ")}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Detail() {
  const { id = "" } = useParams();
  const [rec, setRec] = useState<CatalogRecord | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    repo
      .getResource(id)
      .then(setRec)
      .finally(() => setLoading(false));
  }, [id]);
  if (loading) return <p>Loading…</p>;
  if (!rec) return <p>Not found: {id}</p>;
  return (
    <article className="max-w-[760px] space-y-4">
      <h1 className="text-2xl font-semibold">{rec.name}</h1>
      <p className="text-[var(--color-text-muted)]">
        {rec.kind} · {rec.lifecycle.status} · checked {rec.lifecycle.checked_at}
      </p>
      <p>{rec.summary}</p>
      <p>
        <strong>License:</strong> {rec.license?.spdx ?? "unknown"} (
        {rec.license?.status ?? "unknown"}) · <strong>Price:</strong>{" "}
        {rec.pricing?.model ?? "unknown"}
      </p>
      <h2 className="font-semibold">Unknowns</h2>
      <ul className="list-disc pl-5 text-[var(--color-warning)]">
        {(rec.profile?.unknowns ?? []).map((u, i) => (
          <li key={i}>{u}</li>
        ))}
      </ul>
      <h2 className="font-semibold">Evidence</h2>
      <ul className="space-y-1 text-sm">
        {(rec.evidence ?? []).map((e) => (
          <li key={e.id}>
            <a
              href={e.source_url}
              className="text-[var(--color-action)]"
              target="_blank"
              rel="noreferrer"
            >
              {e.id}
            </a>
            : {e.claim}{" "}
            <em>
              ({e.verification}, {e.observed_at})
            </em>
          </li>
        ))}
      </ul>
    </article>
  );
}

function Compare() {
  const [params] = useSearchParams();
  const ids = (params.get("ids") ?? "").split(",").filter(Boolean);
  const [recs, setRecs] = useState<CatalogRecord[]>([]);
  useEffect(() => {
    if (ids.length) repo.compare(ids).then((c) => setRecs(c.records));
  }, [ids.join(",")]); // eslint-disable-line
  const dims = [
    "name",
    "kind",
    "primary_category",
    "license.spdx",
    "pricing.model",
    "lifecycle.status",
  ];
  const cell = (r: CatalogRecord, d: string) =>
    d
      .split(".")
      .reduce<unknown>(
        (o, k) => (o && typeof o === "object" ? (o as Record<string, unknown>)[k] : undefined),
        r,
      );
  return (
    <section>
      <h1 className="mb-3 text-xl font-semibold">Compare</h1>
      {ids.length < 2 ? (
        <p>Select 2–4 records. No winner is crowned.</p>
      ) : (
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="border border-[var(--color-border)] p-2 text-left">Dimension</th>
              {recs.map((r) => (
                <th key={r.id} className="border border-[var(--color-border)] p-2 text-left">
                  {r.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dims.map((d) => (
              <tr key={d}>
                <td className="border border-[var(--color-border)] p-2 font-medium">{d}</td>
                {recs.map((r) => (
                  <td key={r.id} className="border border-[var(--color-border)] p-2">
                    {String(cell(r, d) ?? "unknown")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

function Choices() {
  const nav = useNavigate();
  const [choices, setChoices] = useState<CatalogChoice[]>([]);
  const alerts: string[] = [];
  const refresh = async () => {
    const list = await repo.listChoices();
    setChoices(list);
  };
  useEffect(() => {
    refresh();
  }, []); // eslint-disable-line
  const flagged = useMemo(() => alerts, [alerts]);
  return (
    <section className="max-w-[760px] space-y-4">
      <h1 className="text-xl font-semibold">Project choices</h1>
      <p className="text-sm text-[var(--color-text-muted)]">
        Stored locally in your browser. Never uploaded.
      </p>
      <Button
        variant="ghost"
        onClick={async () => {
          await repo.saveChoice({
            id: `demo-${Date.now()}`,
            resource_id: "tool-vitest",
            project: "demo",
            rationale: "fast unit tests",
            constraints: [],
            alternatives: [],
            saved_at: new Date().toISOString(),
            cited_evidence_ids: [],
          });
          await refresh();
        }}
      >
        Save a demo choice (Vitest)
      </Button>
      <ul className="space-y-2">
        {choices.map((c) => (
          <li key={c.id} className="rounded-lg border border-[var(--color-border)] p-3">
            <strong>{c.project}</strong> ·{" "}
            <Link
              to={`/resources/${c.resource_id}`}
              onClick={() => nav(`/resources/${c.resource_id}`)}
            >
              {c.resource_id}
            </Link>
            <p className="text-sm">{c.rationale}</p>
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
      {choices.length === 0 && <p>No saved choices.</p>}
      {flagged.length > 0 && (
        <ul>
          {flagged.map((a, i) => (
            <li key={i}>{a}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
