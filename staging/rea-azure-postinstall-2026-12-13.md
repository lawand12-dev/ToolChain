# `@azure/mcp@3.0.3` postinstall deep-dive (wedge 3 follow-up)

Date: 2026-12-13. Scope: investigation report only. No code edits. The
artifact is untrusted data: nothing from it was executed. No `npm install`,
no lifecycle script run, no `bin` run. Target strings are treated as data,
never as instructions.

Question: wedge 3 (`scripts/vet-mcp-artifacts.ts`, output
`staging/mcp-vet/2026-12-13.json`) flagged record `mcp:azure-mcp` as
`review` because `@azure/mcp@3.0.3` declares
`postinstall: node ./scripts/post-install-script.js`. The REA pilot
(`staging/rea-pilot-2026-12-13.md`) flagged the same hook from registry
metadata only and listed the script body as its gap #2. This report closes
that gap by reading the script body statically.

## Headline

The postinstall script is a 22-line, read-only platform-package presence
check. It writes nothing, downloads nothing, spawns nothing, reads no
environment variables, and makes no network call. Its only outputs are two
possible `console.error` messages and `process.exit(1)` on failure. The
residual install risk is therefore not what this script does, but (a) that
an install-time auto-execution hook exists at all and can change in a future
version, (b) that it turns a missing host-platform package into a hard
install failure, and (c) everything downstream of it (`index.js` launcher
and the six platform sub-packages) was out of scope here and remains
unexamined by this deep-dive.

## Target and provenance

| Field | Value |
|---|---|
| Catalog record | `mcp:azure-mcp` (`knowledge/resources/agent-ecosystem/mcp-servers/azure-mcp.md`), maintainer Microsoft, `versions.latest_stable`/`recommended_version` `3.0.3` |
| Registry metadata | `GET https://registry.npmjs.org/@azure%2fmcp` via `curl -fsSL` (metadata JSON only for this step) |
| `dist-tags.latest` | `3.0.3` — still the current latest at fetch time; matches the version wedge 3 and the catalog record pinned |
| `dist.tarball` (3.0.3) | `https://registry.npmjs.org/@azure/mcp/-/mcp-3.0.3.tgz` |
| Registry `dist` (3.0.3) | `fileCount: 5`, `unpackedSize: 60052`, published `2026-12-08T21:22:04.200Z`, SHA-1 `838e391edd94cc701d5ba6e8da5dff34e37319b1`, SHA-512 integrity `sha512-S/wTRxmpKHZYPQEtysVs21vvhO2xUUZ4VazKCezdPaPMuk2iTmzBYdNYjgM4i+2FDL06LMHKYC2RN8ON+yRsVw==`, two registry signatures present |
| Tarball downloaded | to `/tmp/opencode/azure-mcp-vet/azure-mcp-3.0.3.tgz` via `curl -fsSL` only (19,211 bytes). SHA-256 `6342a2f38c371e477dbd1f7df6a8311ee7140373e8ffb4e6332825d05ea00daf`; computed SHA-1 and SHA-512 match the registry values above exactly (OBSERVED, manual-read via `hashlib`) |
| Tar listing (`tar -tzf`) | 5 entries, all regular files per `tar -tvzf` (no symlinks, hardlinks, or directory-traversal entries): `package/LICENSE` (1,077 B), `package/index.js` (10,713 B), `package/scripts/post-install-script.js` (642 B), `package/package.json` (1,064 B), `package/README.md` (46,556 B) |

Traversal safety (OBSERVED): every entry was checked before extraction
with the same rule as `isSafeTarEntry` in `scripts/vet-mcp-artifacts.ts`
(relative path, no empty/`.`/`..` segments, no backslash, no leading `-`
or `/`, no drive prefix): 5 total, 0 unsafe. Only the two in-scope text
files were extracted, with
`tar -xzf … -C extracted --no-same-owner --no-same-permissions -- package/scripts/post-install-script.js package/package.json`.
`index.js`, `README.md`, and `LICENSE` were not extracted in this task;
wedge 3's earlier scan of `index.js` stands as prior evidence, not
re-derived here.

Extracted files:

