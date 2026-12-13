import { describe, expect, it } from "vitest";
import type { ResearchRecordLike, ResearchTask } from "./research-context-batch";
import {
  buildMcpRequest,
  collectExistingDrafts,
  dedupeTasks,
  loadExistingDrafts,
  MAX_TIER_TEXT_CHARS,
  MAX_TIERS_PER_DRAFT,
  normalizeDraft,
  parseCliArgs,
  runBatch,
  selectTargets,
  TokenBucketLimiter,
  urlHostMatchesDomain,
  validateHttpUrl,
} from "./research-context-batch";

const rec = (overrides: Partial<ResearchRecordLike> & { id: string }): ResearchRecordLike => ({
  name: overrides.id,
  pricing: { model: "freemium", tiers: [] },
  links: { official_site: "https://example.com", documentation: "https://example.com/docs" },
  ...overrides,
});

const collections = (...ids: string[]) => [{ members: ids.map((id) => ({ id })) }];

const task = (overrides: Partial<ResearchTask> = {}): ResearchTask => ({
  record_id: "tech:a",
  name: "A",
  kind: "pricing",
  domain: "example.com",
  official_site: "https://example.com",
  target_url_hint: "https://example.com/pricing",
  collections: 0,
  gaps: ["pricing_missing_tiers"],
  ...overrides,
});

describe("selectTargets", () => {
  it("selects paid-model records without tiers and records missing a docs link", () => {
    const records = [
      rec({ id: "tech:pricing-gap" }),
      rec({
        id: "tech:docs-gap",
        pricing: { model: "free", tiers: [] },
        links: { official_site: "https://docs.example.com", documentation: null },
      }),
      rec({
        id: "tech:complete",
        pricing: { model: "paid", tiers: [{ name: "Pro" }] },
      }),
    ];
    const selected = selectTargets(records, []);
    expect(selected.map((t) => `${t.record_id}:${t.kind}`)).toEqual([
      "tech:docs-gap:docs",
      "tech:pricing-gap:pricing",
    ]);
  });

  it("ignores free/open-source/unknown models without tiers (repo: 420 pricing gaps, not thousands)", () => {
    const records = [
      rec({ id: "tech:oss", pricing: { model: "open_source_free", tiers: [] } }),
      rec({ id: "tech:unknown", pricing: { model: "unknown", tiers: [] } }),
      rec({ id: "tech:free", pricing: { model: "free", tiers: [] } }),
    ];
    expect(selectTargets(records, [])).toEqual([]);
  });

  it("requires a parseable official_site", () => {
    const records = [
      rec({ id: "tech:no-site", links: { official_site: null, documentation: null } }),
      rec({ id: "tech:bad-url", links: { official_site: "not a url", documentation: null } }),
    ];
    expect(selectTargets(records, [])).toEqual([]);
  });

  it("ranks by collections desc then id asc and respects limit", () => {
    const records = ["b", "a", "c"].map((slug) =>
      rec({
        id: `tech:${slug}`,
        links: {
          official_site: `https://${slug}.example.com`,
          documentation: `https://${slug}.example.com/docs`,
        },
      }),
    );
    const selected = selectTargets(records, collections("tech:c", "tech:a"), { limit: 2 });
    expect(selected.map((t) => t.record_id)).toEqual(["tech:a", "tech:c"]);
    expect(selected.map((t) => t.collections)).toEqual([1, 1]);
  });

  it("emits both tasks when both gaps exist and honors --kind", () => {
    const records = [
      rec({
        id: "tech:both",
        links: { official_site: "https://both.example.com", documentation: null },
      }),
    ];
    expect(selectTargets(records, []).map((t) => t.kind)).toEqual(["docs", "pricing"]);
    expect(selectTargets(records, [], { kind: "pricing" }).map((t) => t.kind)).toEqual(["pricing"]);
  });
});

