import { describe, expect, it } from "vitest";
import {
  type DependencyIdentity,
  diffDependencyIdentity,
  diffStackLockPin,
  hasTakeoverSignals,
} from "./takeover.js";

function identity(overrides: Partial<DependencyIdentity> = {}): DependencyIdentity {
  return {
    name: "left-pad",
    purl: "pkg:npm/left-pad@1.3.0",
    maintainers: ["alice", "bob"],
    publisher: "npm-user-alice",
    repository: "https://github.com/stevemao/left-pad",
    license: "MIT",
    integrity: "sha512-abc123",
    registry: "npm",
    ...overrides,
  };
}

type ChangeCase = {
  field: keyof DependencyIdentity;
  after: Partial<DependencyIdentity>;
  code: string;
  severity: "high" | "medium" | "low" | "unknown";
};

describe("diffDependencyIdentity", () => {
  it("returns no findings for identical identities", () => {
    const diff = diffDependencyIdentity(identity(), identity());
    expect(diff.findings).toEqual([]);
    expect(diff.changed).toBe(false);
    expect(diff.unknown_fields).toEqual([]);
    expect(hasTakeoverSignals(diff)).toBe(false);
    expect(diff.note).toContain("No dependency identity change detected");
    expect(diff.note).toContain("not a security audit");
  });

  it("ignores harmless representation differences", () => {
    const before = identity({
      maintainers: ["bob", "alice"],
      repository: "git+https://github.com/stevemao/left-pad.git",
      license: "mit",
      registry: "NPM/",
      name: "Left-Pad",
      purl: "pkg:npm/left-pad@1.3.0/",
    });
    const after = identity({
      maintainers: ["alice", "bob", "alice"],
      repository: "https://github.com/Stevemao/left-pad",
      license: "MIT",
      registry: "npm",
      name: "left-pad",
      purl: "pkg:npm/left-pad@1.3.0",
    });
    const diff = diffDependencyIdentity(before, after);
    expect(diff.findings).toEqual([]);
    expect(diff.changed).toBe(false);
    expect(hasTakeoverSignals(diff)).toBe(false);
  });

  it("emits the expected code and severity for each changed field", () => {
    const cases: ChangeCase[] = [
      { field: "name", after: { name: "left-pad-ng" }, code: "name-changed", severity: "high" },
      {
        field: "purl",
        after: { purl: "pkg:npm/left-pad-ng@1.3.0" },
        code: "purl-changed",
        severity: "high",
      },
      {
        field: "maintainers",
        after: { maintainers: ["alice", "mallory"] },
        code: "maintainer-changed",
        severity: "high",
      },
      {
        field: "publisher",
        after: { publisher: "npm-user-mallory" },
        code: "publisher-changed",
        severity: "high",
      },
      {
        field: "repository",
        after: { repository: "https://github.com/mallory/left-pad" },
        code: "repository-changed",
        severity: "medium",
      },
      {
        field: "license",
        after: { license: "Apache-2.0" },
        code: "license-changed",
        severity: "medium",
      },
      {
        field: "integrity",
        after: { integrity: "sha512-other" },
        code: "integrity-changed",
        severity: "high",
      },
      {
        field: "registry",
        after: { registry: "pypi" },
        code: "registry-changed",
        severity: "high",
      },
    ];

    for (const testCase of cases) {
      const diff = diffDependencyIdentity(identity(), identity(testCase.after));
      expect(diff.findings).toHaveLength(1);
      expect(diff.findings[0]).toMatchObject({
        code: testCase.code,
        field: testCase.field,
        severity: testCase.severity,
      });
      expect(diff.findings[0]?.before).not.toBeNull();
      expect(diff.findings[0]?.after).not.toBeNull();
      expect(diff.findings[0]?.detail).toContain(testCase.code.replace("-changed", ""));
      expect(diff.changed).toBe(true);
      expect(hasTakeoverSignals(diff)).toBe(true);
      expect(diff.note).toContain(testCase.code);
    }
  });

  it("orders findings deterministically by field, not input key order", () => {
    const after = identity({
      registry: "pypi",
      license: "Apache-2.0",
      maintainers: ["mallory"],
    });
    const diff = diffDependencyIdentity(identity(), after);
    expect(diff.findings.map((finding) => finding.code)).toEqual([
      "maintainer-changed",
      "license-changed",
      "registry-changed",
    ]);
  });

  it("reports unknown when the pinned side lacks a field", () => {
    const diff = diffDependencyIdentity(identity({ repository: null }), identity());
    expect(diff.changed).toBe(false);
    expect(hasTakeoverSignals(diff)).toBe(false);
    expect(diff.unknown_fields).toContain("repository");
    const finding = diff.findings.find((entry) => entry.field === "repository");
    expect(finding).toMatchObject({
      code: "unknown",
      severity: "unknown",
      before: null,
    });
    expect(finding?.detail).toContain("pinned/before side is missing");
    expect(finding?.detail).toContain("unknown is not proof of safety");
    expect(diff.note).toContain("unknown is not proof of safety");
  });

  it("reports unknown when the observed side lacks a field", () => {
    const diff = diffDependencyIdentity(identity(), identity({ integrity: undefined }));
    const finding = diff.findings.find((entry) => entry.field === "integrity");
    expect(finding?.code).toBe("unknown");
    expect(finding?.detail).toContain("observed/after side is missing");
    expect(hasTakeoverSignals(diff)).toBe(false);
  });

  it("reports every field unknown for two sparse identities", () => {
    const diff = diffDependencyIdentity({}, {});
    expect(diff.findings).toHaveLength(8);
    expect(diff.findings.every((finding) => finding.code === "unknown")).toBe(true);
    expect(diff.unknown_fields).toEqual([
      "name",
      "purl",
      "maintainers",
      "publisher",
      "repository",
      "license",
      "integrity",
      "registry",
    ]);
    expect(diff.changed).toBe(false);
    expect(diff.note).toContain("8 fields are unknown");
    expect(diff.note).toContain("unknown is not proof of safety");
  });

  it("never throws on malformed input and treats unreadable values as unknown", () => {
    const badInputs: unknown[] = [null, undefined, 42, "str", [], { nested: true }];
    for (const bad of badInputs) {
      const run = () =>
        diffDependencyIdentity(bad as DependencyIdentity | null | undefined, identity());
      expect(run).not.toThrow();
      expect(run().findings.some((finding) => finding.code === "unknown")).toBe(true);
    }

    const malformedMaintainers = diffDependencyIdentity(
      identity({ maintainers: ["alice", 42] as never }),
      identity(),
    );
    expect(malformedMaintainers.findings.find((f) => f.field === "maintainers")?.code).toBe(
      "unknown",
    );

    expect(() => diffDependencyIdentity(identity({ name: 42 as never }), identity())).not.toThrow();
  });

  it("accepts alias fields for license, integrity, repository, and name", () => {
    const diff = diffDependencyIdentity(
      {
        package_name: "left-pad",
        spdx: "MIT",
        hash: "sha512-abc123",
        repository_url: "https://github.com/stevemao/left-pad",
      },
      {
        name: "left-pad",
        license_spdx: "Apache-2.0",
        integrity: "sha512-other",
        repository: "https://github.com/mallory/left-pad",
      },
    );
    const codes = diff.findings.map((finding) => finding.code);
    expect(codes).toContain("license-changed");
    expect(codes).toContain("integrity-changed");
    expect(codes).toContain("repository-changed");
    expect(codes).not.toContain("name-changed");
  });

  it("accepts a findings list as well as a diff", () => {
    const diff = diffDependencyIdentity(identity(), identity({ license: "Apache-2.0" }));
    expect(hasTakeoverSignals(diff.findings)).toBe(true);
    expect(hasTakeoverSignals(diff.findings.filter((finding) => finding.code === "unknown"))).toBe(
      false,
    );
    expect(hasTakeoverSignals(null as never)).toBe(false);
  });

  it("is deterministic across repeated calls", () => {
    const before = identity({ maintainers: ["alice", "bob"] });
    const after = identity({ maintainers: ["alice", "mallory"], license: "Apache-2.0" });
    expect(diffDependencyIdentity(before, after)).toEqual(diffDependencyIdentity(before, after));
  });
});

