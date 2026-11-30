import { readFileSync, existsSync } from 'node:fs';
import { handleMcpRequest } from './handler';
import type { JsonRpcMessage } from './handler';
import type { CatalogRecord } from '../../../packages/catalog-schema/src';

const GENERATED = process.env['CATALOG_GENERATED'] ?? 'generated/catalog.json';

function loadRecords(): CatalogRecord[] {
  if (!existsSync(GENERATED)) return [];
  try {
    return JSON.parse(readFileSync(GENERATED, 'utf8')) as CatalogRecord[];
  } catch {
    return [];
  }
}

/** Minimal read-only MCP stdio server (JSON-RPC over newline-delimited stdin). */
function main() {
  const records = loadRecords();
  process.stdin.setEncoding('utf8');
  let buffer = '';

  process.stdin.on('data', (chunk: string) => {
    buffer += chunk;
    let nl: number;
    while ((nl = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, nl).trim();
      buffer = buffer.slice(nl + 1);
      if (!line) continue;
      try {
        const msg = JSON.parse(line) as JsonRpcMessage;
        const response = handleMcpRequest(msg, records);
        if (response) process.stdout.write(JSON.stringify(response) + '\n');
      } catch (e) {
        const message = e instanceof Error ? e.message : 'parse error';
        process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message } }) + '\n');
      }
    }
  });
}

main();