describe("dedupe + resume", () => {
  it("dedupes by domain+task keeping the higher-ranked record", () => {
    const records = [
      rec({
        id: "tech:aaa",
        links: {
          official_site: "https://www.shared.example.com",
          documentation: "https://shared.example.com/docs",
        },
      }),
      rec({
        id: "tech:bbb",
        links: {
          official_site: "https://shared.example.com",
          documentation: "https://shared.example.com/docs",
        },
      }),
    ];
    const selected = selectTargets(records, collections("tech:bbb"));
    expect(selected.map((t) => t.record_id)).toEqual(["tech:bbb"]);
    expect(
      dedupeTasks([task(), task({ record_id: "tech:other" }), task({ kind: "docs" })]),
    ).toHaveLength(2);
  });

  it("skips already-drafted tasks but leaves the other kind available", () => {
    const leaderDraft = JSON.stringify({
      drafts: [
        {
          record_id: "tech:both",
          confidence: "medium",
          source_url: "https://both.example.com/pricing",
          context_request_id: "req-1",
          tiers_draft: [{ name: "Free", price_usd_month: 0, summary: "Free plan." }],
          review_note: "done",
        },
      ],
    });
    const existing = collectExistingDrafts([leaderDraft, "{not json"]);
    expect(existing.ids.has("tech:both")).toBe(true);
    const records = [
      rec({
        id: "tech:both",
        links: { official_site: "https://both.example.com", documentation: null },
      }),
    ];
    expect(selectTargets(records, [], { existing }).map((t) => t.kind)).toEqual(["docs"]);
    expect(selectTargets(records, [], { existingIds: existing.ids })).toEqual([]);
  });

  it("does not treat transport-error drafts as done (tasks are retried)", () => {
    const errorDrafts = JSON.stringify({
      drafts: [
        {
          record_id: "tech:both",
          task_kind: "pricing",
          confidence: "low",
          source_url: "https://both.example.com/pricing",
          tiers_draft: [],
          review_note: "Transport error: boom",
        },
        {
          record_id: "tech:both",
          task_kind: "docs",
          confidence: "low",
          source_url: "https://both.example.com",
          tiers_draft: [],
          docs_url_draft: null,
          review_note: "Transport error: boom",
        },
      ],
    });
    const existing = collectExistingDrafts([errorDrafts]);
    expect(existing.taskKeys.size).toBe(0);
    expect(existing.ids.has("tech:both")).toBe(false);
    const records = [
      rec({
        id: "tech:both",
        links: { official_site: "https://both.example.com", documentation: null },
      }),
    ];
    expect(selectTargets(records, [], { existing }).map((t) => t.kind)).toEqual([
      "docs",
      "pricing",
    ]);
  });

  it("treats only content-bearing drafts as done per kind", () => {
    const done = JSON.stringify({
      drafts: [
        {
          record_id: "tech:x",
          task_kind: "docs",
          docs_url_draft: "https://x.example.com/docs",
          tiers_draft: [],
        },
      ],
    });
    const existing = collectExistingDrafts([done]);
    expect(existing.taskKeys.has("tech:x:docs")).toBe(true);
    expect(existing.taskKeys.has("tech:x:pricing")).toBe(false);
    expect(existing.ids.has("tech:x")).toBe(true);
  });

  it("loadExistingDrafts returns an empty index for a missing staging dir (fresh clone)", () => {
    const existing = loadExistingDrafts("staging/context-research/__does-not-exist-test__");
    expect(existing.ids.size).toBe(0);
    expect(existing.taskKeys.size).toBe(0);
  });
});

describe("TokenBucketLimiter", () => {
  it("spaces 35 requests at rate 30 with a fake clock and no real waiting", async () => {
    let now = 0;
    const clock = { now: () => now };
    const sleeper = {
      sleep: async (ms: number) => {
        now += ms;
      },
    };
    const limiter = new TokenBucketLimiter(30, clock, sleeper);
    const acquireTimes: number[] = [];
    for (let i = 0; i < 35; i += 1) {
      await limiter.acquire();
      acquireTimes.push(now);
    }
    // Starts empty: first token lands at 2s, 30th at 60s, so no rolling
    // first minute ever exceeds 30 requests (previously ~59).
    expect(acquireTimes[0]).toBe(2000);
    expect(acquireTimes.slice(0, 30)).toEqual(Array.from({ length: 30 }, (_, i) => (i + 1) * 2000));
    expect(acquireTimes.slice(30)).toEqual([62000, 64000, 66000, 68000, 70000]);
    expect(acquireTimes[34]).toBe(70000);
    // Strict sliding-window budget: the 31st request waits for the window.
    expect(acquireTimes[30]).toBeGreaterThanOrEqual(60000);
  });

  it("does not deadlock at rate=1 (capacity-1 semantics)", async () => {
    let now = 0;
    const limiter = new TokenBucketLimiter(
      1,
      { now: () => now },
      {
        sleep: async (ms: number) => {
          now += ms;
        },
      },
    );
    const times: number[] = [];
    for (let i = 0; i < 3; i += 1) {
      await limiter.acquire();
      times.push(now);
    }
    expect(times).toEqual([60000, 120000, 180000]);
  });

  it("rejects non-positive and fractional rates", () => {
    expect(() => new TokenBucketLimiter(0)).toThrow(RangeError);
    expect(() => new TokenBucketLimiter(-1)).toThrow(RangeError);
    expect(() => new TokenBucketLimiter(0.5)).toThrow(/integer >= 1/);
    expect(() => new TokenBucketLimiter(1.5)).toThrow(/integer >= 1/);
    expect(() => new TokenBucketLimiter(Number.NaN)).toThrow(RangeError);
  });
});