describe("diffStackLockPin", () => {
  it("surfaces a license change between a StackLock pin and an observed dependency", () => {
    const diff = diffStackLockPin(
      { id: "lib:left-pad", name: "left-pad", license_spdx: "MIT" },
      { name: "left-pad", license: "Apache-2.0" },
    );
    expect(diff.findings.map((finding) => finding.code)).toContain("license-changed");
    expect(hasTakeoverSignals(diff)).toBe(true);
    expect(diff.note).toContain("license-changed");
    // Fields the pin does not record stay unknown, not safe.
    expect(diff.unknown_fields).toContain("maintainers");
    expect(diff.unknown_fields).toContain("integrity");
  });

  it("reports no signal when pin name and license match", () => {
    const diff = diffStackLockPin(
      {
        id: "lib:left-pad",
        name: "left-pad",
        license_spdx: "MIT",
        repository: "https://github.com/stevemao/left-pad",
      },
      {
        name: "Left-Pad",
        license: "mit",
        repository: "git+https://github.com/stevemao/left-pad.git",
      },
    );
    expect(hasTakeoverSignals(diff)).toBe(false);
    expect(diff.changed).toBe(false);
    expect(diff.unknown_fields).not.toContain("name");
    expect(diff.unknown_fields).not.toContain("license");
    expect(diff.unknown_fields).not.toContain("repository");
  });

  it("accepts a missing pin without throwing and returns unknown findings", () => {
    const run = () => diffStackLockPin(null, { name: "left-pad", license: "MIT" });
    expect(run).not.toThrow();
    const diff = run();
    expect(diff.changed).toBe(false);
    expect(hasTakeoverSignals(diff)).toBe(false);
    expect(diff.unknown_fields).toContain("name");
    expect(diff.unknown_fields).toContain("license");
  });
});
