# Dependency Firewall in CI (GitHub Actions)

The dependency firewall answers one question on every pull request that touches a manifest: would installing these dependencies pass against verified catalog facts? The composite action in `.github/actions/toolchain-audit` builds the ToolChain CLI from source, runs `catalog audit --format json` per manifest, feeds the resolved and unresolved packages to `catalog check --format json`, and fails the job when the firewall receipt contains verdicts your `fail-on` setting rejects. Results land in the run's step summary — no comment bot, no extra token.

## 1. Adopt in five steps

1. **Check out ToolChain.** In this repo the checkout you already do is enough. In another repo, add a second checkout of `lawand12-dev/ToolChain` into `.toolchain` (see the commented variant in the example workflow).
2. **Add the workflow.** Copy `.github/workflows/toolchain-audit-example.yml.example` to `.github/workflows/toolchain-audit.yml`. It triggers on pull requests touching manifests and lockfiles, and calls the local action `./.github/actions/toolchain-audit`.
3. **(Optional) Add a repo policy.** Create a policy file in `.toolchain/policy.json` format to set license policy, CVSS block threshold, allowed registries, forbidden categories, install-script handling, or release cooldown. The action loads **no** policy by default — it never auto-detects `.toolchain/policy.json`. To enforce one, set `policy-path` to a trusted copy only: in `pull_request` workflows, check the policy out from the default/base branch into a separate path. Never point `policy-path` at a PR-head-controlled file; the PR author controls the `pull_request` checkout.
4. **Open a PR that touches a manifest.** The `ToolChain dependency firewall` check runs and posts its table to the run summary (section 4 shows what to expect).
5. **Make it required (optional).** Protect `main` and require the `firewall` status check so blocked dependencies cannot merge.

## 2. Inputs

| Input            | Default   | Meaning                                                                                                                                                                                                                                                                                                         |
| :--------------- | :-------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `manifest-paths` | `auto`    | Comma/space-separated manifest paths relative to the workspace root, or `auto` to probe `package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, `requirements.txt`, `Gemfile`, `pom.xml` in the workspace root. Paths with spaces are not supported.                                                          |
| `fail-on`        | `block`   | `block` fails only on block verdicts. `block-unknown` also fails on unknown verdicts.                                                                                                                                                                                                                           |
| `node-version`   | `26`      | Node.js version for `actions/setup-node@v4`; the CLI requires Node >= 22.13.                                                                                                                                                                                                                                    |
| `toolchain-path` | `.`       | Path to a ToolChain checkout providing `apps/catalog-cli` and the root `build:mcp` script. Use `.toolchain` (or any other path) when ToolChain is checked out next to your repo instead of being the repo.                                                                                                      |
| `policy-path`    | _(empty)_ | Path to a repo policy file (`.toolchain/policy.json` format), relative to the workspace or absolute. Empty loads no policy. Set this only to a trusted copy — in `pull_request` workflows, check the policy out from the default/base branch into a separate path. Never point it at a PR-head-controlled file. |

Caller responsibilities: the workflow must run `actions/checkout` before invoking the action (the action builds from a ToolChain checkout; it never checks out code itself). The action writes `blocked-count`, `unknown-count`, and `audited-manifests` as step outputs.

## 3. What pass, block, and unknown mean

Verdicts come from the firewall in `packages/catalog-core/src/firewall.ts`, evaluated against catalog facts (license, advisories, lifecycle, tracked majors) plus your repo policy. The receipt counts are what `fail-on` gates on.

- **Pass** — the package resolved to a verified catalog record and no catalog fact blocked it. A pass is evidence, not a safety guarantee: the note on every pass verdict still says to review before installing.
- **Block** — a catalog fact or repo policy rejected the proposal. Reason codes include `eol-version` (version on an end-of-life major), `known-vulnerable` (max CVSS reaches the block threshold, 9.0 by default), `deprecated-record`, `license-policy` (for example copyleft under the default `no-copyleft` policy), and policy codes such as `policy-registry`, `policy-category`, `policy-install-scripts`, and `fresh-release`. A block verdict always fails the job, under both `fail-on` values.
- **Unknown** — the catalog cannot vouch for the proposal. This covers `not-in-catalog` (no record matched), `ambiguous-name` (multiple records matched), `license-unknown`, `version-untracked-major`, `version-unverified`, and policy gaps such as a missing publish date under a release cooldown. Unknown is **not** safe — it means unverified. Under the default `fail-on: block`, unknowns are reported as warnings and do not fail the job; switch to `block-unknown` to fail on them.

Audit errors (a manifest the CLI cannot parse, a failed build, no manifests found) fail the job regardless of `fail-on`: unverifiable is never a pass.

## 4. What to expect on a pull request

The check writes a table to the run's step summary and fails with a nonzero exit when the gate trips. It does not post PR comments; the summary plus the failed check status are the signal. A failing run looks like:

```markdown
## ToolChain dependency firewall

**Result: ❌ FAILED** (fail-on: `block`)

| Manifest       | Dependencies | Resolved | Unresolved | EOL | Firewall pass/block/unknown | Verdict    |
| :------------- | -----------: | -------: | ---------: | --: | :-------------------------: | :--------- |
| `package.json` |            4 |        3 |          1 |   1 |          2 / 1 / 1          | ⛔ blocked |

Totals: pass=2 block=1 unknown=1. Unknown means unverified in the catalog, not safe.

### Findings

- ⛔ `package.json` — `legacy-lib` blocked (eol-version)
- ⚠️ `package.json` — `some-new-package` unknown (not-in-catalog); unknown is not safe
```

Fixing a block usually means removing, replacing, or upgrading the named package, or — with eyes open — adjusting the trusted policy file passed via `policy-path` (never the PR-head copy). Fixing an unknown usually means waiting for catalog coverage or verifying the package by hand; `block-unknown` turns that judgement call into a gate.

## 5. Limitations

- **Requires a build.** The action runs `npm ci --ignore-scripts` and `npm run build:mcp` in the ToolChain checkout, so the first run on a cold cache takes minutes. There is no prebuilt binary to download.
- **No npm publish yet.** `@toolchain-run/catalog-cli` is not published (releases are paused until the product is reliable), so there is no `npx` shortcut: consumers must check out ToolChain source and pass `toolchain-path` accordingly. The `[email protected]` in the example workflow is illustrative until a release exists.
- **Manifest roots only.** `auto` probes the workspace root. Point `manifest-paths` at subdirectories (for example `services/api/package.json`) for monorepos.
- **Proposals derived from the audit.** Firewall proposals are built from each manifest's resolved/unresolved package names and versions as parsed by `catalog audit` (one `catalog check` per manifest). The CLI `check` command takes names, not ecosystems, so a name shared across ecosystems resolves in the catalog by name alone.
- **Lockfiles trigger, manifests gate.** Lockfile-only changes run the workflow, but verdicts are computed from the manifests in `manifest-paths`; keep the lockfile and manifest changes in the same PR.
- **Advisory detail stays in the log.** License alerts, advisories, and stack conflicts from `catalog audit` appear as counts in the summary and full detail in the job log; the gate itself acts on firewall verdicts only.
- **Proposal name filter.** Proposals whose name/version fails `^[A-Za-z0-9@][A-Za-z0-9@/._~-]*$` (for example dash-leading names or range versions such as `@^1.0.0`) are dropped with a warning in the step summary and never sent to the firewall check. If no valid proposals remain, the gate fails closed. Missing or unparseable verdict counts also fail closed.
