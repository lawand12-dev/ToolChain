/**
 * Canonical Boolean SPDX license expression parser & policy evaluator.
 *
 * Handles `OR`, `AND`, `WITH`, and parenthesized expressions accurately so
 * dual-licensed packages such as `MIT OR GPL-3.0-only` satisfy both
 * `permissive-only` and `no-copyleft` policies, while source-available
 * licenses (`BSL-1.1`, `BUSL-1.1`, `SSPL-1.0`, `Elastic-2.0`, `FSL-*`) are
 * never misclassified as OSI open-source.
 */

const PERMISSIVE_IDS = new Set([
  "MIT",
  "MIT-0",
  "BSD-1-CLAUSE",
  "BSD-2-CLAUSE",
  "BSD-2-CLAUSE-PATENT",
  "BSD-3-CLAUSE",
  "BSD-3-CLAUSE-CLEAR",
  "APACHE-2.0",
  "ISC",
  "0BSD",
  "UNLICENSE",
  "CC0-1.0",
  "ZLIB",
  "BSL-1.0",
  "WTFPL",
  "POSTGRESQL",
  "ARTISTIC-2.0",
  "NCSA",
  "PYTHON-2.0",
  "PSF-2.0",
  "BLUEOAK-1.0.0",
  "UPL-1.0",
]);

const NON_OSI_TOKENS = [
  "PROPRIETARY",
  "COMMERCIAL",
  "CUSTOM",
  "BUSL",
  "BSL-1.1",
  "SSPL",
  "ELASTIC-2.0",
  "ELASTIC",
  "COMMONS-CLAUSE",
  "FSL-",
  "SERVER-SIDE",
  "SOURCE-AVAILABLE",
  "MONGODB",
  "CONFLUENT",
  "REDIS-SOURCE",
  "RSALV2",
  "COUCHBASE",
  "POLYFORM",
  "FAIR-SOURCE",
];

type SpdxNode =
  | { type: "id"; id: string }
  | { type: "and"; left: SpdxNode; right: SpdxNode }
  | { type: "or"; left: SpdxNode; right: SpdxNode };

type Token =
  | { kind: "lparen" }
  | { kind: "rparen" }
  | { kind: "and" }
  | { kind: "or" }
  | { kind: "with" }
  | { kind: "id"; value: string };

function tokenizeSpdx(expr: string): Token[] {
  const out: Token[] = [];
  let i = 0;
  const s = expr.trim();
  while (i < s.length) {
    const ch = s[i]!;
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }
    if (ch === "(") {
      out.push({ kind: "lparen" });
      i += 1;
      continue;
    }
    if (ch === ")") {
      out.push({ kind: "rparen" });
      i += 1;
      continue;
    }
    if (ch === "/" || ch === "," || ch === ";") {
      // Informal catalog shorthands like "MIT / Apache-2.0" treat "/" as OR.
      out.push({ kind: "or" });
      i += 1;
      continue;
    }
    let end = i;
    while (end < s.length && !/[\s(),/;]/.test(s[end]!)) end += 1;
    const raw = s.slice(i, end);
    const up = raw.toUpperCase();
    if (up === "AND") out.push({ kind: "and" });
    else if (up === "OR") out.push({ kind: "or" });
    else if (up === "WITH") out.push({ kind: "with" });
    else out.push({ kind: "id", value: up });
    i = end;
  }
  return out;
}

