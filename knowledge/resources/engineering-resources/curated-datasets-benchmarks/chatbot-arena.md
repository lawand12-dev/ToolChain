---
schema_version: "2.0.0"
id: "resource:chatbot-arena"
record_revision: 1
kind: "engineering_resource"
name: "Chatbot Arena (LMSYS)"
aliases: ["Chatbot Arena", "LMSYS Chatbot Arena", "LMArena"]
summary: "Open human-preference evaluation platform where anonymous pairwise model responses are voted on by users and ranked from millions of crowdsourced votes."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "llm"]
maintainer:
  name: "LMSYS Organization"
  type: "community"
  url: "https://lmarena.ai/"
external_ids: {}
links:
  official_site: "https://lmarena.ai/"
  documentation: null
  repository: null
  changelog: null
license:
  spdx: null
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Public arena/leaderboard service; exact code and conversation-dataset licence terms were not pinned for this record."
  status: "unknown"
platforms: ["browser"]
software_status:
  state: "active"
  note: "LMSYS-origin Chatbot Arena platform now presented as Arena at lmarena.ai."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You compare LLM chat quality through blind human pairwise preference from a large, diverse user base.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You sanity-check model rankings against crowdsourced preference beyond fixed academic benchmarks.", evidence_ids: ["ev-001", "ev-002"]}
  avoid_when:
    - {statement: "You need a deterministic regression gate; human votes, sampling, and opponent mix make Arena ratings non-reproducible run-to-run.", evidence_ids: ["ev-002"]}
    - {statement: "You need proof of repository coding ability; chat preference votes do not measure agentic software-engineering success.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Ecological human-preference signal at scale, traded against population, prompt-sampling, and rating-method drift over time.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:helm", relation: "alternative_to", conditions: "HELM is a fixed multi-metric model evaluation; Chatbot Arena ranks models from crowdsourced pairwise human preference votes.", status: "conditional", evidence_ids: ["ev-001", "ev-002"]}
security:
  execution_model: "remote_api"
  permissions_required: []
  trust_notes: "Arena conversations and account information may be disclosed to model providers and publicly to support the community and research; never submit personal or sensitive information."
evidence:
  - {id: "ev-001", claim: "The official Arena site at lmarena.ai presents the AI ranking/leaderboard and chat arena, and warns conversations may be disclosed to providers and publicly.", source_url: "https://lmarena.ai/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The Chatbot Arena paper describes an open platform evaluating LLMs by human preference using crowdsourced pairwise comparisons and statistical ranking methods.", source_url: "https://arxiv.org/abs/2403.04132", source_tier: "tier1_official_primary", version_scope: "paper", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official site (redirecting to arena.ai) shows 'Sign up for free', per official page highlights. (accessed 2026-12-12).", "source_url": "https://lmarena.ai/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Exact licence/access terms for arena code and conversation/vote datasets were not pinned for this record on 2026-12-11; a canonical public repository was not confirmed, so repository is null."
  - "Leaderboard methodology details (sampling, rating model version, vote windows) change over time; cite the leaderboard snapshot/date you quote."
spec:
  resource_subtype: "benchmark"
  format: "Crowdsourced pairwise-preference arena (anonymous model battles, human votes, statistically ranked leaderboard)"
  intended_audience: "LLM researchers, model-selection engineers, chatbot product teams"
  standard_body: "LMSYS Organization"
---

# Chatbot Arena (LMSYS)
## Overview
Chatbot Arena is an open evaluation platform, originated by LMSYS, where users see two anonymous model responses side by side and vote for the better one. Votes from a diverse crowdsourced user base are aggregated with statistical ranking methods into a public leaderboard. The paper introducing the platform reports pairwise comparison over crowdsourced questions with human votes in good agreement with expert raters. The service is now presented as Arena at lmarena.ai.

## When to use
- You compare LLM chat quality through blind human pairwise preference from a large, diverse user base.
- You sanity-check model rankings against crowdsourced preference beyond fixed academic benchmarks.

## When to avoid
- You need a deterministic regression gate; human votes, sampling, and opponent mix make Arena ratings non-reproducible run-to-run.
- You need proof of repository coding ability; chat preference votes do not measure agentic software-engineering success.

## Installation and setup
Nothing to install: the arena is a hosted browser service. Open the official site and use the arena/leaderboard in your browser:

```bash
# open https://lmarena.ai/ in a browser — no local installation
```

Do not submit personal or sensitive information to the arena; conversations may be disclosed as described in Security and trust.

## Configuration and usage
For evaluation use, read the leaderboard as a dated snapshot: record the ranking date, category, and vote/sample basis before citing a rank, and re-check methodology notes because sampling and rating versions change:

```text
leaderboard snapshot   cite date + category, not a bare rank number
arena battles          blind pairwise prompts/votes — statistical signal, not a fixed test set
```

Pair Arena preference with task-based benchmarks (reasoning, coding, following instructions) before making model-selection claims.

## Limitations and trade-offs
- Ecological human-preference signal at scale, traded against population, prompt-sampling, and rating-method drift over time.
- Voter population and prompt distribution are uncontrolled, so ranks reflect that population's preferences, not universal quality.
- Preference for style/helpfulness can mask factual, safety, or agentic-coding weaknesses that pairwise chat votes do not probe.

## Security and trust
- Arena conversations and account information may be disclosed to model providers and publicly to support the community and research; never submit personal or sensitive information.
- Treat leaderboard movement as statistical signal with uncertainty, not as a security or compliance certification for any model.
- For sensitive internal evaluations, use private/task-based benchmarks instead of a public crowdsourced arena.

## Version notes
- No numbered latest_stable release is recorded; cite the leaderboard snapshot/date you quote.
- Licence/access terms for code and conversation datasets were not pinned in this record; repository is null because no canonical public repository was confirmed.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Arena site/leaderboard and disclosure warning | lmarena.ai | 2026-12-11 |
| `ev-002` | Chatbot Arena paper: crowdsourced pairwise human-preference platform | arxiv.org | 2026-12-11 |

**Unknowns:** Exact licence/access terms for arena code and conversation/vote datasets were not pinned for this record on 2026-12-11; a canonical public repository was not confirmed, so repository is null. Leaderboard methodology details (sampling, rating model version, vote windows) change over time; cite the leaderboard snapshot/date you quote.