describe("buildMcpRequest + normalizeDraft", () => {
  it("builds a web-answers fast request with the tiers schema", () => {
    const request = buildMcpRequest(task());
    expect(request.tool).toBe("web-answers");
    expect(request.arguments.mode).toBe("fast");
    expect(request.arguments.urls).toEqual(["https://example.com/pricing"]);
    const schema = request.arguments.schema as {
      properties: { tiers: { items: { required: string[] } } };
    };
    expect(schema.properties.tiers.items.required).toEqual(["name", "price_usd_month", "summary"]);
  });

  it("drops tiers with null summary and flags confidence low", () => {
    const draft = normalizeDraft(task(), {
      request_id: "req-9",
      source_url: "https://example.com/pricing",
      confidence: "high",
      tiers: [
        { name: "Free", price_usd_month: 0, summary: "Free plan." },
        { name: "Sonnet", price_usd_month: null, summary: null },
        { name: "  ", price_usd_month: 5, summary: "Blank name." },
      ],
    });
    expect(draft.tiers_draft).toEqual([
      { name: "Free", price_usd_month: 0, summary: "Free plan." },
    ]);
    expect(draft.confidence).toBe("low");
    expect(draft.context_request_id).toBe("req-9");
    expect(draft.review_note).toContain("Sonnet");
  });

  it("keeps provided confidence when every tier is complete", () => {
    const draft = normalizeDraft(task(), {
      confidence: "medium",
      tiers: [{ name: "Pro", price_usd_month: "20", summary: "Pro plan." }],
    });
    expect(draft.confidence).toBe("medium");
    expect(draft.tiers_draft[0]?.price_usd_month).toBe(20);
  });

  it("extracts a docs draft", () => {
    const draft = normalizeDraft(task({ kind: "docs", gaps: ["missing_docs_link"] }), {
      source_url: "https://example.com",
      documentation_url: "https://example.com/docs",
      summary: "Docs home.",
    });
    expect(draft.docs_url_draft).toBe("https://example.com/docs");
    expect(draft.tiers_draft).toEqual([]);
  });

  it("validateHttpUrl accepts only http(s) and rejects credentialed or invalid URLs", () => {
    expect(validateHttpUrl("https://example.com/pricing")).toBe("https://example.com/pricing");
    expect(validateHttpUrl("http://example.com/pricing")).toBe("http://example.com/pricing");
    expect(validateHttpUrl("https://user:pass@example.com/pricing")).toBeNull();
    expect(validateHttpUrl("https://user@example.com/pricing")).toBeNull();
    expect(validateHttpUrl("ftp://example.com/pricing")).toBeNull();
    expect(validateHttpUrl("javascript:alert(1)")).toBeNull();
    expect(validateHttpUrl("not a url")).toBeNull();
    expect(validateHttpUrl(42)).toBeNull();
    expect(validateHttpUrl(null)).toBeNull();
  });

  it("rejects credentialed/non-http transport URLs before persisting and flags low confidence", () => {
    const pricing = normalizeDraft(task(), {
      source_url: "https://user:pass@example.com/pricing",
      confidence: "high",
      tiers: [{ name: "Pro", price_usd_month: 20, summary: "Pro plan." }],
    });
    expect(pricing.source_url).toBe("https://example.com/pricing");
    expect(pricing.source_url).not.toContain("pass");
    expect(pricing.confidence).toBe("low");
    expect(pricing.review_note).toContain("Rejected invalid");

    const docs = normalizeDraft(
      task({ kind: "docs", gaps: ["missing_docs_link"], target_url_hint: "https://example.com" }),
      {
        source_url: "javascript:alert(1)",
        documentation_url: "https://user:pass@example.com/docs",
        summary: "Docs home.",
      },
    );
    expect(docs.source_url).toBe("https://example.com/");
    expect(docs.docs_url_draft).toBeNull();
    expect(docs.confidence).toBe("low");
    expect(docs.review_note).toContain("documentation URL");
  });

  it("caps tier count at 50 and flags low confidence when truncated", () => {
    const tiers = Array.from({ length: MAX_TIERS_PER_DRAFT + 10 }, (_, i) => ({
      name: `Tier ${i}`,
      price_usd_month: i,
      summary: `Tier ${i} summary.`,
    }));
    const draft = normalizeDraft(task(), {
      source_url: "https://example.com/pricing",
      confidence: "high",
      tiers,
    });
    expect(draft.tiers_draft).toHaveLength(MAX_TIERS_PER_DRAFT);
    expect(draft.confidence).toBe("low");
    expect(draft.review_note).toContain("Truncated");
  });

  it("caps tier name/summary lengths at 500 chars and flags low confidence", () => {
    const draft = normalizeDraft(task(), {
      source_url: "https://example.com/pricing",
      confidence: "high",
      tiers: [
        {
          name: "n".repeat(MAX_TIER_TEXT_CHARS + 100),
          price_usd_month: 10,
          summary: "s".repeat(MAX_TIER_TEXT_CHARS + 100),
        },
      ],
    });
    expect(draft.tiers_draft[0]?.name).toHaveLength(MAX_TIER_TEXT_CHARS);
    expect(draft.tiers_draft[0]?.summary).toHaveLength(MAX_TIER_TEXT_CHARS);
    expect(draft.confidence).toBe("low");
    expect(draft.review_note).toContain("Truncated");
  });

  it("nulls negative and non-finite prices (string prices are not clamped to 0)", () => {
    const draft = normalizeDraft(task(), {
      tiers: [
        { name: "NegStr", price_usd_month: "-5", summary: "Negative string price." },
        { name: "NegNum", price_usd_month: -1, summary: "Negative numeric price." },
        { name: "Inf", price_usd_month: Number.POSITIVE_INFINITY, summary: "Infinite price." },
        { name: "Free", price_usd_month: "0", summary: "Zero string price." },
      ],
    });
    expect(draft.tiers_draft.map((t) => t.price_usd_month)).toEqual([null, null, null, 0]);
  });

  it("urlHostMatchesDomain accepts the domain and subdomains only", () => {
    expect(urlHostMatchesDomain("https://example.com/pricing", "example.com")).toBe(true);
    expect(urlHostMatchesDomain("https://www.example.com/pricing", "example.com")).toBe(true);
    expect(urlHostMatchesDomain("https://pricing.example.com/", "example.com")).toBe(true);
    expect(urlHostMatchesDomain("https://example.com.evil.com/", "example.com")).toBe(false);
    expect(urlHostMatchesDomain("https://evil-example.com/", "example.com")).toBe(false);
    expect(urlHostMatchesDomain("https://evil.com/", "example.com")).toBe(false);
  });

  it("rejects off-domain transport URLs and caps confidence low", () => {
    const pricing = normalizeDraft(task(), {
      source_url: "https://evil.example.net/pricing",
      confidence: "high",
      tiers: [{ name: "Pro", price_usd_month: 20, summary: "Pro plan." }],
    });
    expect(pricing.source_url).toBe("https://example.com/pricing");
    expect(pricing.confidence).toBe("low");
    expect(pricing.review_note).toContain("off-domain");

    const docs = normalizeDraft(
      task({ kind: "docs", gaps: ["missing_docs_link"], target_url_hint: "https://example.com" }),
      {
        source_url: "https://example.com",
        documentation_url: "https://evil.example.net/docs",
        confidence: "high",
        summary: "Docs home.",
      },
    );
    expect(docs.docs_url_draft).toBeNull();
    expect(docs.confidence).toBe("low");
    expect(docs.review_note).toContain("off-domain");
  });

  it("flags a docs task with no documentation_url as incomplete (low confidence)", () => {
    const draft = normalizeDraft(
      task({ kind: "docs", gaps: ["missing_docs_link"], target_url_hint: "https://example.com" }),
      {
        source_url: "https://example.com",
        confidence: "high",
        summary: "No docs URL here.",
      },
    );
    expect(draft.docs_url_draft).toBeNull();
    expect(draft.confidence).toBe("low");
    expect(draft.review_note).toContain("No documentation URL");
  });
});

