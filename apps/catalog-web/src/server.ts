#!/usr/bin/env node
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
/** Local web service bound to 127.0.0.1. Serves built UI + read-only catalog API from SQLite. */
import { createServer } from "node:http";
import { extname, join } from "node:path";
import {
  allRecords,
  getResource,
  openCatalog,
  searchCatalog,
} from "@toolchain/catalog-store-sqlite";

const DB = process.env["CATALOG_DB"] ?? "generated/catalog.sqlite";
const ROOT = process.env["CATALOG_WEB_ROOT"] ?? join(process.cwd(), "apps/catalog-web/dist");
const PORT = Number(process.env["PORT"] ?? 4173);

const catalog = existsSync(DB) ? openCatalog(DB) : null;
const MIME: Record<string, string> = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
};

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://127.0.0.1:${PORT}`);
  try {
    if (url.pathname.startsWith("/api/")) {
      res.setHeader("content-type", "application/json");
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
        const q = url.searchParams.get("query") ?? "";
        res.end(JSON.stringify(searchCatalog(catalog, { query: q, limit: 20 })));
        return;
      }
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "not found" }));
      return;
    }
    const path = url.pathname === "/" ? "/index.html" : url.pathname;
    const file = join(ROOT, path);
    if (!file.startsWith(ROOT) || !existsSync(file)) {
      const html = join(ROOT, "index.html");
      res.setHeader("content-type", "text/html");
      res.end(await readFile(html));
      return;
    }
    res.setHeader("content-type", MIME[extname(file)] ?? "application/octet-stream");
    res.end(await readFile(file));
  } catch (e) {
    res.statusCode = 500;
    res.end(JSON.stringify({ error: String(e) }));
  }
});

server.listen(PORT, "127.0.0.1", () =>
  process.stderr.write(`catalog-web on http://127.0.0.1:${PORT}\n`),
);
