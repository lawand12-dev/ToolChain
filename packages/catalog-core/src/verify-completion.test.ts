import { describe, expect, it } from "vitest";
import {
  VERIFY_COMPLETION_CHECK_IDS,
  type VerifyCompletionAuditInput,
  type VerifyCompletionCheckInput,
  verifyCompletion,
} from "./verify-completion.js";

const passingAudit: VerifyCompletionAuditInput = {
  summary: {
    unresolved_count: 0,
    advisory_count: 0,
    license_alert_count: 0,
    lock_drift_count: 0,
  },
  unresolved_packages: [],
  advisory_findings: [],
  license_alerts: [],
  lock_findings: [],
};

const passingChecks: VerifyCompletionCheckInput[] = [
  {
    id: "unit-tests",
    status: "pass",
    detail: "42 tests passed",
    evidence: "npm test",
  },
];

const passingClaims = [
  "lock is valid",
  "no unresolved packages",
  "no critical advisories",
  "no license alerts",
  "policy has no blocked packages",
  "tests pass",
];

function passingInput() {
  return {
    claims: passingClaims,
    lock: { pins: [{ id: "tech:react", version: "19.0.0" }] },
    policy: { license_policy: "permissive-only", blocked_packages: [] },
    audit: passingAudit,
    checks: passingChecks,
  };
}

