---
schema_version: 2.0.0
id: tech:mocha
record_revision: 1
kind: developer_tool
name: Mocha
aliases:
- mochajs
summary: Flexible JavaScript test framework for Node.js and browsers with suites, hooks, async support, and bring-your-own assertion libraries.
primary_category: quality-security
subcategory: testing-frameworks
tags:
- open-source
- testing
- javascript
- nodejs
- unit-testing
maintainer:
  name: Mocha Contributors
  type: community
  url: https://mochajs.org
external_ids:
  npm_package: mocha
  purl: pkg:npm/mocha
  github_repo: mochajs/mocha
  context7_id: /mochajs/mocha
links:
  official_site: https://mochajs.org
  documentation: https://mochajs.org/api/
  repository: https://github.com/mochajs/mocha
  changelog: https://github.com/mochajs/mocha/releases
  security_advisories: https://github.com/mochajs/mocha/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT open-source test framework; no paid edition.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- browser
languages:
- JavaScript
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: Actively maintained; v12.0.3 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 12.0.3
  lts: null
  tracked_majors:
  - major: '12'
    status: current
    released_at: '2026-10-01'
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You need a runner-agnostic test harness where you choose assertion (Chai) and mocking (Sinon) libraries yourself.
    evidence_ids:
    - ev-002
  - statement: Your Node services or libraries already use Mocha's BDD interface, hooks, and async done/promise support.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You want Vite-native instant unit tests with built-in mocking and coverage; Vitest is the closer fit.
    evidence_ids:
    - ev-002
  - statement: You need browser end-to-end automation; Mocha has no built-in browser driver.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Maximal composability (any assertions, any mocks, any Node test style) in exchange for assembling the rest of the stack yourself.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:nodejs
  relation: requires
  source_version_range: '>=12.0'
  target_version_range: null
  conditions: Mocha runs on Node.js (and in browsers via bundling) as an npm-installed CLI.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:vitest
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Vitest is the Vite-native alternative when transformation and mocking should come built in.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:jest
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Jest is the batteries-included alternative with built-in assertions, mocking, and coverage.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - workspace_read_write
  - outbound_network
  trust_notes: Mocha executes test files in-process; run only trusted code, pin mocha and assertion/mocking libraries, and keep test credentials scoped like production secrets.
evidence:
- id: ev-001
  claim: Mocha v12.0.3 is published on GitHub by mochajs under the MIT License.
  source_url: https://github.com/mochajs/mocha/releases/tag/v12.0.3
  source_tier: tier1_official_primary
  version_scope: 12.0.3
  observed_at: '2026-12-11'
- id: ev-002
  claim: Mocha documentation describes it as a feature-rich JavaScript test framework running on Node.js and in the browser.
  source_url: https://mochajs.org/
  source_tier: tier1_official_primary
  version_scope: 12.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The LICENSE file in the mochajs/mocha repository is the MIT License text.
  source_url: https://github.com/mochajs/mocha/blob/master/LICENSE
  source_tier: tier1_official_primary
  version_scope: 12.0.3
  observed_at: '2026-12-11'
unknowns:
- Browser-bundle test target support for Mocha 12 in your bundler setup should be confirmed in its migration notes before relying on in-browser runs.
spec:
  interface: cli
  install_methods:
  - npm
  - pnpm
  - yarn
  primary_workflows:
  - unit_testing
  - integration_testing
  - bdd_interface
  - hooks_and_fixtures
  config_files:
  - .mocharc.json
  - .mocharc.yml
  - package.json mocha key
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---


# Mocha

## Overview
Mocha is the MIT-licensed JavaScript test framework for Node.js and browsers, famous for doing less: it runs suites and hooks and reports results, while assertions (often Chai), mocking (often Sinon), and coverage tools are libraries you choose. The BDD interface (`describe`/`it`) with `beforeEach` hooks and async test support remains its signature model.

## When to use
- Existing Node codebases standardized on Mocha + Chai + Sinon that gain nothing from switching runners.
- Library authors needing a small, configurable runner with flexible spec/reporters and grep filtering.
- Async-heavy suites using promises, callbacks, or async/await with timeouts and retries configured per test.

## When to avoid
- Greenfield Vite projects where Vitest's transform-native speed and built-in mocking remove setup work.
- Browser end-to-end flows; pair Mocha with Playwright if you insist on the harness, but the browser driver is separate.

## Installation and setup
Install the pinned runner plus your assertion library of choice:

```bash
npm install --save-dev mocha@12.0.3 chai@^5
npx mocha --version
```

## Configuration and usage
Configure specs in `.mocharc.json` and write BDD-style tests with hooks:

```json
{
  "spec": "test/**/*.test.js",
  "timeout": 5000,
  "exit": true
}
```
A typical suite uses `describe` blocks, `beforeEach` setup, and async tests:
```javascript
import { expect } from 'chai';

describe('cart totals', () => {
  beforeEach(() => {
    // build a fresh fixture for each test
  });

  it('adds item prices', async () => {
    const total = await addItems([{ price: 2 }, { price: 3 }]);
    expect(total).to.equal(5);
  });
});
```

## Limitations and trade-offs
- BYO-everything means upgrades touch Mocha, assertions, mocks, and coverage tools independently.
- TypeScript tests need a loader/ts-node or compiled output configured explicitly.
- Watch-based and parallel modes exist, but configuration quality determines whether they help or flake.

## Security and trust
- Mocha loads and executes all spec files in-process; never run specs from untrusted sources in privileged CI.
- Pin the lockfile and review postinstall scripts of test-time dependencies like any other supply chain.

## Version notes
- `v12.0.3` is the latest verified stable release as of 2026-12-11 (published 2026-10-01).
- Keep Mocha major upgrades deliberate: reporter and interface changes land in majors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Mocha v12.0.3 is published on GitHub by mochajs under the MIT License. | https://github.com/mochajs/mocha/releases/tag/v12.0.3 | 2026-12-11 |
| `ev-002` | Mocha documentation describes it as a feature-rich JavaScript test framework running on Node.js and in the browser. | https://mochajs.org/ | 2026-12-11 |
| `ev-003` | The LICENSE file in the mochajs/mocha repository is the MIT License text. | https://github.com/mochajs/mocha/blob/master/LICENSE | 2026-12-11 |

**Unknowns:** Browser-bundle test target support for Mocha 12 in your bundler setup should be confirmed in its migration notes before relying on in-browser runs.
