import { auditResourceLinks } from "@toolchain-run/catalog-schema";
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import { checkDuplicateRepositories, packageIdentityKey } from "./validate-references";

const MONOREPO = "https://github.com/aws/aws-sdk-js-v3";

function makeRecord(overrides: Record<string, unknown> = {}): CatalogRecord {
  return {
    id: "tech:example",
    name: "Example",
    links: { official_site: null, documentation: null, repository: null },
    ...overrides,
  } as unknown as CatalogRecord;
}

describe("packageIdentityKey", () => {
  it("prefers spec.package_name, then npm/pypi/crates external ids", () => {
    expect(
      packageIdentityKey(
        makeRecord({
          spec: { package_name: "@aws-sdk/client-s3" },
          external_ids: { npm_package: "other-name" },
        }),
      ),
    ).toBe("@aws-sdk/client-s3");
    expect(packageIdentityKey(makeRecord({ external_ids: { npm_package: "React" } }))).toBe(
      "react",
    );
    expect(packageIdentityKey(makeRecord({ external_ids: { pypi_package: "requests" } }))).toBe(
      "requests",
    );
    expect(packageIdentityKey(makeRecord({ external_ids: { crates_crate: "serde" } }))).toBe(
      "serde",
    );
  });

  it("returns null when no package identity is recorded", () => {
    expect(packageIdentityKey(makeRecord())).toBeNull();
    expect(packageIdentityKey(makeRecord({ spec: { package_name: "  " } }))).toBeNull();
    expect(packageIdentityKey(makeRecord({ spec: { package_name: 42 } }))).toBeNull();
  });
});

