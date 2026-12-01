import { spawnSync } from "node:child_process";

const protocolVersion = "2025-11-25";
const request = {
  jsonrpc: "2.0",
  id: 1,
  method: "initialize",
  params: {
    protocolVersion,
    capabilities: {},
    clientInfo: { name: "toolchain-ci-smoke", version: "1.0.0" },
  },
};

const child = spawnSync(process.execPath, ["apps/mcp-server/dist/index.js"], {
  input: `${JSON.stringify(request)}\n`,
  encoding: "utf8",
});

if (child.error) throw child.error;
if (child.status !== 0) {
  throw new Error(`MCP server exited with ${child.status}: ${child.stderr}`);
}

const replies = child.stdout.split(/\r?\n/).flatMap((line) => {
  try {
    return [JSON.parse(line)];
  } catch {
    return [];
  }
});
const initialized = replies.find((reply) => reply.id === request.id);

if (initialized?.result?.protocolVersion !== protocolVersion) {
  throw new Error(
    `Expected MCP ${protocolVersion}, received ${initialized?.result?.protocolVersion ?? "no initialize reply"}`,
  );
}
if (initialized.result.serverInfo?.name !== "toolchain-catalog") {
  throw new Error(`Unexpected MCP server identity: ${initialized.result.serverInfo?.name}`);
}

process.stdout.write(`MCP stdio initialized with protocol ${protocolVersion}\n`);
