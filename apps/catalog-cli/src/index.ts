import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { getResource, getSection, listSections, summarize, searchCatalog } from './commands';
import type { CatalogRecord } from '../../../packages/catalog-schema/src';

const GENERATED = process.env['CATALOG_GENERATED'] ?? 'generated/catalog.json';

function loadRecords(): CatalogRecord[] {
  if (!existsSync(GENERATED)) {
    console.error('No catalog at ' + GENERATED + '. Run `npm run build` first.');
    process.exit(1);
  }
  return JSON.parse(readFileSync(GENERATED, 'utf8')) as CatalogRecord[];
}

function main() {
  const [, , command = 'help', ...args] = process.argv;

  switch (command) {
    case 'search': {
      const query = args.join(' ');
      const results = searchCatalog(loadRecords(), { query, limit: 5 });
      for (const r of results) console.log(JSON.stringify(summarize(r.record)));
      break;
    }
    case 'get': {
      const id = args[0];
      if (!id) return fail('usage: catalog get <id>');
      const rec = getResource(loadRecords(), id);
      if (!rec) return fail('not found: ' + id);
      console.log(JSON.stringify(rec, null, 2));
      break;
    }
    case 'section': {
      const [id, name] = args;
      if (!id || !name) return fail('usage: catalog section <id> <name>');
      const rec = getResource(loadRecords(), id);
      if (!rec) return fail('not found: ' + id);
      const section = getSection(rec, name);
      if (!section) return fail('no section "' + name + '". available: ' + listSections(rec).join(', '));
      console.log(section.body);
      break;
    }
    case 'sections': {
      const id = args[0];
      if (!id) return fail('usage: catalog sections <id>');
      const rec = getResource(loadRecords(), id);
      if (!rec) return fail('not found: ' + id);
      for (const s of listSections(rec)) console.log(s);
      break;
    }
    case 'build': {
      execFileSync('node', ['scripts/build-catalog.js'], { stdio: 'inherit' });
      break;
    }
    default:
      console.log('catalog-core CLI\n\ncommands:\n  search <query>\n  get <id>\n  section <id> <name>\n  sections <id>\n  build');
  }
}

function fail(msg: string): never {
  console.error(msg);
  process.exit(1);
}

main();