describe("checkDuplicateRepositories", () => {
  it("warns (non-failing) when monorepo siblings share a repository but are distinct packages", () => {
    const s3 = makeRecord({
      id: "tech:aws-sdk-client-s3",
      spec: { package_name: "@aws-sdk/client-s3" },
      external_ids: { npm_package: "@aws-sdk/client-s3" },
      links: { official_site: null, documentation: null, repository: MONOREPO },
    });
    const bedrock = makeRecord({
      id: "tech:aws-sdk-client-bedrock-runtime",
      spec: { package_name: "@aws-sdk/client-bedrock-runtime" },
      external_ids: { npm_package: "@aws-sdk/client-bedrock-runtime" },
      links: { official_site: null, documentation: null, repository: `${MONOREPO}.git/` },
    });

    const { problems, warnings } = checkDuplicateRepositories([s3, bedrock]);
    expect(problems).toEqual([]);
    expect(warnings).toHaveLength(1);
    expect(warnings[0]).toContain(MONOREPO);
    expect(warnings[0]).toContain("tech:aws-sdk-client-s3");
    expect(warnings[0]).toContain("tech:aws-sdk-client-bedrock-runtime");
  });

  it("is a problem when duplicate repository coincides with the same spec.package_name", () => {
    const a = makeRecord({
      id: "tech:client-s3",
      spec: { package_name: "@aws-sdk/client-s3" },
      links: { official_site: null, documentation: null, repository: MONOREPO },
    });
    const b = makeRecord({
      id: "tech:client-s3-copy",
      spec: { package_name: "@aws-sdk/client-s3" },
      links: { official_site: null, documentation: null, repository: MONOREPO },
    });

    const { problems, warnings } = checkDuplicateRepositories([a, b]);
    expect(warnings).toEqual([]);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain(`duplicate repository URL "${MONOREPO}"`);
    expect(problems[0]).toContain("@aws-sdk/client-s3");
  });

  it("is a problem when duplicate repository coincides with the same external_ids package name", () => {
    const a = makeRecord({
      id: "tech:serde-a",
      external_ids: { crates_crate: "serde" },
      links: { official_site: null, documentation: null, repository: MONOREPO },
    });
    const b = makeRecord({
      id: "tech:serde-b",
      external_ids: { crates_crate: "serde" },
      links: { official_site: null, documentation: null, repository: MONOREPO },
    });

    const { problems, warnings } = checkDuplicateRepositories([a, b]);
    expect(warnings).toEqual([]);
    expect(problems).toHaveLength(1);
  });

  it("warns only when package identity is missing on either side", () => {
    const anonymous = makeRecord({
      id: "tech:anonymous",
      links: { official_site: null, documentation: null, repository: MONOREPO },
    });
    const known = makeRecord({
      id: "tech:known",
      spec: { package_name: "@aws-sdk/client-s3" },
      links: { official_site: null, documentation: null, repository: MONOREPO },
    });
    const anonymous2 = makeRecord({
      id: "tech:anonymous-2",
      links: { official_site: null, documentation: null, repository: MONOREPO },
    });

    const oneSided = checkDuplicateRepositories([anonymous, known]);
    expect(oneSided.problems).toEqual([]);
    expect(oneSided.warnings).toHaveLength(1);

    const bothMissing = checkDuplicateRepositories([anonymous, anonymous2]);
    expect(bothMissing.problems).toEqual([]);
    expect(bothMissing.warnings).toHaveLength(1);
  });

  it("compares every pair in a shared-repository group, not just the first record", () => {
    const a = makeRecord({
      id: "tech:pkg-a",
      spec: { package_name: "pkg-a" },
      links: { official_site: null, documentation: null, repository: MONOREPO },
    });
    const b = makeRecord({
      id: "tech:pkg-b",
      spec: { package_name: "pkg-b" },
      links: { official_site: null, documentation: null, repository: MONOREPO },
    });
    const c = makeRecord({
      id: "tech:pkg-b-copy",
      spec: { package_name: "pkg-b" },
      links: { official_site: null, documentation: null, repository: MONOREPO },
    });

    const { problems, warnings } = checkDuplicateRepositories([a, b, c]);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain("tech:pkg-b");
    expect(problems[0]).toContain("tech:pkg-b-copy");
    expect(warnings).toHaveLength(2);
  });

  it("reports nothing for distinct repositories or skill: records", () => {
    const a = makeRecord({
      id: "tech:a",
      spec: { package_name: "a" },
      links: { official_site: null, documentation: null, repository: MONOREPO },
    });
    const b = makeRecord({
      id: "tech:b",
      spec: { package_name: "b" },
      links: { official_site: null, documentation: null, repository: "https://github.com/o/b" },
    });
    const skillA = makeRecord({
      id: "skill:a",
      links: { official_site: null, documentation: null, repository: MONOREPO },
    });
    const skillB = makeRecord({
      id: "skill:b",
      links: { official_site: null, documentation: null, repository: MONOREPO },
    });

    const { problems, warnings } = checkDuplicateRepositories([a, b, skillA, skillB]);
    expect(problems).toEqual([]);
    expect(warnings).toEqual([]);
  });
});

describe("within-record duplicate labels (unchanged rule)", () => {
  it("documentation == repository on one record is still flagged by the link audit validate-references enforces", () => {
    // validate-references pushes every auditResourceLinks issue into problems,
    // so a duplicate canonical URL under two labels on the SAME record fails.
    const record = makeRecord({
      id: "tech:self-dupe",
      links: {
        official_site: null,
        documentation: "https://github.com/aws/aws-sdk-js-v3#readme",
        repository: "https://github.com/aws/aws-sdk-js-v3/",
      },
    });

    const issues = auditResourceLinks(record);
    expect(issues).toHaveLength(1);
    expect(issues[0]?.kind).toBe("duplicate_canonical_url");
    expect(issues[0]?.fields).toContain("documentation");
    expect(issues[0]?.fields).toContain("repository");

    // The cross-record check itself stays silent for a lone record.
    const { problems, warnings } = checkDuplicateRepositories([record]);
    expect(problems).toEqual([]);
    expect(warnings).toEqual([]);
  });
});