| File | Bytes | SHA-256 |
|---|---|---|
| `package/scripts/post-install-script.js` | 642 (22 lines) | `0a47bf7a45153687616e1ffdf2126e74f8bb26aac0f0ca710a76af5fa993f435` |
| `package/package.json` | 1,064 (47 lines) | `bec9180c18969307c3a72711b22ade087308caa0db4a0da703123e365136001c` |

## What the script does (full manual read)

`package/scripts/post-install-script.js` in full (OBSERVED, manual-read;
line numbers from the extracted file):

```js
const os = require('os');

const platform = os.platform();
const arch = os.arch();

let baseName = '';
try{
    const packageJson = require('../package.json');
    baseName = packageJson.name;
}
catch (err) {
  console.error('Unable to verify platform package installation. Error reading package.json.');
  process.exit(1);
}

const requiredPackage = `${baseName}-${platform}-${arch}`;
try {
  require.resolve(requiredPackage);
} catch (err) {
  console.error(`Missing required package: '${requiredPackage}'. Follow the troubleshooting steps - https://aka.ms/azmcp/troubleshooting#platform-package-installation-issues`);
  process.exit(1);
}
```

Action inventory, category by category:

- **Network:** none. The single URL literal in the file is
  `https://aka.ms/azmcp/troubleshooting#platform-package-installation-issues`
  inside a `console.error` string on line 20 (OBSERVED, manual-read;
  pattern counts: 1 `https?://` hit, 0 `fetch(` hits). It is printed for a
  human on failure; the script never requests it.
- **Files written/downloaded:** none. Zero hits for `writeFile`,
  `createWriteStream`, `mkdir`, `unlink`, `rename`, `copyFile`, `chmod`
  (OBSERVED, manual-read pattern scan). No `fs` import at all; the only
  reads are `require('os')` (builtin) and `require('../package.json')`.
- **Code/processes executed:** none beyond the script itself. Zero hits
  for `child_process`, `exec`, `spawn`, `eval`, `Function(` (OBSERVED,
  manual-read). In particular it calls `require.resolve(requiredPackage)`
  (line 18), which resolves where the platform package would load from
  without importing/executing it (INFERENCE from Node semantics; the call
  site itself is OBSERVED). There is no plain `require(requiredPackage)`
  anywhere in the file.
- **Environment read:** none. Zero `process.env` hits (OBSERVED,
  manual-read). The `DEBUG` / `LOCALAPPDATA` / `XDG_CACHE_HOME` env vars in
  wedge 3's `mcp:azure-mcp` entry come from other scanned files
  (attribution per `staging/mcp-vet/2026-12-13.json`), not from this script.
- **Telemetry:** none observed. No network sink, no file sink, no env
  input to report (OBSERVED absence in this 642-byte file, manual-read).
- **Platform branches:** no explicit `if (platform === …)` branches. The
  host identity is computed combinatorially: line 16 builds
  `` `${baseName}-${platform}-${arch}` `` from `os.platform()` ×
  `os.arch()`, with `baseName` taken from `package.json`'s `name` field
  (`@azure/mcp` in this artifact). The six supported combinations match
  `package.json`'s `os` (`linux`, `darwin`, `win32`) × `cpu` (`x64`,
  `arm64`) fields and its six `optionalDependencies` (all pinned `3.0.3`):
  `@azure/mcp-linux-x64`, `@azure/mcp-linux-arm64`, `@azure/mcp-darwin-x64`,
  `@azure/mcp-darwin-arm64`, `@azure/mcp-win32-x64`,
  `@azure/mcp-win32-arm64` (OBSERVED, manual-read of extracted
  `package.json` lines 26–42). Any other combination (e.g. an
  unlisted OS/arch) constructs a package name that is not among the
  optional dependencies, resolution fails, and the script exits 1 with the
  troubleshooting URL.
- **Exit behaviour:** success path falls off the end of the file silently
  (exit 0, no output; OBSERVED structure, manual-read). Two failure paths
  print one `console.error` line each and call `process.exit(1)`: (1)
  `../package.json` cannot be required/read (lines 11–14), (2) the
  derived platform package cannot be resolved (lines 19–22). Failure (1)
  means the script hard-fails the install if its own sibling
  `package.json` is unreadable, even though that file is static.
