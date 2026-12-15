/**
 * URL liveness check for catalog waves.
 *
 * Usage:
 *   npx tsx scripts/check-urls.ts --diff            URLs changed vs HEAD (+ untracked files)
 *   npx tsx scripts/check-urls.ts --catalog         every evidence/links URL in generated/catalog.json
 *   npx tsx scripts/check-urls.ts --file urls.txt   one URL per line
 *   npx tsx scripts/check-urls.ts <url> [<url>...]  ad-hoc list
 *
 * Prints one `code url` line per non-200 (after one retry on 429/5xx/network),
 * then a summary. Exit 1 when any URL is not 200.
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const CONCURRENCY = 12;
const PER_HOST_LIMIT = 3;
const TIMEOUT_MS = 10_000;
const UA =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36";

export type Result = { url: string; code: number };

async function fetchCode(url: string): Promise<number> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: { "user-agent": UA, accept: "*/*" },
    });
    await res.body?.cancel().catch(() => undefined);
    return res.status;
  } catch {
    return 0;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchWithRetry(url: string): Promise<number> {
  let code = await fetchCode(url);
  for (const delayMs of [800, 2500]) {
    if (code !== 429 && code !== 0 && code < 500) break;
    await new Promise((r) => setTimeout(r, delayMs));
    code = await fetchCode(url);
  }
  return code;
}

export async function runPool(urls: string[]): Promise<Result[]> {
  const results: Result[] = [];
  const hostActive = new Map<string, number>();
  const hostWaiters = new Map<string, Array<() => void>>();
  const acquireHost = async (host: string): Promise<() => void> => {
    if ((hostActive.get(host) ?? 0) >= PER_HOST_LIMIT) {
      await new Promise<void>((resolveWait) => {
        const queue = hostWaiters.get(host) ?? [];
        queue.push(resolveWait);
        hostWaiters.set(host, queue);
      });
    }
    hostActive.set(host, (hostActive.get(host) ?? 0) + 1);
    let released = false;
    return () => {
      if (released) return;
      released = true;
      hostActive.set(host, Math.max(0, (hostActive.get(host) ?? 1) - 1));
      hostWaiters.get(host)?.shift()?.();
    };
  };
  let next = 0;
  const workers = Array.from({ length: Math.min(CONCURRENCY, urls.length) }, async () => {
    while (next < urls.length) {
      const url = urls[next++];
      if (url === undefined) break;
      let host = "unknown";
      try {
        host = new URL(url).hostname;
      } catch {
        host = "unknown";
      }
      const release = await acquireHost(host);
      try {
        results.push({ url, code: await fetchWithRetry(url) });
      } finally {
        release();
      }
    }
  });
  await Promise.all(workers);
  return results;
}

function urlsFromDiff(): string[] {
  const found = new Set<string>();
  const collect = (text: string) => {
    for (const match of text.matchAll(/https?:\/\/[^\s"'`,)\]}>]+/g)) {
      found.add(match[0].replace(/[.,;]+$/, ""));
    }
  };
  const diff = execFileSync("git", ["diff", "HEAD", "-U0", "--", "knowledge/"], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  for (const line of diff.split("\n")) {
    if (line.startsWith("+") && !line.startsWith("+++")) collect(line);
  }
  const untracked = execFileSync(
    "git",
    ["ls-files", "--others", "--exclude-standard", "-z", "--", "knowledge/"],
    { encoding: "utf8" },
  );
  for (const path of untracked.split("\0")) {
    if (!path) continue;
    try {
      collect(readFileSync(path, "utf8"));
    } catch {
      // unreadable untracked file: skip
    }
  }
  return [...found].sort();
}

function urlsFromCatalog(): string[] {
  const catalog = JSON.parse(readFileSync("generated/catalog.json", "utf8")) as Array<{
    evidence?: Array<{ source_url?: string }>;
    links?: Record<string, string | null>;
  }>;
  const found = new Set<string>();
  for (const record of catalog) {
    for (const ev of record.evidence ?? []) {
      if (ev.source_url) found.add(ev.source_url);
    }
    for (const value of Object.values(record.links ?? {})) {
      if (value) found.add(value);
    }
  }
  return [...found].sort();
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  let urls: string[];
  if (args.includes("--diff")) {
    urls = urlsFromDiff();
  } else if (args.includes("--catalog")) {
    urls = urlsFromCatalog();
  } else if (args.includes("--file")) {
    const file = args[args.indexOf("--file") + 1];
    if (!file) throw new Error("--file requires a path");
    urls = readFileSync(file, "utf8")
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.startsWith("http"));
  } else {
    urls = args.filter((a) => a.startsWith("http"));
  }
  if (urls.length === 0) {
    console.error("no URLs given (use --diff, --catalog, --file <path>, or URLs)");
    process.exit(2);
  }
  const results = await runPool(urls);
  const bad = results.filter((r) => r.code !== 200).sort((a, b) => a.url.localeCompare(b.url));
  for (const r of bad) console.log(`${r.code} ${r.url}`);
  console.log(`checked ${results.length} urls, ${bad.length} bad`);
  if (bad.length > 0) process.exit(1);
}

const isDirectRun =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isDirectRun) {
  main().catch((err: unknown) => {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  });
}
