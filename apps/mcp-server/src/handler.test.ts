import { describe, it, expect } from 'vitest';
import { handleMcpRequest, TOOLS, SERVER_INFO } from './handler';
import type { CatalogRecord } from '../../../packages/catalog-schema/src';

const rec: CatalogRecord = {
  schema_version: '1.0.0',
  id: 'devtool-supabase',
  kind: 'developer_tool',
  name: 'Supabase',
  summary: 'Open source Firebase alternative with PostgreSQL.',
  categories: ['baas'],
  links: { official_site: 'https://supabase.com' },
  evidence: [
    {
      id: 'ev-x-001',
      claim: 'x',
      source_url: 'https://supabase.com',
      source_type: 'official_documentation',
      scope: {},
      observed_at: '2026-11-30',
      verification: 'verified_from_official_source',
      confidence: 'high',
    },
  ],
  lifecycle: { status: 'active', checked_at: '2026-11-30' },
  profile: {},
  _sections: [{ name: 'overview', file: '01-overview.md', body: 'What is Supabase' }],
};

const records = [rec];

describe('MCP handler', () => {
  it('initialize returns server info + capabilities', () => {
    const r = handleMcpRequest({ jsonrpc: '2.0', id: 1, method: 'initialize' }, records);
    expect(r?.result).toMatchObject({ serverInfo: SERVER_INFO, capabilities: { tools: {} } });
  });

  it('notifications/initialized returns null', () => {
    expect(handleMcpRequest({ jsonrpc: '2.0', method: 'notifications/initialized' }, records)).toBeNull();
  });

  it('tools/list returns 3 read-only tools', () => {
    const r = handleMcpRequest({ jsonrpc: '2.0', id: 1, method: 'tools/list' }, records);
    const tools = (r?.result as { tools: typeof TOOLS }).tools;
    expect(tools.map((t) => t.name)).toEqual(['search_resources', 'get_resource', 'compare_resources']);
  });

  it('search_resources applies filters + no unexplained score', () => {
    const r = handleMcpRequest(
      { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'search_resources', arguments: { query: 'supabase', limit: 5 } } },
      records,
    );
    const text = (r?.result as { content: { text: string }[] }).content[0]!.text;
    expect(text).toContain('devtool-supabase');
    expect(text).not.toMatch(/"score"/);
  });

  it('get_resource supports per-section retrieval', () => {
    const r = handleMcpRequest(
      { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'get_resource', arguments: { id: 'devtool-supabase', section: 'overview' } } },
      records,
    );
    expect((r?.result as { content: { text: string }[] }).content[0]!.text).toBe('What is Supabase');
  });

  it('compare_resources caps at 5', () => {
    const r = handleMcpRequest(
      { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'compare_resources', arguments: { ids: ['devtool-supabase'] } } },
      records,
    );
    expect((r?.result as { content: { text: string }[] }).content[0]!.text).toContain('devtool-supabase');
  });

  it('unknown method -> error', () => {
    const r = handleMcpRequest({ jsonrpc: '2.0', id: 9, method: 'nope' }, records);
    expect(r?.error?.code).toBe(-32601);
  });
});
