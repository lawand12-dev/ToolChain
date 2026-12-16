/**
 * Framework-agnostic tool adapters for OpenAI SDK, Anthropic Claude SDK,
 * Vercel AI SDK, and LangGraph / custom agent loops — zero framework deps.
 */
import type {
  DependencyProposalInput,
  PreflightParams,
  SearchParams,
  ToolchainClient,
} from "./client.js";

export type ToolSpec = {
  name:
    | "toolchain_preflight"
    | "toolchain_search"
    | "toolchain_pin"
    | "toolchain_check"
    | "toolchain_compare"
    | "toolchain_audit";
  description: string;
  parameters: Record<string, unknown>;
};

export const TOOLCHAIN_TOOL_SPECS: readonly ToolSpec[] = [
  {
    name: "toolchain_preflight",
    description:
      "One-call task preflight: audit manifest, pin verified stack versions, surface hallucination traps and runtime conflicts, and return Context7 docs IDs.",
    parameters: {
      type: "object",
      required: ["task"],
      properties: {
        task: { type: "string", description: "Project or coding task description" },
        ecosystem: {
          type: "string",
          description: "Target ecosystem (rust, python, javascript-typescript, go)",
        },
        runtime_target: {
          type: "string",
          description: "Target runtime (node, cloudflare-workers, vercel-edge)",
        },
        manifest_filename: { type: "string" },
        manifest_content: { type: "string" },
      },
    },
  },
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
    description:
      "Get the firewall-gated catalog version pin and manifest snippet for one package/tool.",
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
    name: "toolchain_check",
    description:
      "Run deterministic dependency firewall verdicts (pass/block/unknown) on proposed packages.",
    parameters: {
      type: "object",
      required: ["proposals"],
      properties: {
        proposals: {
          type: "array",
          items: {
            type: "object",
            required: ["name"],
            properties: {
              name: { type: "string" },
              version: { type: "string" },
            },
          },
        },
        license_policy: { type: "string", enum: ["permissive-only", "no-copyleft", "any"] },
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
    name: "toolchain_audit",
    description:
      "Audit a manifest (package.json, pyproject.toml, Cargo.toml, go.mod) for EOL, CVEs, and licenses.",
    parameters: {
      type: "object",
      properties: {
        filename: { type: "string" },
        content: { type: "string" },
        only: { type: "string", enum: ["all", "problems"] },
      },
    },
  },
] as const;

/** Execute any ToolChain adapter tool call by name (for OpenAI, Anthropic, LangGraph, or custom loops). */
export async function executeToolCall(
  client: ToolchainClient,
  name: string,
  args: Record<string, unknown>,
): Promise<unknown> {
  switch (name) {
    case "toolchain_preflight":
      return client.preflight(args as unknown as PreflightParams);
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
    case "toolchain_check":
      return client.check((args["proposals"] as DependencyProposalInput[]) ?? [], {
        license_policy: args["license_policy"] as
          | "permissive-only"
          | "no-copyleft"
          | "any"
          | undefined,
      });
    case "toolchain_compare":
      return client.compare((args["ids"] as string[]) ?? []);
    case "toolchain_audit":
      return client.audit({
        filename: typeof args["filename"] === "string" ? args["filename"] : undefined,
        content: typeof args["content"] === "string" ? args["content"] : undefined,
        only: args["only"] === "problems" ? "problems" : "all",
      });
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
