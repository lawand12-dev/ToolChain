import { describe, expect, it } from "vitest";
import {
  compareSemver,
  isValidSemverRange,
  parseSemverVersion,
  satisfiesVersionRange,
} from "./semver";

describe("semver range evaluator", () => {
  it("parses concrete versions and rejects CalVer / wildcards as non-concrete", () => {
    expect(parseSemverVersion("v19.2.6")).toEqual([19, 2, 6]);
    expect(parseSemverVersion("18")).toEqual([18, 0, 0]);
    expect(parseSemverVersion("1.4-beta.1")).toEqual([1, 4, 0]);
    expect(parseSemverVersion("2026.10.2")).toBeNull();
    expect(parseSemverVersion("18.x")).toBeNull();
    expect(parseSemverVersion("evergreen")).toBeNull();
    expect(compareSemver([1, 2, 0], [1, 3, 0])).toBe(-1);
  });

  it("evaluates comparators, caret, tilde, wildcards, hyphen, and OR ranges", () => {
    expect(satisfiesVersionRange("19.2.6", ">=18.0.0 <20.0.0")).toBe("satisfied");
    expect(satisfiesVersionRange("20.0.0", ">=18.0.0 <20.0.0")).toBe("violated");
    expect(satisfiesVersionRange("18.2.0", "<=18")).toBe("satisfied");
    expect(satisfiesVersionRange("19.0.0", "<=18")).toBe("violated");
    expect(satisfiesVersionRange("18.2.9", "<=18.2")).toBe("satisfied");
    expect(satisfiesVersionRange("18.3.0", "<=18.2")).toBe("violated");
    expect(satisfiesVersionRange("18.2.1", "<=18.2.1")).toBe("satisfied");
    expect(satisfiesVersionRange("19.0.0", ">18")).toBe("satisfied");
    expect(satisfiesVersionRange("18.9.0", ">18")).toBe("violated");
    expect(satisfiesVersionRange("18.3.0", ">18.2")).toBe("satisfied");
    expect(satisfiesVersionRange("18.2.9", ">18.2")).toBe("violated");
    expect(satisfiesVersionRange("18.2.2", ">18.2.1")).toBe("satisfied");
    expect(satisfiesVersionRange("18.2.1", "=18")).toBe("satisfied");
    expect(satisfiesVersionRange("18.2.1", "=18.2")).toBe("satisfied");
    expect(satisfiesVersionRange("18.2.1", "=18.2.1")).toBe("satisfied");
    expect(satisfiesVersionRange("18.2.1", "*")).toBe("satisfied");
    expect(satisfiesVersionRange("18.2.5", "18.2.x")).toBe("satisfied");
    expect(satisfiesVersionRange("18.3.0", "18.2.x")).toBe("violated");
    expect(satisfiesVersionRange("5.6.0", "^5.0.0")).toBe("satisfied");
    expect(satisfiesVersionRange("4.9.0", "^5.0.0")).toBe("violated");
    expect(satisfiesVersionRange("6.0.0", "^5.0.0")).toBe("violated");
    expect(satisfiesVersionRange("0.4.5", "^0.4.0")).toBe("satisfied");
    expect(satisfiesVersionRange("0.5.0", "^0.4.0")).toBe("violated");
    expect(satisfiesVersionRange("0.0.3", "^0.0.3")).toBe("satisfied");
    expect(satisfiesVersionRange("0.0.4", "^0.0.3")).toBe("violated");
    expect(satisfiesVersionRange("1.4.9", "~1.4.0")).toBe("satisfied");
    expect(satisfiesVersionRange("1.3.9", "~1.4.0")).toBe("violated");
    expect(satisfiesVersionRange("1.5.0", "~1.4.0")).toBe("violated");
    expect(satisfiesVersionRange("2.5.0", "~2")).toBe("satisfied");
    expect(satisfiesVersionRange("18.3.1", "18.x")).toBe("satisfied");
    expect(satisfiesVersionRange("19.0.0", "18.x")).toBe("violated");
    expect(satisfiesVersionRange("15.2.0", "14 - 15")).toBe("satisfied");
    expect(satisfiesVersionRange("16.0.0", "14 - 15")).toBe("violated");
    expect(satisfiesVersionRange("15.0.0", "foo - 15")).toBe("unknown");
    expect(satisfiesVersionRange("22.1.0", ">=18 <20 || >=22")).toBe("satisfied");
    expect(satisfiesVersionRange("21.0.0", ">=18 <20 || >=22")).toBe("violated");
    expect(satisfiesVersionRange("6.28.0", ">=6.0.0, <7.0.0")).toBe("satisfied");
    expect(compareSemver([2, 0, 0], [1, 9, 9])).toBe(1);
    expect(compareSemver([1, 2, 3], [1, 2, 3])).toBe(0);
  });

  it("returns unknown safely for non-SemVer inputs or prose constraints", () => {
    expect(satisfiesVersionRange("2026.10.2", ">=2025.0.0")).toBe("unknown");
    expect(satisfiesVersionRange("rolling", ">=1.0.0")).toBe("unknown");
    expect(satisfiesVersionRange("1.0.0", "latest LTS release")).toBe("unknown");
    expect(satisfiesVersionRange("1.0.0", "")).toBe("unknown");
  });

  it("handles long space runs after operators (ReDoS near-match) linearly", () => {
    const spaces = " ".repeat(10_000);
    // Operator with only spaces: no version follows, so unknown.
    expect(satisfiesVersionRange("1.0.0", `>=${spaces}`)).toBe("unknown");
    // Operator + long spaces + non-version: unknown, not a hang.
    expect(satisfiesVersionRange("1.0.0", `>=${spaces}!`)).toBe("unknown");
    expect(satisfiesVersionRange("1.0.0", `${spaces}>=${spaces}1.0.0`)).toBe("satisfied");
    // Long run between two valid comparators still parses both.
    expect(satisfiesVersionRange("1.5.0", `>=1.0.0${spaces}<2.0.0`)).toBe("satisfied");
    expect(isValidSemverRange(`>=${spaces}`)).toBe(false);
    expect(isValidSemverRange(`>=${spaces}1.0.0`)).toBe(true);
  });

  it("validates range syntax", () => {
    expect(isValidSemverRange(">=18.0.0 <22.0.0")).toBe(true);
    expect(isValidSemverRange("^1.2.3 || ~2.0.0")).toBe(true);
    expect(isValidSemverRange("14 - 16")).toBe(true);
    expect(isValidSemverRange("evergreen only")).toBe(false);
    expect(isValidSemverRange(null)).toBe(false);
  });
});
