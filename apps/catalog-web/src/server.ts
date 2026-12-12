#!/usr/bin/env node
import { existsSync, statSync } from "node:fs";
import { readFile } from "node:fs/promises";
/** Local web service bound to 127.0.0.1. Serves built UI + read-only catalog API from SQLite. */
import { createServer } from "node:http";
import { dirname, extname, join, resolve, sep } from "node:path";
import type { Kind } from "@toolchain-run/catalog-schema";
import {
  allRecords,
  getResource,
  openCatalog,
  searchCatalog,
} from "@toolchain-run/catalog-store-sqlite";

function resolveFirstExisting(candidates: string[], fallback: string): string {
  for (const c of candidates) {
    if (existsSync(c)) return c;
  }
  return fallback;
}

const DB =
  process.env["CATALOG_DB"] ??
  resolveFirstExisting(
    [
      resolve(process.cwd(), "generated/catalog.sqlite"),
      resolve(process.cwd(), "../../generated/catalog.sqlite"),
    ],
    resolve(process.cwd(), "generated/catalog.sqlite"),
  );

const ROOT =
  process.env["CATALOG_WEB_ROOT"] !== undefined
    ? resolve(process.env["CATALOG_WEB_ROOT"])
    : dirname(
        resolveFirstExisting(
          [
            resolve(process.cwd(), "dist/index.html"),
            resolve(process.cwd(), "apps/catalog-web/dist/index.html"),
          ],
          resolve(process.cwd(), "dist/index.html"),
        ),
      );
const PORT = Number(process.env["PORT"] ?? 4173);

const catalog = existsSync(DB) ? openCatalog(DB) : null;
const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".sqlite": "application/x-sqlite3",
};

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://127.0.0.1:${PORT}`);
  try {
    if (url.pathname.startsWith("/api/")) {
      res.setHeader("content-type", "application/json; charset=utf-8");
      if (!catalog) {
        res.statusCode = 503;
        res.end(JSON.stringify({ error: "no catalog" }));
        return;
      }
      if (url.pathname === "/api/resources") {
        res.end(JSON.stringify(allRecords(catalog)));
        return;
      }
      if (url.pathname.startsWith("/api/resources/")) {
        const id = decodeURIComponent(url.pathname.slice("/api/resources/".length));
        const r = getResource(catalog, id);
        res.statusCode = r ? 200 : 404;
        res.end(JSON.stringify(r));
        return;
      }
      if (url.pathname === "/api/search") {
        const query = url.searchParams.get("query") ?? undefined;
        const category = url.searchParams.get("category") ?? undefined;
        const subcategory = url.searchParams.get("subcategory") ?? undefined;
        const kindParam = url.searchParams.get("kind");
        const kind = kindParam ? ([kindParam] as Kind[]) : undefined;
        const limit = Math.min(Number(url.searchParams.get("limit") ?? 50), 200);
        res.end(
          JSON.stringify(searchCatalog(catalog, { query, category, subcategory, kind, limit })),
        );
        return;
      }
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "not found" }));
      return;
    }
    const reqPath = url.pathname === "/" ? "/index.html" : url.pathname;
    const file = resolve(ROOT, `.${reqPath}`);
    const isInsideRoot = file === ROOT || file.startsWith(`${ROOT}${sep}`);
    if (!isInsideRoot || !existsSync(file) || !statSync(file).isFile()) {
      const html = join(ROOT, "index.html");
      res.setHeader("content-type", "text/html; charset=utf-8");
      res.end(await readFile(html));
      return;
    }
    res.setHeader("content-type", MIME[extname(file)] ?? "application/octet-stream");
    res.end(await readFile(file));
  } catch (e) {
    console.error(e);
    res.statusCode = 500;
    res.end(JSON.stringify({ error: "internal_error" }));
  }
});

server.listen(PORT, "127.0.0.1", () =>
  process.stderr.write(`catalog-web on http://127.0.0.1:${PORT}\n`),
);