describe("verifyCompletion", () => {
  it("passes when every check has passing evidence and every claim is covered", () => {
    const result = verifyCompletion(passingInput());

    expect(result.status).toBe("pass");
    expect(result.score).toEqual({ passed: 8, failed: 0, unknown: 0, total: 8 });
    expect(result.unverified_claims).toEqual([]);
    expect(result.items.map((item) => item.id)).toEqual([...VERIFY_COMPLETION_CHECK_IDS]);
  });

  it("parses raw StackLock JSON without throwing", () => {
    const result = verifyCompletion({
      ...passingInput(),
      claims: ["lock is valid"],
      lock: JSON.stringify({
        pins: [{ id: "tech:react", pinned_version: "19.0.0" }],
      }),
    });

    expect(result.status).toBe("pass");
    expect(result.items.find((item) => item.id === "lock-present")?.status).toBe("pass");
    expect(result.items.find((item) => item.id === "lock-valid")?.status).toBe("pass");
  });

  it("lets any failure win over passing and unknown checks", () => {
    const result = verifyCompletion({
      ...passingInput(),
      claims: ["tests pass", "no critical advisories"],
      audit: {
        ...passingAudit,
        advisory_findings: [
          {
            package_name: "left-pad",
            max_severity: "critical",
            advisories: [{ id: "CVE-2026-0001", severity: "critical" }],
          },
        ],
      },
      checks: [{ id: "unit-tests", status: "fail", detail: "2 tests failed" }],
    });

    expect(result.status).toBe("fail");
    expect(result.score.failed).toBe(2);
    expect(result.score.unknown).toBe(1);
    expect(result.items.find((item) => item.id === "no-critical-advisories")?.status).toBe("fail");
    expect(result.items.find((item) => item.id === "checks-passed")?.status).toBe("fail");
    expect(result.unverified_claims).toEqual(["tests pass", "no critical advisories"]);
  });

  it("aggregates absent evidence to unknown, never pass", () => {
    const result = verifyCompletion({ claims: [] });

    expect(result.status).toBe("unknown");
    expect(result.score).toEqual({ passed: 1, failed: 0, unknown: 7, total: 8 });
    expect(result.items.find((item) => item.id === "lock-present")?.status).toBe("unknown");
    expect(result.items.find((item) => item.id === "lock-valid")?.status).toBe("unknown");
    expect(result.items.find((item) => item.id === "checks-passed")?.status).toBe("unknown");
    expect(result.items.find((item) => item.id === "claims-covered")?.status).toBe("pass");
  });

  it("surfaces claims that no passing check covers", () => {
    const result = verifyCompletion({
      ...passingInput(),
      claims: ["deployment succeeded"],
    });

    expect(result.status).toBe("unknown");
    expect(result.score.unknown).toBe(1);
    expect(result.unverified_claims).toEqual(["deployment succeeded"]);
    expect(result.items.find((item) => item.id === "claims-covered")?.status).toBe("unknown");
  });

  it("keeps a missing lock unknown even when other evidence passes", () => {
    const input = passingInput();
    const result = verifyCompletion({ ...input, lock: undefined });

    expect(result.status).toBe("unknown");
    expect(result.items.find((item) => item.id === "lock-present")?.status).toBe("unknown");
    expect(result.items.find((item) => item.id === "lock-valid")?.status).toBe("unknown");
    expect(result.score).toEqual({ passed: 6, failed: 0, unknown: 2, total: 8 });
  });

  it("fails a malformed lock JSON without throwing", () => {
    const run = () => verifyCompletion({ ...passingInput(), claims: [], lock: "{not json" });

    expect(run).not.toThrow();
    const result = run();
    expect(result.status).toBe("fail");
    expect(result.score).toEqual({ passed: 7, failed: 1, unknown: 0, total: 8 });
    expect(result.items.find((item) => item.id === "lock-present")?.status).toBe("pass");
    const lockValid = result.items.find((item) => item.id === "lock-valid");
    expect(lockValid?.status).toBe("fail");
    expect(lockValid?.detail).toContain("not valid JSON");
  });

  it("fails a lock whose pins field is not an array", () => {
    const result = verifyCompletion({
      ...passingInput(),
      claims: [],
      lock: '{"pins":"nope"}',
    });

    expect(result.status).toBe("fail");
    const lockValid = result.items.find((item) => item.id === "lock-valid");
    expect(lockValid?.status).toBe("fail");
    expect(lockValid?.detail).toContain("pins array");
  });

  it("fails when a blocked package appears in the lock", () => {
    const result = verifyCompletion({
      ...passingInput(),
      claims: [],
      lock: { pins: [{ id: "tech:left-pad", version: "1.3.0" }] },
      policy: { blocked_packages: ["left-pad"] },
    });

    expect(result.status).toBe("fail");
    const policyItem = result.items.find((item) => item.id === "no-blocked-or-policy-violations");
    expect(policyItem?.status).toBe("fail");
    expect(policyItem?.detail).toContain("left-pad");
  });

  it("fails lock drift reported only in the audit summary", () => {
    const result = verifyCompletion({
      ...passingInput(),
      claims: [],
      audit: {
        summary: {
          unresolved_count: 0,
          advisory_count: 0,
          license_alert_count: 0,
          lock_drift_count: 1,
        },
      },
    });

    expect(result.status).toBe("fail");
    const lockValid = result.items.find((item) => item.id === "lock-valid");
    expect(lockValid?.status).toBe("fail");
    expect(lockValid?.detail).toContain("1 lock drift finding");
  });

  it("does not pass a blocked policy when no lock is supplied", () => {
    const result = verifyCompletion({
      ...passingInput(),
      claims: [],
      lock: undefined,
      policy: { blocked_packages: ["left-pad"] },
    });

    expect(result.status).toBe("unknown");
    const policyItem = result.items.find((item) => item.id === "no-blocked-or-policy-violations");
    expect(policyItem?.status).toBe("unknown");
    expect(policyItem?.detail).toContain("no valid lock evidence");
  });

  it("fails audit lock findings, license alerts, and critical advisories", () => {
    const result = verifyCompletion({
      ...passingInput(),
      claims: [],
      audit: {
        ...passingAudit,
        advisory_findings: [
          {
            package_name: "redis",
            max_severity: "high",
            advisories: [{ id: "GHSA-1", severity: "high" }],
          },
        ],
        license_alerts: [
          {
            resource_id: "tech:redis",
            resource_name: "Redis",
            license_spdx: "GPL-3.0",
            severity: "warning",
            detail: "copyleft",
          },
        ],
        lock_findings: [
          {
            code: "lock-version-mismatch",
            severity: "error",
            package_name: "redis",
            resource_id: "tech:redis",
            detail: "pinned 7.0.0, installed 7.2.0",
          },
        ],
      },
    });

    expect(result.status).toBe("fail");
    expect(result.score.failed).toBe(2);
    expect(result.items.find((item) => item.id === "lock-valid")?.status).toBe("fail");
    expect(result.items.find((item) => item.id === "no-critical-advisories")?.status).toBe("pass");
    expect(result.items.find((item) => item.id === "no-license-alerts")?.status).toBe("fail");
  });

  it("treats advisory findings without severity data as unknown", () => {
    const result = verifyCompletion({
      ...passingInput(),
      claims: [],
      audit: {
        ...passingAudit,
        advisory_findings: [{ package_name: "mystery", advisories: [] }],
      },
    });

    expect(result.status).toBe("unknown");
    expect(result.items.find((item) => item.id === "no-critical-advisories")?.status).toBe(
      "unknown",
    );
  });

  it("treats skipped caller checks as unknown", () => {
    const result = verifyCompletion({
      ...passingInput(),
      claims: ["tests pass"],
      checks: [{ id: "e2e", status: "skip", detail: "browser unavailable" }],
    });

    expect(result.status).toBe("unknown");
    expect(result.items.find((item) => item.id === "checks-passed")?.status).toBe("unknown");
    expect(result.unverified_claims).toEqual(["tests pass"]);
  });

  it("keeps item order and output deterministic", () => {
    const first = verifyCompletion(passingInput());
    const second = verifyCompletion(passingInput());

    expect(first).toEqual(second);
    expect(first.items).toHaveLength(VERIFY_COMPLETION_CHECK_IDS.length);
    expect(first.items.map((item) => item.id)).toEqual([...VERIFY_COMPLETION_CHECK_IDS]);
    expect(first.score.total).toBe(VERIFY_COMPLETION_CHECK_IDS.length);
  });
});
