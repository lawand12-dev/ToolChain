# ToolChain Manifest Audit — GitHub Action

Runs [`catalog audit`](https://www.npmjs.com/package/@toolchain-run/catalog-cli)
against a project manifest in CI and reports EOL dependencies, license
alerts, stack conflicts, and (with `--format cyclonedx`) a CycloneDX SBOM.

## Example workflow

```yaml
name: Manifest audit

on: [pull_request]

permissions:
  contents: read

jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Audit package.json
        uses: lawand12-dev/ToolChain/.github/actions/audit@main
        with:
          manifest: package.json
          format: md
          fail-on-problems: "false"
```

Pin `@main` to a released tag or commit SHA for reproducible runs.

To fail the PR job when the audit finds problems:

```yaml
- name: Audit package.json (blocking)
  uses: lawand12-dev/ToolChain/.github/actions/audit@main
  with:
    manifest: package.json
    fail-on-problems: "true"
    toolchain-version: "2.1.0"
```

## Inputs

| Input               | Default        | Description                                                              |
| ------------------- | -------------- | ------------------------------------------------------------------------ |
| `manifest`          | `package.json` | Manifest file or directory to audit (CLI audit target).                  |
| `format`            | `md`           | Output format: `md`, `json`, or `cyclonedx`.                             |
| `fail-on-problems`  | `"false"`      | When `"true"`, exit non-zero if problems are found (see below).          |
| `toolchain-version` | `""`           | Version of `@toolchain-run/catalog-cli` to run; empty = latest from npm. |
| `working-directory` | `"."`          | Directory (relative to the caller workspace) to run the audit in.        |

## Outputs

| Output    | Description                                                        |
| --------- | ------------------------------------------------------------------ |
| `summary` | Audit output in the requested format (Markdown when `format: md`). |

When `format` is `md`, the Markdown report is also written to the GitHub
step summary (`$GITHUB_STEP_SUMMARY`).

## Fail-on-problems semantics

The CLI audit JSON report carries a `summary` object with `eol_count`,
`maintenance_count`, `conflict_count`, and `license_alert_count` fields.
With `fail-on-problems: "true"` the action re-reads the JSON report (running
the audit a second time with `--format json` unless `format` already is
`json`) and fails when:

```
eol_count + license_alert_count + conflict_count > 0
```

Maintenance-mode dependencies and packages outside the catalog
(`unresolved_count`) are reported but do not fail the job. If the audit
command itself fails (for example, the manifest is missing), the action
always exits non-zero with the audit's exit code.

## Notes

- Requires `actions/checkout` (or another step that materialises the
  manifest) before use.
- The action sets up Node.js 22 via `actions/setup-node@v4` and runs
  `npx -y @toolchain-run/catalog-cli[@<toolchain-version>] audit <manifest> --format <format>`.
- Supported manifests are whatever `catalog audit` supports:
  `package.json`, `pyproject.toml`, `Cargo.toml`, and `go.mod`
  (a directory target audits every supported manifest found in it).
- Prefer the zero-update [remote MCP server](https://toolchain.run/api/mcp)
  if you do not want a pinned local CLI version in CI.