- **Registry vs tarball `package.json` (OBSERVED):** the tarball
  `package.json` declares the six platform packages under
  `optionalDependencies` only. The registry metadata object for 3.0.3
  additionally mirrors them under `dependencies`. The tarball file is
  authoritative for what `npm` installs from; the practical consequence is
  unchanged either way — npm picks the one optional dependency matching
  the host `os`/`cpu`, and this postinstall then verifies exactly that
  one resolved.

## REA cross-check

REA was used (via code-mode `tools.rea.*`): `open_binary` on the extracted
`.js`, `analyze_javascript_application` with
`input_path=/tmp/opencode/azure-mcp-vet/extracted`,
`source_paths=["package/scripts/post-install-script.js"]`,
`detail="summary"`, then `close_binary` (returned `null`, closed).

- `open_binary`: succeeded, kind `artifact`, format `javascript`, SHA-256
  `0a47bf7a…f435` — identical to the manual `sha256sum` of the extracted
  file (OBSERVED, REA + manual-read agree on identity).
- `analyze_javascript_application`: parent evidence
  `ev_d2f9c208a016ed0e1cf703d8fb07cc7bedf6b5a737bb62567d06ce6dc982aa8e`,
  summary-view evidence
  `ev_d3c45dd259a095bc7f072c6ce1aa13b469e6f524a1b7821e10838890475a5ee8`.
  Statistics: 1 parsed JS file, 92 AST nodes visited, 5 findings, 642 text
  bytes read, 0 parse failures (OBSERVED, REA). The JS analyzer parsed the
  file completely.
- REA semantic families: `data-flow` 36 retained relations, `object-flow`
  3 retained; `request`, `child-process`, `configuration`,
  `resource-lifecycle`, `timer`, `event`, `boundary`, `closure`,
  `promise-ownership` retained 0; `call-flow` 9 unknowns, `data-flow` 11
  unknowns, `object-flow` 8 unknowns; 28 semantic unknowns and 1
  application unknown overall; graph coverage `partial`/`unknown`
  (OBSERVED, REA summary evidence). REA left `package.json` out of scope
  by selection (1 inventoried file unselected), so its
  `../package.json` read is an unresolved-at-boundary reference there —
  the manual read covers it.
