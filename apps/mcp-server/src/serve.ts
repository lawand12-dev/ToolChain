#!/usr/bin/env node
/**
 * Standalone Streamable HTTP entry for self-hosting (MCP + REST v1 + /api/status).
 *
 * Vercel serves `api/mcp.mjs`, `api/v1.mjs`, and `api/status.mjs`; this adapter
 * exposes all three over `node:http` with body caps, socket-based rate-limit IP,
 * HTTP timeouts, and graceful shutdown so Docker/VMs run identically to production.
 */
import { createServer } from "node:http";
import { GET, OPTIONS, POST, REST_GET, REST_OPTIONS, REST_POST, STATUS } from "./http";

const rawPort = process.env["PORT"] ?? "8787";
const port = Number(rawPort);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  process.stderr.write(`Invalid PORT "${rawPort}": expected an integer between 1 and 65535\n`);
  process.exit(1);
}
const host = process.env["CATALOG_API_HOST"] ?? "127.0.0.1";
const MAX_BODY_BYTES = 1024 * 1024;

function sanitizeHeaders(
  rawHeaders: Record<string, string | string[] | undefined>,
  remoteAddress: string | undefined,
): HeadersInit {
  const headers: Record<string, string | string[] | undefined> = { ...rawHeaders };
  delete headers["cf-connecting-ip"];
  delete headers["x-vercel-forwarded-for"];
  headers["x-forwarded-for"] = remoteAddress ?? "";
  return headers as HeadersInit;
}

const server = createServer(async (req, res) => {
  try {
    const rawUrl = req.url ?? "/";
    const pathname = rawUrl.split("?")[0] ?? "/";
    const url = `http://${req.headers.host ?? `${host}:${port}`}${rawUrl}`;
    const isStatus = pathname === "/api/status" || pathname === "/healthz";
    const isRest = pathname === "/api/v1" || pathname.startsWith("/api/v1/");

    if (req.method === "OPTIONS") {
      const response = isRest ? await REST_OPTIONS() : await OPTIONS();
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end();
      return;
    }

    if (req.method === "GET" || req.method === "HEAD") {
      let response: Response;
      if (isStatus) {
        response = await STATUS();
      } else if (isRest) {
        const request = new Request(url, {
          method: "GET",
          headers: sanitizeHeaders(req.headers, req.socket.remoteAddress),
        });
        response = await REST_GET(request);
      } else {
        response = await GET();
      }
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(req.method === "HEAD" ? undefined : Buffer.from(await response.arrayBuffer()));
      return;
    }

    // Cap the self-hosted request body (1 MiB): unauthenticated clients must
    // not be able to OOM the process by streaming an unbounded body.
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

    const request = new Request(url, {
      method: req.method,
      headers: sanitizeHeaders(req.headers, req.socket.remoteAddress),
      body: chunks.length > 0 ? Buffer.concat(chunks) : undefined,
    });
    const response = isRest ? await REST_POST(request) : await POST(request);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    process.stderr.write(`request failed: ${String(error)}\n`);
    if (!res.headersSent) res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "internal_error" }));
  }
});

server.requestTimeout = 15_000;
server.headersTimeout = 5_000;
server.keepAliveTimeout = 65_000;

function shutdown(signal: string): void {
  process.stderr.write(`received ${signal}; closing HTTP server\n`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 5_000).unref();
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

server.listen(port, host, () => {
  process.stdout.write(
    `ToolChain HTTP (MCP + REST v1 + /api/status) listening on http://${host}:${port}\n`,
  );
});
