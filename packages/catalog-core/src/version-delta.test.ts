import { describe, expect, it } from "vitest";
import { makeTestRecord } from "./make-test-record.js";
import { checkVersionStatus, getVersionDelta } from "./version.js";

const record = makeTestRecord({
  id: "tech:demo",
  versions: {
    scheme: "semver",
    latest_stable: "3.2.0",
    tracked_majors: [
      { major: "1", status: "eol" },
      { major: "2", status: "maintenance", migration_url: "https://example.org/2" },
      { major: "3", status: "current" },
    ],
  },
  _version_snapshots: [
    {
      resource_id: "tech:demo",
      applies_to_major: "2",
      status: "maintenance",
      migration_url: null,
      last_verified_at: "2026-12-01",
      body: "Major 2 delta details.",
      path: "knowledge/versions/tech-demo/2.md",
    },
  ],
});

describe("checkVersionStatus with tracked-major status unknown", () => {
  const unknownRecord = makeTestRecord({
    id: "tech:demo-unknown",
    versions: {
      scheme: "semver",
      latest_stable: "2.3.0",
      tracked_majors: [
        { major: "1", status: "unknown" },
        { major: "2", status: "unknown" },
      ],
    },
  });

  it("reports unknown without treating it as current or eol", () => {
    const report = checkVersionStatus(unknownRecord, "2.1.0");
    expect(report.installed_status).toBe("unknown");
    expect(report.upgrade_recommended).toBe(false);
    expect(report.advisory).toContain("status is unknown");
    expect(report.advisory).not.toContain("End of Life");
    const older = checkVersionStatus(unknownRecord, "1.4.0");
    expect(older.installed_status).toBe("unknown");
    expect(older.upgrade_recommended).toBe(true);
  });
});

describe("getVersionDelta", () => {
  it("lists crossed majors in order with snapshot excerpt and unknowns", () => {
    const report = getVersionDelta(record, "1.4.0");
    expect(report.direction).toBe("upgrade");
    expect(report.majors.map((m) => m.major)).toEqual(["2", "3"]);
    expect(report.majors[0]?.snapshot_body).toContain("Major 2 delta");
    expect(report.majors[1]?.snapshot_body).toBeNull();
    expect(report.unknowns).toContain("no delta snapshot recorded for major 3");
    expect(report.migration_url).toBe("https://example.org/2");
  });

  it("handles same-major and untracked from versions", () => {
    const same = getVersionDelta(record, "3.0.1", "3.2.0");
    expect(same.direction).toBe("same");
    expect(same.majors).toEqual([]);
    const untracked = getVersionDelta(record, "0.9.0", "2.0.0");
    expect(untracked.unknowns[0]).toContain("not a tracked major");
    expect(untracked.majors.map((m) => m.major)).toEqual(["1", "2"]);
  });

  it("handles downgrade direction", () => {
    const down = getVersionDelta(record, "3.1.0", "1.0.0");
    expect(down.direction).toBe("downgrade");
    expect(down.majors.map((m) => m.major)).toEqual(["2", "1"]);
  });
});
