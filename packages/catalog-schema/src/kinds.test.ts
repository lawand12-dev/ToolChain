import { describe, expect, it } from "vitest";
import {
  CANONICAL_KINDS,
  CANONICAL_KINDS_V2,
  canonicalKind,
  canonicalKindV2,
  KIND_DIRECTORIES,
} from "./kinds";

describe("canonical kinds", () => {
  it("has no duplicate kinds", () => {
    expect(new Set(CANONICAL_KINDS).size).toBe(CANONICAL_KINDS.length);
  });

  it("returns canonical kind for already-canonical input", () => {
    expect(canonicalKind("developer_tool")).toBe("developer_tool");
    expect(canonicalKind("mcp_server")).toBe("mcp_server");
  });

  it("returns null for Object.prototype member names", () => {
    expect(canonicalKind("constructor")).toBeNull();
    expect(canonicalKind("toString")).toBeNull();
    expect(canonicalKind("__proto__")).toBeNull();
    expect(canonicalKindV2("constructor")).toBeNull();
  });

  it("maps legacy aliases and directory names", () => {
    expect(canonicalKind("tools")).toBe("developer_tool");
    expect(canonicalKind("tool")).toBe("developer_tool");
    expect(canonicalKind("mcp-servers")).toBe("mcp_server");
    expect(canonicalKind("skills")).toBe("agent_skill");
    expect(canonicalKind("languages")).toBe("language");
    expect(canonicalKind("stack-recipes")).toBe("stack_recipe");
  });

  it("maps every canonical kind to a directory", () => {
    for (const k of CANONICAL_KINDS) {
      expect(KIND_DIRECTORIES[k]).toBeTruthy();
    }
  });

  it("returns null for unknown", () => {
    expect(canonicalKind("nope")).toBeNull();
    expect(canonicalKind("")).toBeNull();
    expect(canonicalKind(undefined)).toBeNull();
  });

  it("maps legacy and v2 kinds via canonicalKindV2", () => {
    expect(CANONICAL_KINDS_V2.length).toBe(12);
    expect(canonicalKindV2("database_engine")).toBe("database_engine");
    expect(canonicalKindV2("plugin")).toBe("plugin_extension");
    expect(canonicalKindV2("repository")).toBe("engineering_resource");
    expect(canonicalKindV2("stack_recipe")).toBe("engineering_resource");
    expect(canonicalKindV2("unknown")).toBeNull();
  });
});
