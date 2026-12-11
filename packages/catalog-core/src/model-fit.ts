/**
 * Deterministic task-class fit for AI models, scored from catalog spec
 * facts only (context window, modality, tool calling, tags/summary).
 * Never invents prices or contexts; missing facts score zero.
 */
import type { CatalogRecord } from "./types.js";

export type ModelTaskClass =
  | "routine"
  | "deep-reasoning"
  | "long-context"
  | "multimodal"
  | "coding";

export type ModelFitCandidate = {
  id: string;
  name: string;
  score: number;
  fit_reasons: string[];
  context_window_tokens: number | null;
  tool_calling: boolean | null;
  weights_availability: string | null;
  license_spdx: string | null;
  pricing_model: string | null;
  modality_in: string[];
};

export type ModelFitResult = {
  task_class: ModelTaskClass;
  candidates: ModelFitCandidate[];
  note: string;
};

function numberSpec(record: CatalogRecord, key: string): number | null {
  const value = record.spec?.[key];
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function booleanSpec(record: CatalogRecord, key: string): boolean | null {
  const value = record.spec?.[key];
  return typeof value === "boolean" ? value : null;
}

function stringSpec(record: CatalogRecord, key: string): string | null {
  const value = record.spec?.[key];
  return typeof value === "string" && value.trim() ? value : null;
}

function modalityIn(record: CatalogRecord): string[] {
  const value = record.spec?.["modality_in"];
  if (!Array.isArray(value)) return [];
  return value.filter((v): v is string => typeof v === "string");
}

function tokensOf(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t !== "");
}

function hasImageModality(record: CatalogRecord): boolean {
  return modalityIn(record).some((m) => m.trim().toLowerCase() === "image");
}

function scoreForTask(
  record: CatalogRecord,
  taskClass: ModelTaskClass,
  contextWindow: number | null,
  toolCalling: boolean | null,
): { score: number; reasons: string[] } {
  const reasons: string[] = [];
  let score = 0;

  if (taskClass === "long-context") {
    if (contextWindow !== null && contextWindow >= 128000) {
      score += 30;
      reasons.push(`context_window_tokens ${contextWindow} >= 128000`);
    } else if (contextWindow !== null && contextWindow >= 32000) {
      score += 10;
      reasons.push(`context_window_tokens ${contextWindow} >= 32000`);
    }
  } else if (taskClass === "deep-reasoning") {
    const haystack = `${record.name} ${record.summary} ${(record.tags ?? []).join(" ")}`;
    if (tokensOf(haystack).some((t) => t.startsWith("reason"))) {
      score += 20;
      reasons.push("name, summary, or tags mention reasoning");
    }
  } else if (taskClass === "multimodal") {
    if (hasImageModality(record)) {
      score += 30;
      reasons.push("modality_in includes image");
    }
  } else if (taskClass === "coding") {
    const haystack = `${record.summary} ${(record.tags ?? []).join(" ")}`;
    const tokens = tokensOf(haystack);
    if (tokens.includes("code") || tokens.includes("coding")) {
      score += 15;
      reasons.push("summary or tags mention code/coding");
    }
  } else {
    // routine
    if (contextWindow !== null && contextWindow >= 32000) {
      score += 10;
      reasons.push(`context_window_tokens ${contextWindow} >= 32000`);
    }
    if (toolCalling === true) {
      score += 10;
      reasons.push("tool_calling is true");
    }
  }

  return { score, reasons };
}

/**
 * Rank ai_model records for a task class. "multimodal" requires image
 * modality; needsToolCalling requires tool_calling true; openWeightsOnly
 * requires spec.weights_availability === "open_weights".
 */
export function fitModelsForTask(
  records: CatalogRecord[],
  opts: {
    taskClass: ModelTaskClass;
    openWeightsOnly?: boolean;
    needsToolCalling?: boolean;
  },
): ModelFitResult {
  const candidates: ModelFitCandidate[] = [];

  for (const record of records) {
    if (record.kind !== "ai_model") continue;
    const weightsAvailability = stringSpec(record, "weights_availability");
    const toolCalling = booleanSpec(record, "tool_calling");
    const contextWindow = numberSpec(record, "context_window_tokens");

    if (opts.taskClass === "multimodal" && !hasImageModality(record)) continue;
    if (opts.needsToolCalling && toolCalling !== true) continue;
    if (opts.openWeightsOnly && weightsAvailability !== "open_weights") continue;

    const { score, reasons } = scoreForTask(record, opts.taskClass, contextWindow, toolCalling);

    candidates.push({
      id: record.id,
      name: record.name,
      score,
      fit_reasons: reasons,
      context_window_tokens: contextWindow,
      tool_calling: toolCalling,
      weights_availability: weightsAvailability,
      license_spdx: record.license?.spdx ?? null,
      pricing_model: record.pricing?.model ?? null,
      modality_in: modalityIn(record),
    });
  }

  candidates.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (a.name !== b.name) return a.name < b.name ? -1 : 1;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });

  return {
    task_class: opts.taskClass,
    candidates: candidates.slice(0, 5),
    note: "Deterministic fit from catalog facts, not a universal best model. Start adequate class; escalate on verification failure.",
  };
}
