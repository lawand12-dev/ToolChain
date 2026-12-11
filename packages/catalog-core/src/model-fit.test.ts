import { describe, expect, it } from "vitest";
import { makeTestRecord } from "./make-test-record";
import { fitModelsForTask } from "./model-fit";
import type { CatalogRecord } from "./types";

function modelRecord(overrides: Partial<CatalogRecord> = {}): CatalogRecord {
  return makeTestRecord({
    id: "model:base",
    name: "Base Model",
    kind: "ai_model",
    summary: "A sufficiently long summary for testing purposes here.",
    license: { spdx: "Apache-2.0", status: "verified", evidence_ids: [] },
    pricing: { summary: null, model: "open_source", status: "verified" },
    ...overrides,
  });
}

describe("fitModelsForTask", () => {
  it("ranks long-context candidates by context window", () => {
    const huge = modelRecord({
      id: "model:huge",
      name: "Huge Ctx",
      spec: { context_window_tokens: 256000 },
    });
    const mid = modelRecord({
      id: "model:mid",
      name: "Mid Ctx",
      spec: { context_window_tokens: 64000 },
    });
    const small = modelRecord({
      id: "model:small",
      name: "Small Ctx",
      spec: { context_window_tokens: 8000 },
    });
    const result = fitModelsForTask([small, mid, huge], { taskClass: "long-context" });
    expect(result.task_class).toBe("long-context");
    expect(result.candidates.map((c) => c.id)).toEqual(["model:huge", "model:mid", "model:small"]);
    expect(result.candidates.map((c) => c.score)).toEqual([30, 10, 0]);
    expect(result.candidates[0]?.fit_reasons).toContain("context_window_tokens 256000 >= 128000");
    expect(result.candidates[0]?.context_window_tokens).toBe(256000);
    expect(result.note).toBe(
      "Deterministic fit from catalog facts, not a universal best model. Start adequate class; escalate on verification failure.",
    );
  });

  it("excludes models without image modality for multimodal tasks", () => {
    const vision = modelRecord({
      id: "model:vision",
      name: "Vision Model",
      spec: { modality_in: ["text", "image"] },
    });
    const textOnly = modelRecord({
      id: "model:text",
      name: "Text Model",
      spec: { modality_in: ["text"] },
    });
    const result = fitModelsForTask([textOnly, vision], { taskClass: "multimodal" });
    expect(result.candidates.map((c) => c.id)).toEqual(["model:vision"]);
    expect(result.candidates[0]?.score).toBe(30);
    expect(result.candidates[0]?.modality_in).toEqual(["text", "image"]);
  });

  it("excludes models without tool calling when required", () => {
    const tooly = modelRecord({
      id: "model:tooly",
      name: "Tooly Model",
      spec: { tool_calling: true, context_window_tokens: 64000 },
    });
    const plain = modelRecord({
      id: "model:plain",
      name: "Plain Model",
      spec: { tool_calling: false, context_window_tokens: 64000 },
    });
    const result = fitModelsForTask([plain, tooly], {
      taskClass: "routine",
      needsToolCalling: true,
    });
    expect(result.candidates.map((c) => c.id)).toEqual(["model:tooly"]);
    expect(result.candidates[0]?.score).toBe(20);
    expect(result.candidates[0]?.fit_reasons).toContain("tool_calling is true");
  });

  it("filters to open weights when requested", () => {
    const open = modelRecord({
      id: "model:open",
      name: "Open Model",
      spec: { weights_availability: "open_weights", context_window_tokens: 256000 },
    });
    const closed = modelRecord({
      id: "model:closed",
      name: "Closed Model",
      spec: { weights_availability: "closed", context_window_tokens: 256000 },
    });
    const result = fitModelsForTask([closed, open], {
      taskClass: "long-context",
      openWeightsOnly: true,
    });
    expect(result.candidates.map((c) => c.id)).toEqual(["model:open"]);
    expect(result.candidates[0]?.weights_availability).toBe("open_weights");
    expect(result.candidates[0]?.license_spdx).toBe("Apache-2.0");
    expect(result.candidates[0]?.pricing_model).toBe("open_source");
  });

  it("scores deep-reasoning and coding from summary and tags", () => {
    const thinker = modelRecord({
      id: "model:thinker",
      name: "Thinker",
      summary: "A strong reasoning model for hard problems.",
      tags: ["chat"],
    });
    const coder = modelRecord({
      id: "model:coder",
      name: "Coder",
      summary: "Optimized for coding assistance.",
      tags: ["chat"],
    });
    const chatty = modelRecord({
      id: "model:chatty",
      name: "Chatty",
      summary: "A fast conversational model for everyday chat.",
      tags: ["chat"],
    });

    const deep = fitModelsForTask([chatty, thinker], { taskClass: "deep-reasoning" });
    expect(deep.candidates[0]?.id).toBe("model:thinker");
    expect(deep.candidates[0]?.score).toBe(20);

    const code = fitModelsForTask([chatty, coder], { taskClass: "coding" });
    expect(code.candidates[0]?.id).toBe("model:coder");
    expect(code.candidates[0]?.score).toBe(15);
  });

  it("ignores non-model records and caps at five candidates", () => {
    const tool = modelRecord({ id: "lib:not-a-model", name: "Not A Model", kind: "library" });
    const models = Array.from({ length: 7 }, (_, i) =>
      modelRecord({
        id: `model:cap-${i}`,
        name: `Cap Model ${i}`,
        spec: { context_window_tokens: 256000 },
      }),
    );
    const result = fitModelsForTask([tool, ...models], { taskClass: "long-context" });
    expect(result.candidates).toHaveLength(5);
    expect(result.candidates.every((c) => c.id.startsWith("model:cap-"))).toBe(true);
  });

  it("breaks score ties by name ascending", () => {
    const beta = modelRecord({ id: "model:beta", name: "Beta" });
    const alpha = modelRecord({ id: "model:alpha", name: "Alpha" });
    const result = fitModelsForTask([beta, alpha], { taskClass: "routine" });
    expect(result.candidates.map((c) => c.name)).toEqual(["Alpha", "Beta"]);
    expect(result.candidates[0]?.context_window_tokens).toBeNull();
    expect(result.candidates[0]?.tool_calling).toBeNull();
    expect(result.candidates[0]?.weights_availability).toBeNull();
    expect(result.candidates[0]?.modality_in).toEqual([]);
  });
});
