#!/usr/bin/env node
/**
 * Standalone Streamable HTTP entry for self-hosting.
 *
 * Vercel serves `api/mcp.mjs`; this adapter exposes the same handler over
 * node:http so Docker or a plain VM can run it. JSON responses only, matching
 * the stateless transport used in production.
 */
import { createServer } from "node:http";
import { GET, OPTIONS, POST } from "./http";

const port = Number(process.env["PORT"] ?? 8787);
const host = process.env["CATALOG_API_HOST"] ?? "127.0.0.1";

const server = createServer(async (req, res) => {
  try {
    const url = `http://${req.headers.host ?? `${host}:${port}`}${req.url ?? "/"}`;
    if (req.method === "GET" || req.method === "HEAD") {
      const response = await GET();
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(req.method === "HEAD" ? undefined : Buffer.from(await response.arrayBuffer()));
      return;
    }
    if (req.method === "OPTIONS") {
      const response = await OPTIONS();
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end();
      return;
    }
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(Buffer.from(chunk));
    const request = new Request(url, {
      method: req.method,
      headers: req.headers as HeadersInit,
      body: chunks.length > 0 ? Buffer.concat(chunks) : undefined,
    });
    const response = await POST(request);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    process.stderr.write(`request failed: ${String(error)}\n`);
    if (!res.headersSent) res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "internal_error" }));
  }
});

server.listen(port, host, () => {
  process.stdout.write(`MCP HTTP listening on http://${host}:${port}\n`);
});