describe("runBatch", () => {
  it("runs sequentially through the limiter and captures transport errors as low drafts", async () => {
    let now = 0;
    const limiter = new TokenBucketLimiter(
      30,
      { now: () => now },
      {
        sleep: async (ms: number) => {
          now += ms;
        },
      },
    );
    const order: string[] = [];
    const transport = async (request: ReturnType<typeof buildMcpRequest>) => {
      order.push(request.arguments.urls[0] ?? request.tool);
      if (order.length === 2) throw new Error("boom");
      return { tiers: [{ name: "Free", price_usd_month: 0, summary: "Free." }] };
    };
    const tasks = [
      task({ record_id: "tech:a" }),
      task({
        record_id: "tech:b",
        domain: "b.example.com",
        target_url_hint: "https://b.example.com/pricing",
      }),
      task({
        record_id: "tech:c",
        domain: "c.example.com",
        target_url_hint: "https://c.example.com/pricing",
      }),
    ];
    const drafts = await runBatch(tasks, transport, limiter);
    expect(order).toEqual([
      "https://example.com/pricing",
      "https://b.example.com/pricing",
      "https://c.example.com/pricing",
    ]);
    expect(drafts.map((d) => d.confidence)).toEqual(["low", "low", "low"]);
    expect(drafts[1]?.review_note).toContain("boom");
    expect(drafts[0]?.tiers_draft).toHaveLength(1);
  });
});

