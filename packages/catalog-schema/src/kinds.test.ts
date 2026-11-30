import { describe, it, expect } from 'vitest';
import { CANONICAL_KINDS, canonicalKind, KIND_DIRECTORIES } from './kinds';

describe('canonical kinds', () => {
  it('has no duplicate kinds', () => {
    expect(new Set(CANONICAL_KINDS).size).toBe(CANONICAL_KINDS.length);
  });

  it('returns canonical kind for already-canonical input', () => {
    expect(canonicalKind('developer_tool')).toBe('developer_tool');
    expect(canonicalKind('mcp_server')).toBe('mcp_server');
  });

  it('maps legacy aliases and directory names', () => {
    expect(canonicalKind('tools')).toBe('developer_tool');
    expect(canonicalKind('tool')).toBe('developer_tool');
    expect(canonicalKind('mcp-servers')).toBe('mcp_server');
    expect(canonicalKind('skills')).toBe('agent_skill');
    expect(canonicalKind('languages')).toBe('language');
    expect(canonicalKind('stack-recipes')).toBe('stack_recipe');
  });

  it('maps every canonical kind to a directory', () => {
    for (const k of CANONICAL_KINDS) {
      expect(KIND_DIRECTORIES[k]).toBeTruthy();
    }
  });

  it('returns null for unknown', () => {
    expect(canonicalKind('nope')).toBeNull();
    expect(canonicalKind('')).toBeNull();
    expect(canonicalKind(undefined)).toBeNull();
  });
});
