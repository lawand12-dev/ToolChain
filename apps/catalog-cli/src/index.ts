#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { compareResources } from "@ai-agents/catalog-core";
import {
  allRecords,
  openCatalog,
  searchCatalog,
  getResource as storeGet,
} from "@ai-agents/catalog-store-sqlite";
import type { CatalogDb } from "@ai-agents/catalog-store-sqlite";
/** `catalog` CLI. Reads the generated SQLite snapshot; never executes cataloged code. */
import { Command } from "commander";
import { alertsFor, loadChoices, removeChoice, saveChoice } from "./choices";
import type { CatalogChoice } from "./choices";

const DB = process.env["CATALOG_DB"] ?? "generated/catalog.sqlite";

function db(): CatalogDb {
  if (!existsSync(DB)) {
    console.error(`No catalog at ${DB}. Run \`catalog build\` first.`);
    process.exit(1);
  }
  return openCatalog(DB);
}

const program = new Command();
program.name("catalog").description("Evidence-first engineering-tool catalog").version("0.1.0");

program
  .command("search")
  .argument("[query...]")
  .option("-k, --kind <kind...>")
  .option("-c, --categories <categories...>")
  .option("-n, --limit <n>", "max results", "5")
  .action((query: string[], opts: { kind?: string[]; categories?: string[]; limit: string }) => {
    const c = db();
    const results = searchCatalog(c, {
      query: query.join(" "),
      kind: opts.kind as never,
      categories: opts.categories,
      limit: Number(opts.limit),
    });
    for (const r of results)
      console.log(
        JSON.stringify({
          id: r.record.id,
          kind: r.record.kind,
          name: r.record.name,
          match_reasons: r.fit.matched,
          matched_fields: r.fit.matchedFields,
        }),
      );
    c.db.close();
  });

program
  .command("get")
  .argument("<id>")
  .action((id: string) => {
    const c = db();
    const r = storeGet(c, id);
    console.log(r ? JSON.stringify(r, null, 2) : `not found: ${id}`);
    c.db.close();
  });
program
  .command("compare")
  .argument("<ids...>")
  .action((ids: string[]) => {
    const c = db();
    console.log(JSON.stringify(compareResources(allRecords(c), ids.slice(0, 5)), null, 2));
    c.db.close();
  });
program
  .command("section")
  .argument("<id>")
  .argument("<name>")
  .action((id: string, name: string) => {
    const c = db();
    const r = storeGet(c, id);
    const s = (r?._sections ?? []).find((x) => x.name.toLowerCase() === name.toLowerCase());
    console.log(s?.body ?? `no section "${name}"`);
    c.db.close();
  });
program
  .command("sections")
  .argument("<id>")
  .action((id: string) => {
    const c = db();
    const r = storeGet(c, id);
    for (const s of r?._sections ?? []) console.log(s.name);
    c.db.close();
  });

program
  .command("build")
  .description("Build catalog JSON + SQLite + site-data")
  .action(() => {
    execFileSync("npx", ["tsx", "scripts/build-catalog.ts"], { stdio: "inherit" });
    execFileSync("npx", ["tsx", "scripts/build-sqlite.mjs"], { stdio: "inherit" });
  });
program
  .command("validate")
  .description("Validate entries + reference integrity")
  .action(() => {
    execFileSync("npx", ["tsx", "scripts/build-catalog.ts"], { stdio: "inherit" });
    execFileSync("npx", ["tsx", "scripts/validate-references.ts"], { stdio: "inherit" });
  });

program
  .command("start")
  .alias("browse")
  .description("(see apps/catalog-web) serve the local browser UI")
  .action(() => {
    console.log("Run `npm run dev --workspace=@ai-agents/catalog-web`.");
  });

program
  .command("choices")
  .description("List saved local project choices + change alerts")
  .action(() => {
    const choices = loadChoices();
    const c = db();
    const recs = allRecords(c);
    const currentEvidence = new Map(recs.map((r) => [r.id, (r.evidence ?? []).map((e) => e.id)]));
    const lifecycle = new Map(recs.map((r) => [r.id, r.lifecycle.status]));
    console.log(
      JSON.stringify({ choices, alerts: alertsFor(choices, currentEvidence, lifecycle) }, null, 2),
    );
    c.db.close();
  });

program
  .command("choose")
  .requiredOption("--resource <id>")
  .requiredOption("--project <name>")
  .option("--rationale <text>", "", "")
  .option("--constraint <c...>", "", [])
  .option("--alternative <a...>", "", [])
  .option("--id <id>")
  .action(
    (opts: {
      resource: string;
      project: string;
      rationale: string;
      constraint: string[];
      alternative: string[];
      id?: string;
    }) => {
      const c = db();
      const rec = storeGet(c, opts.resource);
      c.db.close();
      const choice: CatalogChoice = {
        id: opts.id ?? `${opts.project}-${opts.resource}`,
        resource_id: opts.resource,
        project: opts.project,
        rationale: opts.rationale,
        constraints: opts.constraint,
        alternatives: opts.alternative,
        saved_at: new Date().toISOString(),
        cited_evidence_ids: (rec?.evidence ?? []).map((e) => e.id),
      };
      saveChoice(choice);
      console.log(`saved choice ${choice.id}`);
    },
  );

program
  .command("unsave")
  .argument("<id>")
  .action((id: string) => {
    removeChoice(id);
    console.log(`removed ${id}`);
  });

program.parseAsync(process.argv).catch((e) => {
  console.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
});