describe("parseCliArgs", () => {
  it("defaults to dry-run at rate 30 with limit 5", () => {
    expect(parseCliArgs([], "2026-12-13")).toEqual({
      limit: 5,
      rate: 30,
      kind: "both",
      date: "2026-12-13",
      execute: false,
      outPath: null,
    });
  });

  it("parses spaced and = forms", () => {
    expect(
      parseCliArgs(["--limit=3", "--rate", "10", "--kind", "pricing"], "2026-12-13"),
    ).toMatchObject({
      limit: 3,
      rate: 10,
      kind: "pricing",
    });
  });

  it("enforces the 30/min budget and rejects bad values", () => {
    expect(() => parseCliArgs(["--rate", "31"], "2026-12-13")).toThrow(/exceeds/);
    expect(() => parseCliArgs(["--limit", "-1"], "2026-12-13")).toThrow(/--limit/);
    expect(() => parseCliArgs(["--bogus"], "2026-12-13")).toThrow(/unknown argument/);
    expect(() => parseCliArgs(["--rate", "0"], "2026-12-13")).toThrow(/integer >= 1/);
    expect(() => parseCliArgs(["--rate", "0.5"], "2026-12-13")).toThrow(/integer >= 1/);
    expect(() => parseCliArgs(["--rate=0.5"], "2026-12-13")).toThrow(/integer >= 1/);
  });

  it("splits --out on the first = only and rejects empty inline values", () => {
    expect(parseCliArgs(["--out=a=b"], "2026-12-13").outPath).toBe("a=b");
    expect(() => parseCliArgs(["--limit="], "2026-12-13")).toThrow(/--limit requires a value/);
    expect(() => parseCliArgs(["--out="], "2026-12-13")).toThrow(/--out requires a value/);
    expect(() => parseCliArgs(["--rate="], "2026-12-13")).toThrow(/--rate requires a value/);
  });

  it("rejects =value on boolean flags", () => {
    expect(() => parseCliArgs(["--execute=false"], "2026-12-13")).toThrow(
      /--execute does not accept a value/,
    );
    expect(() => parseCliArgs(["--dry-run=true"], "2026-12-13")).toThrow(
      /--dry-run does not accept a value/,
    );
    expect(parseCliArgs(["--execute"], "2026-12-13").execute).toBe(true);
  });

  it("rejects values starting with --", () => {
    expect(() => parseCliArgs(["--out", "--rate"], "2026-12-13")).toThrow(
      /--out value must not start with --/,
    );
    expect(() => parseCliArgs(["--rate", "--limit"], "2026-12-13")).toThrow(
      /--rate value must not start with --/,
    );
    expect(() => parseCliArgs(["--limit", "--dry-run"], "2026-12-13")).toThrow(
      /--limit value must not start with --/,
    );
  });
});
