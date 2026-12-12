#!/usr/bin/env node
/**
 * Assemble `dist-mcpb/toolchain.mcpb` — an MCP Bundle (MCPB) for the ToolChain
 * stdio MCP server. An MCPB is a ZIP archive whose required member is a
 * `manifest.json` describing the server (spec: manifest_version "0.3",
 * `server.type: "node"` with an `entry_point` and an `mcp_config` command).
 *
 * No dependencies: the ZIP is written with stored (uncompressed) entries
 * using only Node builtins. Requires a prior MCP server build
 * (`npm run build:mcp` or `npm run build --workspace=@toolchain-run/mcp-server`),
 * which produces `apps/mcp-server/dist/index.js` and `dist/catalog.sqlite`.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "apps/mcp-server/dist");
const entrySource = join(distDir, "index.js");
const sqliteSource = join(distDir, "catalog.sqlite");
const outDir = join(root, "dist-mcpb");
const outFile = join(outDir, "toolchain.mcpb");

for (const required of [entrySource, sqliteSource]) {
  if (!existsSync(required)) {
    process.stderr.write(
      `missing ${required}\nRun the MCP server build first, e.g.:\n  npm run build:mcp\nthen re-run: npm run build:mcpb\n`,
    );
    process.exit(1);
  }
}

const pkg = JSON.parse(readFileSync(join(root, "apps/mcp-server/package.json"), "utf8"));

const manifest = {
  manifest_version: "0.3",
  name: "toolchain-catalog",
  display_name: "ToolChain Engineering Catalog",
  version: pkg.version,
  description: "Read-only evidence-first engineering knowledge catalog and playbooks for agents.",
  author: { name: "ToolChain", url: "https://toolchain.run" },
  homepage: "https://toolchain.run",
  repository: {
    type: "git",
    url: "https://github.com/lawand12-dev/ToolChain.git",
  },
  license: "MIT",
  keywords: ["mcp", "engineering-catalog", "playbooks", "developer-tools"],
  server: {
    type: "node",
    entry_point: "dist/index.js",
    mcp_config: {
      command: "node",
      // biome-ignore lint/suspicious/noTemplateCurlyInString: MCPB expands ${__dirname} at install time.
      args: ["${__dirname}/dist/index.js"],
    },
  },
};

// --- Minimal stored-entries ZIP writer (no compression, no deps) ---

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function dosDateTime(date) {
  const year = Math.min(2107, Math.max(1980, date.getFullYear()));
  const dosDate = ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  const dosTime = (date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1);
  return { dosDate, dosTime };
}

/** @param {{name: string, data: Buffer}[]} entries */
function buildZip(entries, now = new Date()) {
  const { dosDate, dosTime } = dosDateTime(now);
  const localChunks = [];
  const centralChunks = [];
  let offset = 0;

  for (const { name, data } of entries) {
    const nameBuf = Buffer.from(name, "utf8");
    const crc = crc32(data);

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0); // local file header signature
    local.writeUInt16LE(20, 4); // version needed
    local.writeUInt16LE(0x0800, 6); // general purpose flag: UTF-8 names
    local.writeUInt16LE(0, 8); // compression: stored
    local.writeUInt16LE(dosTime, 10);
    local.writeUInt16LE(dosDate, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(data.length, 18); // compressed size (stored == raw)
    local.writeUInt32LE(data.length, 22); // uncompressed size
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28); // extra length
    localChunks.push(local, nameBuf, data);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0); // central directory signature
    central.writeUInt16LE(20, 4); // version made by
    central.writeUInt16LE(20, 6); // version needed
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(0, 10);
    central.writeUInt16LE(dosTime, 12);
    central.writeUInt16LE(dosDate, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(data.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt32LE((0o100644 << 16) >>> 0, 38); // external attrs: regular file 0644
    central.writeUInt32LE(offset, 42); // local header offset
    centralChunks.push(central, nameBuf);

    offset += local.length + nameBuf.length + data.length;
  }

  const centralDir = Buffer.concat(centralChunks);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); // end of central directory signature
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(centralDir.length, 12);
  end.writeUInt32LE(offset, 16);

  return Buffer.concat([...localChunks, centralDir, end]);
}

const zip = buildZip([
  { name: "manifest.json", data: Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`, "utf8") },
  { name: "dist/index.js", data: readFileSync(entrySource) },
  { name: "dist/catalog.sqlite", data: readFileSync(sqliteSource) },
]);

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, zip);

const sha256 = createHash("sha256").update(zip).digest("hex");
process.stdout.write(
  `wrote ${outFile} (${zip.length} bytes, sha256 ${sha256})\nmanifest: ${manifest.name}@${manifest.version}, server.entry_point=${manifest.server.entry_point}\n`,
);