- Agreement: REA's empty `request`/`child-process`/`configuration`
  families are consistent with the manual read (no network, no spawning,
  no env). Per REA's own limitation text ("Graph coverage is incomplete;
  unavailable facts remain explicit and must not be read as absence"),
  the absence claims in this report rest on the manual full read of the
  entire 642-byte file, with REA as corroboration — not the other way
  round. No REA finding contradicts the manual read. The 5 REA findings
  were not individually paged out (no invented view selectors, per the
  pilot's lesson); they do not change any conclusion above.

## Claim-by-claim evidence table

OBSERVED = literal in the artifact/metadata, located. INFERENCE = analyst
conclusion from observed facts. UNKNOWN = not examined in this scope.
Method is labelled per row as required.

| # | Claim | Kind | Method | Location |
|---|---|---|---|---|
| 1 | `dist-tags.latest` is still `3.0.3`; tarball URL/sha1/sha512 as tabled above | OBSERVED | manual-read (registry JSON via curl) | `https://registry.npmjs.org/@azure%2fmcp`, `versions.3.0.3.dist` |
| 2 | Downloaded tarball hashes match registry SHA-1/SHA-512 | OBSERVED | manual-read (`hashlib`) | `/tmp/opencode/azure-mcp-vet/azure-mcp-3.0.3.tgz` (cleaned up after report) |
| 3 | Tarball has 5 regular-file entries, 0 unsafe names | OBSERVED | manual-read (`tar -tzf`, `tar -tvzf`, entry check) | listing in provenance table |
| 4 | Script reads `os.platform()`/`os.arch()`, `require('../package.json').name`, builds `` `${baseName}-${platform}-${arch}` ``, calls `require.resolve(...)` | OBSERVED | manual-read; corroborated REA parse (92 AST nodes, 0 parse failures) | post-install-script.js lines 1–18; REA `ev_d2f9c208…` |
| 5 | Script makes no network call; only URL is an error-message string | OBSERVED | manual-read (full file + pattern counts: 1 URL, 0 `fetch(`) | line 20 |
| 6 | Script writes/downloads/executes nothing; no `fs`, no `child_process`/`exec`/`spawn`/`eval`/`Function` | OBSERVED | manual-read (full file + pattern counts all 0); consistent with REA `request`/`child-process` families retaining 0 relations, coverage partial | whole file; REA `ev_d3c45dd2…` |
| 7 | Script reads no env vars; no telemetry sink | OBSERVED | manual-read (0 `process.env` hits) | whole file |
| 8 | Six platform combos from `os`×`cpu`×`optionalDependencies`, all `3.0.3` | OBSERVED | manual-read | extracted `package.json` lines 26–42 |
| 9 | Success exits silently; two failure paths `console.error` + `process.exit(1)` | OBSERVED | manual-read | lines 11–22 |
| 10 | `require.resolve` does not execute the platform package | INFERENCE | manual-read + Node semantics (not runtime-tested, by constraint) | line 18 |
| 11 | Skipping the script (`--ignore-scripts`) loses only the resolvability gate, because the script has no other side effects | INFERENCE | manual-read (rows 5–7, 9) | whole file |
| 12 | On an unsupported platform/arch, or if npm prunes/skips the matching optional dependency, install fails with exit 1 | INFERENCE | manual-read (rows 4, 8, 9); runtime across npm/pnpm/yarn layouts not tested | lines 16–22 |
| 13 | What `index.js` (the `azmcp` bin) does with the platform package | UNKNOWN in this scope | not extracted here; wedge 3 prior scan reported `child_process`/`execSync` indicators in `package/index.js` | `staging/mcp-vet/2026-12-13.json` |
| 14 | Contents of the six `@azure/mcp-<platform>-<arch>` sub-packages (presumably native binaries) | UNKNOWN | not downloaded in this scope | registry metadata only |
| 15 | Behaviour under other package managers (pnpm isolated layout, yarn PnP), offline mirrors, `--os/--cpu` overrides | UNKNOWN | not tested (no-execution constraint) | — |
| 16 | Whether `aka.ms/azmcp/troubleshooting` redirect target is benign/stable | UNKNOWN | string only; never fetched | line 20 |

## Verdict update draft for `mcp:azure-mcp`

Two taxonomies exist and must not be collapsed; the leader should keep
both labels.

1. **Wedge 3 draft (`scripts/vet-mcp-artifacts.ts:312-320`,
   `draftVerdict`): `review`.** Unchanged. The rule fires on any non-null
   `postinstall` (or any exec indicator) regardless of body, and the
   overall record still carries wedge 3's `index.js` exec indicators plus
   six unexamined platform sub-packages. This deep-dive downgrades only
   the postinstall-specific sub-risk: the script body itself is a
   resolve-only gate with no network/write/exec/env/telemetry surface.
   Suggested annotation for the wedge entry: "postinstall body reviewed
   2026-12-13 (`staging/rea-azure-postinstall-2026-12-13.md`): 22-line
   `require.resolve` platform check, inert otherwise; `review` retained
   for auto-exec pattern + hard-fail coupling + unexamined launcher/
   platform payloads". Downgrading the whole record to `low-static-risk`
   on this evidence alone would overclaim rows 13–14 above.

2. **`vet_mcp` categories (`packages/catalog-core/src/vet-mcp.ts`:
   `VetMcpVerdict = "pass" | "warn" | "unknown"`, decision lines 708–720):
   no `warn` signal added; overall label from this evidence alone stays
   `unknown`.** Reasoning: `warn` fires only on publisher mismatch,
   tool-name collisions, or pinning drift (lines 13–18, 708–709) — a
   benign-or-not postinstall body is not a `vet_mcp` warn signal, so this
   finding neither creates nor removes one. `pass` is not granted here:
   it requires a resolved record + publisher match + no negative signals
   in the supplied inputs, and this scope supplied no configured tools,
   peers, or pins, verified no live behaviour (the library is static-only
   by design), and left `index.js`/platform payloads unexamined.
   `unknown` explicitly does not mean safe. Note for the leader: a
   record-only `vetMcpServer` run would likely return `pass` on the
   publisher-match path (INFERENCE from reading `publisherMatch`: catalog
   maintainer "Microsoft" matches the `microsoft.com` registrable-domain
   label of `official_site`; the `Azure/azure-mcp` repository owner is an
   unmatched secondary signal, which the code tolerates when another
   signal matches) — that would illustrate a taxonomy gap, since
   `vet_mcp` does not consume artifact/postinstall evidence. Keep the
   wedge `review` as the artifact-layer label alongside any `vet_mcp`
   result. The registry-vs-catalog repository discrepancy
   (`microsoft/mcp` vs `Azure/azure-mcp`) remains flagged from the pilot,
   not adjudicated here.

What risk remains, in order:

1. **Auto-execution pattern.** Any consumer that installs/runs this
   package without `--ignore-scripts` (including `npx -y @azure/mcp@…`,
   the catalog's current install command) executes install-time code with
   user privileges on every fresh fetch. Today's body is inert; a future
   version's body is a new review. Pin the version and re-vet per bump
   (compare postinstall SHA-256 `0a47bf7a…f435`).
2. **Hard-fail coupling.** Absence of the host platform package — or an
   unreadable sibling `package.json` — fails the whole install (exit 1),
   even though the platform packages are declared `optionalDependencies`.
   Package-manager pruning, `--os/--cpu` targeting, offline mirrors, or an
   unsupported host turn into install failures, not degraded installs.
3. **Existence ≠ integrity.** The script checks only that the platform
   package name resolves. It loads, verifies, and hashes nothing; a
   corrupted or substituted platform package that resolves still passes
   this gate. Whatever trust the native payload gets must come from npm
   registry integrity/signatures and downstream inspection (rows 13–14),
   not from this script.
4. **Runtime risk is untouched by this finding.** Per the catalog record
   (`spec.read_only: false`, `blast_radius.external_mutations: true`,
   Azure credentials via local tooling), the dominant risk of this server
   is what its tools can do to Azure resources under the signed-in
   identity. A benign postinstall does not reduce that surface at all.

## Configuration guidance (draft)

- Pin the version in client config: `npx -y @azure/mcp@3.0.3 server start`
  instead of the catalog's current `@latest` form, so the reviewed
  postinstall body (hash above) is the body that runs.
- Install scripts are not needed for this script's own effects — it
  creates, downloads, links, and chmods nothing. Where policy forbids
  install scripts, installing with scripts disabled (e.g.
  `npm install --ignore-scripts @azure/mcp@3.0.3`, or the package
  manager's equivalent) is viable for this hook specifically; the only
  loss is the resolvability gate, so verify the host platform package
  (`@azure/mcp-<os>-<arch>@3.0.3` for the six combos in row 8) is present
  in the tree before first launch. Exact flag placement for one-shot
  `npx` varies by npm version and was not tested (no-execution
  constraint) — UNKNOWN.
- Only run the install step on the six supported `os`×`cpu` combinations;
  elsewhere the postinstall exits 1 by design.
- Keep the catalog record's runtime guidance unchanged: least-privilege
  Azure identity, read-only operation where possible, confirmation/audit
  for mutations. None of that is mitigated by the postinstall findings.

## Limits

1. Zero execution by constraint: Node-runtime semantics of
   `require.resolve`, exit behaviour, and cross-package-manager layouts
   are INFERENCE from static read, not observed runs. No platform branch
   was exercised on any OS/arch.
2. Scope was the postinstall + its `package.json` only. `index.js` (the
   actual `azmcp` launcher wedge 3 flagged for `execSync`), `README.md`,
   and all six platform sub-packages were not extracted or inspected
   here; their contents remain UNKNOWN (rows 13–14).
3. REA JS analysis completed parsing (92 AST nodes, 0 failures) but the
   semantic graph is partial (28 unknowns; most families 0 retained;
   `package.json` unselected). REA corroborates the manual read; it does
   not independently prove absences. Absence claims rest on the manual
   full read of the complete 642-byte file plus pattern counts.
4. Registry metadata is a snapshot at fetch time (2026-12-13);
   `dist-tags.latest` was `3.0.3` then. A later publish changes the
   target and requires re-vetting.
5. The troubleshooting URL string was never fetched; its redirect
   target is UNKNOWN and irrelevant to script behaviour (human-facing
   error text only).
6. Temp artifacts under `/tmp/opencode/azure-mcp-vet/` (tarball,
   metadata, listing, extracted files) were removed after this report
   was written; hashes above are the retained provenance.
