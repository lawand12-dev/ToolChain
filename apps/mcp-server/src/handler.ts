import type { CatalogRecord } from '../../../packages/catalog-schema/src';
import { searchResources, compareResources } from '../../../packages/catalog-core/src';
import type { SearchFilters } from '../../../packages/catalog-core/src';

/** MCP protocol version we advertise. */
export const MCP_PROTOCOL_VERSION = '2024-11-05';
export const SERVER_INFO = { name: 'ai-agents-catalog', version: '0.1.0' };

export type JsonRpcMessage = {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: unknown;
};

export type JsonRpcResponse = {
  jsonrpc: '2.0';
  id: string | number | null;
  result?: unknown;
  error?: { code: number; message: string };
};

export const TOOLS = [
  {
    name: 'search_resources',
    description: 'Search the catalog. Hard filters first, deterministic ranking, <=5 results, explainable fit, no unexplained score.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string' },
        kind: { type: 'array', items: { type: 'string' } },
        categories: { type: 'array', items: { type: 'string' } },
        limit: { type: 'number' },
      },
    },
  },
  {
    name: 'get_resource',
    description: 'Fetch a full profile, or one section if `section` is given (per-section retrieval).',
    inputSchema: {
      type: 'object',
      properties: { id: { type: 'string' }, section: { type: 'string' } },
      required: ['id'],
    },
  },
  {
    name: 'compare_resources',
    description: 'Compare up to 5 known candidates side by side. Never crowns a winner.',
    inputSchema: { type: 'object', properties: { ids: { type: 'array', items: { type: 'string' } } }, required: ['ids'] },
  },
] as const;

function ok(id: string | number | null, result: unknown): JsonRpcResponse {
  return { jsonrpc: '2.0', id, result };
}

function err(id: string | number | null, code: number, message: string): JsonRpcResponse {
  return { jsonrpc: '2.0', id, error: { code, message } };
}

function asRecord(x: unknown): Record<string, unknown> {
  return x && typeof x === 'object' ? (x as Record<string, unknown>) : {};
}

/** Pure MCP request dispatcher (no I/O) — testable. */
export function handleMcpRequest(msg: JsonRpcMessage, records: CatalogRecord[]): JsonRpcResponse | null {
  const id = msg.id ?? null;
  const method = msg.method ?? '';

  // notifications have no id and no response
  const isNotification = msg.id === undefined || msg.id === null;

  switch (method) {
    case 'initialize':
      return ok(id, {
        protocolVersion: MCP_PROTOCOL_VERSION,
        capabilities: { tools: {} },
        serverInfo: SERVER_INFO,
      });

    case 'notifications/initialized':
      return null;

    case 'ping':
      return ok(id, {});

    case 'tools/list':
      return ok(id, { tools: TOOLS });

    case 'tools/call': {
      const params = asRecord(msg.params);
      const name = typeof params['name'] === 'string' ? params['name'] : '';
      const args = asRecord(params['arguments']);
      return ok(id, { content: [{ type: 'text', text: callTool(name, args, records) }] });
    }

    default:
      if (isNotification) return null;
      return err(id, -32601, 'Method not found: ' + method);
  }
}

function callTool(name: string, args: Record<string, unknown>, records: CatalogRecord[]): string {
  switch (name) {
    case 'search_resources': {
      const filters: SearchFilters = {};
      if (typeof args['query'] === 'string') filters.query = args['query'];
      if (Array.isArray(args['kind'])) filters.kind = args['kind'] as SearchFilters['kind'];
      if (Array.isArray(args['categories'])) filters.categories = args['categories'] as string[];
      if (typeof args['limit'] === 'number') filters.limit = args['limit'];
      const results = searchResources(records, { ...filters, limit: Math.min(filters.limit ?? 5, 20) });
      return JSON.stringify(results.map((s) => ({ id: s.record.id, name: s.record.name, kind: s.record.kind, fit: s.fit, relevance_order_only: true })), null, 2);
    }

    case 'get_resource': {
      const id = typeof args['id'] === 'string' ? args['id'] : '';
      const rec = records.find((r) => r.id === id);
      if (!rec) return 'not found: ' + id;
      const section = typeof args['section'] === 'string' ? args['section'] : null;
      if (section) {
        const found = (rec._sections ?? []).find((s) => s.name.toLowerCase() === section.toLowerCase());
        return found ? found.body : 'no section "' + section + '". available: ' + (rec._sections ?? []).map((s) => s.name).join(', ');
      }
      return JSON.stringify(rec, null, 2);
    }

    case 'compare_resources': {
      const ids = Array.isArray(args['ids']) ? (args['ids'] as string[]) : [];
      const result = compareResources(records, ids);
      return JSON.stringify(result, null, 2);
    }

    default:
      return 'unknown tool: ' + name;
  }
}
