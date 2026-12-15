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

const rawPort = process.env["PORT"] ?? "8787";
const port = Number(rawPort);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  process.stderr.write(`Invalid PORT "${rawPort}": expected an integer between 1 and 65535\n`);
  process.exit(1);
}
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
    // Cap the self-hosted request body (1 MiB): unauthenticated clients must
    // not be able to OOM the process by streaming an unbounded body.
    const MAX_BODY_BYTES = 1024 * 1024;
    const chunks: Buffer[] = [];
    let bodyBytes = 0;
    for await (const chunk of req) {
      bodyBytes += chunk.length;
      if (bodyBytes > MAX_BODY_BYTES) {
        res.writeHead(413, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "payload_too_large" }));
        req.destroy();
        return;
      }
      chunks.push(Buffer.from(chunk));
    }
    // Rate-limit identity must come from the socket, not client-supplied
    // forwarding headers (which any client can rotate to dodge the limiter).
    const headers = { ...req.headers };
    delete headers["cf-connecting-ip"];
    headers["x-forwarded-for"] = req.socket.remoteAddress ?? "";
    const request = new Request(url, {
      method: req.method,
      headers: headers as HeadersInit,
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
