/**
 * Framework-agnostic tool adapters for OpenAI SDK, Anthropic Claude SDK,
 * Vercel AI SDK, and LangGraph / custom agent loops — zero framework deps.
 */
import type { SearchParams, SelectStackParams, ToolchainClient } from "./client.js";

export type ToolSpec = {
  name:
    | "toolchain_search"
    | "toolchain_pin"
    | "toolchain_compare"
    | "toolchain_compat"
    | "toolchain_never_use"
    | "toolchain_select_stack";
  description: string;
  parameters: Record<string, unknown>;
};

export const TOOLCHAIN_TOOL_SPECS: readonly ToolSpec[] = [
  {
    name: "toolchain_search",
    description:
      "Search verified engineering tools with hard filters (ecosystem, license, category).",
    parameters: {
      type: "object",
      properties: {
        q: { type: "string" },
        ecosystem: { type: "string" },
        category: { type: "string" },
        license_spdx: { type: "string" },
        limit: { type: "integer", default: 5 },
      },
    },
  },
  {
    name: "toolchain_pin",
    description: "Get the verified catalog stable version pin and manifest snippet for one tool.",
    parameters: {
      type: "object",
      required: ["id_or_name"],
      properties: {
        id_or_name: { type: "string" },
        license_policy: { type: "string", enum: ["permissive-only", "no-copyleft", "any"] },
        desired_version: { type: "string" },
      },
    },
  },
  {
    name: "toolchain_compare",
    description:
      "Compare 2-5 technologies side-by-side (facts and trade-offs, never declares a winner).",
    parameters: {
      type: "object",
      required: ["ids"],
      properties: {
        ids: { type: "array", items: { type: "string" }, minItems: 2, maxItems: 5 },
      },
    },
  },
  {
    name: "toolchain_compat",
    description: "Inspect versioned compatibility edges and conflicts for a technology.",
    parameters: {
      type: "object",
      required: ["id"],
      properties: {
        id: { type: "string" },
        target_id: { type: "string" },
      },
    },
  },
  {
    name: "toolchain_never_use",
    description: "Surface deprecated, EOL, or AI coding trap libraries to avoid.",
    parameters: {
      type: "object",
      properties: {
        category: { type: "string" },
        q: { type: "string" },
        limit: { type: "integer", default: 20 },
      },
    },
  },
  {
    name: "toolchain_select_stack",
    description: "Select an engineering stack under stated project constraints.",
    parameters: {
      type: "object",
      required: ["description"],
      properties: {
        description: { type: "string" },
        languages: { type: "array", items: { type: "string" } },
        ecosystem: { type: "string" },
        runtime_target: { type: "string" },
      },
    },
  },
] as const;

/** Execute any ToolChain adapter tool call by name. */
export async function executeToolCall(
  client: ToolchainClient,
  name: string,
  args: Record<string, unknown>,
): Promise<unknown> {
  switch (name) {
    case "toolchain_search":
      return client.search(args as unknown as SearchParams);
    case "toolchain_pin":
      return client.pin(String(args["id_or_name"] ?? ""), {
        license_policy: args["license_policy"] as
          | "permissive-only"
          | "no-copyleft"
          | "any"
          | undefined,
        desired_version:
          typeof args["desired_version"] === "string" ? args["desired_version"] : undefined,
      });
    case "toolchain_compare":
      return client.compare((args["ids"] as string[]) ?? []);
    case "toolchain_compat":
      return client.compat(String(args["id"] ?? ""), {
        target_id: typeof args["target_id"] === "string" ? args["target_id"] : undefined,
      });
    case "toolchain_never_use":
      return client.neverUse({
        category: typeof args["category"] === "string" ? args["category"] : undefined,
        q: typeof args["q"] === "string" ? args["q"] : undefined,
        limit: typeof args["limit"] === "number" ? args["limit"] : undefined,
      });
    case "toolchain_select_stack":
      return client.selectStack(args as unknown as SelectStackParams);
    default:
      throw new Error(`Unknown ToolChain tool: ${name}`);
  }
}

/** OpenAI Chat Completions / Responses API / Agents SDK tool definitions. */
export function toOpenAITools() {
  return TOOLCHAIN_TOOL_SPECS.map((spec) => ({
    type: "function" as const,
    function: {
      name: spec.name,
      description: spec.description,
      parameters: spec.parameters,
    },
  }));
}

/** Anthropic Messages API / Claude Agent SDK tool definitions. */
export function toAnthropicTools() {
  return TOOLCHAIN_TOOL_SPECS.map((spec) => ({
    name: spec.name,
    description: spec.description,
    input_schema: spec.parameters,
  }));
}

/** Vercel AI SDK / custom tool-map definitions with bound `execute` handlers. */
export function toVercelAITools(client: ToolchainClient) {
  const entries = TOOLCHAIN_TOOL_SPECS.map((spec) => [
    spec.name,
    {
      description: spec.description,
      parameters: spec.parameters,
      execute: (args: Record<string, unknown>) => executeToolCall(client, spec.name, args),
    },
  ]);
  return Object.fromEntries(entries) as Record<
    ToolSpec["name"],
    {
      description: string;
      parameters: Record<string, unknown>;
      execute: (args: Record<string, unknown>) => Promise<unknown>;
    }
  >;
}