function parseSpdxExpression(expr: string): SpdxNode | null {
  const tokens = tokenizeSpdx(expr);
  if (tokens.length === 0) return null;
  let pos = 0;

  const parseOr = (): SpdxNode | null => {
    let left = parseAnd();
    if (!left) return null;
    while (pos < tokens.length && tokens[pos]?.kind === "or") {
      pos += 1;
      const right = parseAnd();
      if (!right) break;
      left = { type: "or", left, right };
    }
    return left;
  };

  const parseAnd = (): SpdxNode | null => {
    let left = parseAtom();
    if (!left) return null;
    while (pos < tokens.length) {
      const next = tokens[pos];
      if (next?.kind === "and") {
        pos += 1;
        const right = parseAtom();
        if (!right) break;
        left = { type: "and", left, right };
      } else if (next?.kind === "id" || next?.kind === "lparen") {
        // Implicit juxtaposition fallback (conservative AND).
        const right = parseAtom();
        if (!right) break;
        left = { type: "and", left, right };
      } else {
        break;
      }
    }
    return left;
  };

  const parseAtom = (): SpdxNode | null => {
    const tok = tokens[pos];
    if (!tok) return null;
    if (tok.kind === "lparen") {
      pos += 1;
      const inner = parseOr();
      if (tokens[pos]?.kind === "rparen") pos += 1;
      return inner;
    }
    if (tok.kind === "id") {
      pos += 1;
      // Consume optional `WITH <exception>` — exception modifies license without becoming a standalone license.
      if (tokens[pos]?.kind === "with") {
        pos += 1;
        if (tokens[pos]?.kind === "id") pos += 1;
      }
      return { type: "id", id: tok.value.replace(/\+$/, "") };
    }
    pos += 1;
    return null;
  };

  return parseOr();
}

function isPermissiveId(id: string): boolean {
  return PERMISSIVE_IDS.has(id);
}

function isCopyleftId(id: string): boolean {
  return (
    id.startsWith("AGPL") ||
    id.startsWith("GPL") ||
    id.startsWith("LGPL") ||
    id.startsWith("SSPL") ||
    id.includes("AGPL") ||
    id.includes("GPL") ||
    id.includes("SSPL")
  );
}

function isNonOsiId(id: string): boolean {
  return NON_OSI_TOKENS.some((tok) => id.includes(tok));
}

function evalNode(node: SpdxNode, pred: (id: string) => boolean): boolean {
  if (node.type === "id") return pred(node.id);
  if (node.type === "or") return evalNode(node.left, pred) || evalNode(node.right, pred);
  return evalNode(node.left, pred) && evalNode(node.right, pred);
}

/**
 * True when a licensee can comply using exclusively permissive licenses.
 * - `MIT OR GPL-3.0-only` -> `true` (choose MIT branch)
 * - `MIT AND GPL-3.0-only` -> `false` (must comply with GPL)
 */
export function isPermissiveSpdx(spdx: string): boolean {
  const ast = parseSpdxExpression(spdx);
  if (!ast) return false;
  return evalNode(ast, isPermissiveId);
}

/**
 * True when NO branch of the SPDX expression avoids copyleft (AGPL/GPL/LGPL/SSPL).
 * - `GPL-3.0-only` -> `true`
 * - `MIT OR GPL-3.0-only` -> `false` (licensee can pick MIT)
 * - `MIT AND GPL-3.0-only` -> `true` (GPL applies)
 */
export function isCopyleftSpdx(spdx: string): boolean {
  const ast = parseSpdxExpression(spdx);
  if (!ast) return false;
  return !evalNode(ast, (id) => !isCopyleftId(id));
}

/**
 * True when at least one valid branch is an OSI-approved open-source license
 * (excludes Proprietary, Custom, BSL-1.1/BUSL-1.1, SSPL, Elastic-2.0, FSL, etc.).
 */
export function isOpenSourceSpdx(spdx: string): boolean {
  const ast = parseSpdxExpression(spdx);
  if (!ast) return false;
  return evalNode(ast, (id) => id.length > 0 && !isNonOsiId(id));
}

/** True when the expression contains any source-available / non-OSI license without an OSI alternative. */
export function isSourceAvailableSpdx(spdx: string): boolean {
  const ast = parseSpdxExpression(spdx);
  if (!ast) return false;
  return !evalNode(ast, (id) => !isNonOsiId(id));
}
