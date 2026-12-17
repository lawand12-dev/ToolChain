import { describe, expect, it } from "vitest";
import {
  computeBinaryVector256,
  decodeBinaryVector,
  encodeBinaryVector,
  fuseReciprocalRank,
  hammingSimilarity256,
} from "./semantic.js";

describe("offline 256-bit binary semantic search & RRF", () => {
  it("round-trips 32-byte SQLite BLOB encoding losslessly", () => {
    const vec = computeBinaryVector256("serverless sqlite edge branching turso libsql");
    const bytes = encodeBinaryVector(vec);
    expect(bytes.byteLength).toBe(32);
    const decoded = decodeBinaryVector(bytes);
    expect([...decoded]).toEqual([...vec]);
    expect(hammingSimilarity256(vec, decoded)).toBe(1);
  });

  it("scores conceptually related queries higher than unrelated domains", () => {
    const q = computeBinaryVector256("local llm inference server with gguf quantization");
    const hit = computeBinaryVector256("vllm ollama fast llm serving engine");
    const miss = computeBinaryVector256("stripe billing checkout invoices payments");
    expect(hammingSimilarity256(q, hit)).toBeGreaterThan(hammingSimilarity256(q, miss));
  });

  it("fuses lexical and semantic ranks cleanly via RRF", () => {
    const fused = fuseReciprocalRank(["a", "b", "c"], ["b", "d", "a"]);
    expect(fused[0]?.id).toBe("b");
    expect(fused.map((x) => x.id)).toContain("d");
  });
});
