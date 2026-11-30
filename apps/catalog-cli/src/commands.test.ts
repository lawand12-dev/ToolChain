import { describe, it, expect } from 'vitest';
import { getSection, listSections, getResource, summarize } from './commands';
import type { CatalogRecord } from '../../../packages/catalog-schema/src';

const rec: CatalogRecord = {
  schema_version: '1.0.0',
  id: 'devtool-supabase',
  kind: 'developer_tool',
  name: 'Supabase',
  summary: 'A sufficiently long summary for testing here.',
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
  _sections: [
    { name: 'overview', file: '01-overview.md', body: 'What is Supabase' },
    { name: 'error-handling', file: '06-error-handling.md', body: 'errors' },
  ],
};

describe('per-section retrieval', () => {
  it('returns a named section case-insensitively', () => {
    expect(getSection(rec, 'OVERVIEW')?.body).toBe('What is Supabase');
    expect(getSection(rec, 'error-handling')?.name).toBe('error-handling');
  });

  it('returns null for missing section', () => {
    expect(getSection(rec, 'nope')).toBeNull();
  });

  it('lists sections', () => {
    expect(listSections(rec)).toEqual(['overview', 'error-handling']);
  });
});

describe('getResource', () => {
  it('finds by id', () => {
    expect(getResource([rec], 'devtool-supabase')?.name).toBe('Supabase');
    expect(getResource([rec], 'nope')).toBeNull();
  });
});

describe('summarize', () => {
  it('omits unexplained score', () => {
    const s = summarize(rec);
    expect(JSON.stringify(s)).not.toMatch(/score/i);
    expect(s.id).toBe('devtool-supabase');
  });
});
