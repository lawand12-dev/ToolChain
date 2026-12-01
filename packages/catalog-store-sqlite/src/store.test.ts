import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";

const { DatabaseSync } = createRequire(`${process.cwd()}/`)("node:sqlite") as {
  DatabaseSync: new (p: string) => import("node:sqlite").DatabaseSync;
};

import { makeTestRecord } from "@toolchain/catalog-core";
import { FTS_POPULATE_SQL, insertsForRecord, SCHEMA_SQL } from "./sql";
import {
  allRecords,
  getResource,
  getSections,
  searchCatalog,
  searchFts,
  toFtsQuery,
} from "./store";

function memDb() {
  const db = new DatabaseSync(":memory:");
  db.exec(`PRAGMA foreign_keys = ON;${SCHEMA_SQL}`);
  const a = makeTestRecord({
    id: "a",
    name: "Alpha",
    summary: "testing tool",
    _sections: [{ name: "main", file: "a.md", body: "x" }],
  });
  db.exec("BEGIN");
  for (const s of insertsForRecord(a)) db.exec(s);
  db.exec("COMMIT");
  db.exec(FTS_POPULATE_SQL);
  return db;
}

describe("store", () => {
  it("allRecords + getResource + getSections", () => {
    const db = memDb();
    expect(allRecords({ db }).length).toBe(1);
    expect(getResource({ db }, "a")?.name).toBe("Alpha");
    expect(getResource({ db }, "x")).toBeNull();
    expect(getSections({ db }, "a").length).toBeGreaterThan(0);
    db.close();
  });
  it("FTS5 search + toFtsQuery", () => {
    const db = memDb();
    expect(toFtsQuery("alpha testing!")).toBe('"alpha" OR "testing"');
    expect(searchFts({ db }, "alpha")).toContain("a");
    expect(searchCatalog({ db }, { query: "alpha", limit: 5 })[0]?.record.id).toBe("a");
    db.close();
  });
});
