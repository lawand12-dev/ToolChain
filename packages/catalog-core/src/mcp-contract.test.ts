import { describe, expect, it } from "vitest";
import { MCP_PROMPT_NAMES, MCP_TOOL_NAMES, MCP_URI_TEMPLATES } from "./mcp-contract.js";

describe("MCP contract", () => {
  it("exposes the documented tool, prompt, and resource counts", () => {
    expect(MCP_TOOL_NAMES).toHaveLength(24);
    expect(MCP_PROMPT_NAMES).toHaveLength(3);
    expect(MCP_URI_TEMPLATES).toHaveLength(7);
  });

  it("keeps tool names unique and snake_case", () => {
    expect(new Set(MCP_TOOL_NAMES).size).toBe(MCP_TOOL_NAMES.length);
    for (const name of MCP_TOOL_NAMES) expect(name).toMatch(/^[a-z][a-z0-9_]*$/);
  });

  it("keeps every URI template on the toolchain:// scheme", () => {
    for (const uri of MCP_URI_TEMPLATES) expect(uri.startsWith("toolchain://")).toBe(true);
  });
});
