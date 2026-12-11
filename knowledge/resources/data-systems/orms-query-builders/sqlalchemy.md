---
schema_version: 2.0.0
id: tech:sqlalchemy
record_revision: 1
kind: library
name: SQLAlchemy
aliases:
- sqlalchemy 2.x
summary: Python SQL toolkit and ORM with Core expression language, declarative ORM mappings, connection pooling, and migrations via Alembic.
primary_category: data-systems
subcategory: orms-query-builders
tags:
- open-source
- python
- orm
- sql
- postgresql
- mysql
- sqlite
maintainer:
  name: Michael Bayer
  type: individual
  url: https://www.sqlalchemy.org
external_ids:
  pypi_package: sqlalchemy
  purl: pkg:pypi/sqlalchemy
  github_repo: sqlalchemy/sqlalchemy
  context7_id: /sqlalchemy/sqlalchemy
links:
  official_site: https://www.sqlalchemy.org
  documentation: https://docs.sqlalchemy.org/en/latest/orm/quickstart.html
  repository: https://github.com/sqlalchemy/sqlalchemy
  changelog: https://github.com/sqlalchemy/sqlalchemy/releases
  security_advisories: https://github.com/sqlalchemy/sqlalchemy/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT open-source library; database servers and drivers are separate.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- cloud
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: Actively maintained by Michael Bayer and contributors; 2.1.10 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 2.1.10
  lts: null
  tracked_majors:
  - major: '2'
    status: current
    released_at: '2026-12-04'
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You build Python data access needing both a composable SQL Core and a full ORM with declarative mappings.
    evidence_ids:
    - ev-002
  - statement: You want dialect-portable queries with explicit transactions, pooling, and Alembic migrations.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You want a tiny synchronous query builder or schema-first generated client in a non-Python stack.
    evidence_ids:
    - ev-002
  - statement: Your Python codebase prefers raw SQL with a thin DBAPI wrapper and no ORM session semantics.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: The most capable Python data layer available, at the cost of Core/ORM/session concepts that take time to learn correctly.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:python
  relation: requires
  source_version_range: '>=2.1'
  target_version_range: null
  conditions: SQLAlchemy is a Python library installed from PyPI and imported in Python >=3.10 projects.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:postgresql
  relation: works_with
  source_version_range: '>=2.1'
  target_version_range: null
  conditions: SQLAlchemy connects to PostgreSQL through DBAPI drivers such as psycopg.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:fastapi
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: FastAPI services commonly use SQLAlchemy sessions for persistence behind API endpoints.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required:
  - outbound_network
  - workspace_read_write
  trust_notes: SQLAlchemy runs in-process with your database credentials; build statements with bound parameters, keep URLs in environment variables, and avoid string-built SQL.
evidence:
- id: ev-001
  claim: SQLAlchemy 2.1.10 is published on GitHub by sqlalchemy under the MIT License.
  source_url: https://github.com/sqlalchemy/sqlalchemy/releases/tag/rel_2_1_10
  source_tier: tier1_official_primary
  version_scope: 2.1.10
  observed_at: '2026-12-11'
- id: ev-002
  claim: SQLAlchemy documentation describes the Core and ORM APIs for declarative mappings, engines, connections, and transactions.
  source_url: https://docs.sqlalchemy.org/en/latest/orm/quickstart.html
  source_tier: tier1_official_primary
  version_scope: 2.1.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The LICENSE file in the sqlalchemy/sqlalchemy repository is the MIT License text.
  source_url: https://github.com/sqlalchemy/sqlalchemy/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: 2.1.10
  observed_at: '2026-12-11'
unknowns:
- Python version support for SQLAlchemy 2.1.10 should be confirmed in its packaging metadata before selecting a runtime image.
spec:
  package_ecosystem: PyPI
  package_name: sqlalchemy
  install_command: pip install SQLAlchemy==2.1.10
  module_formats:
  - sdist
  - wheel
  runtime_requirements: Python 3.10+ with a DBAPI driver for your database (for example psycopg for PostgreSQL)
  tree_shakeable: false
  typescript_types: none
  zero_dependencies: false
---


# SQLAlchemy

## Overview
SQLAlchemy is the MIT-licensed Python SQL toolkit. Its Core provides a composable SQL expression language and connection pooling across dialects, while the ORM adds declarative class mappings, a Session/unit-of-work, identity map, and lazy/eager loading strategies. Schema migrations are usually handled by Alembic.

## When to use
- Python services needing portable SQL across PostgreSQL, MySQL, Oracle, and SQLite drivers.
- Applications that want ORM convenience with an escape hatch to explicit Core queries.
- Existing SQLAlchemy 1.x codebases moving to the 2.x typing and session model.

## When to avoid
- Micro-scripts where a direct DBAPI call or sqlite3 module is enough and ORM concepts are overhead.
- Non-Python stacks; SQLAlchemy does not reduce Java/TypeScript data-layer needs.

## Installation and setup
Install the pinned library plus a DBAPI driver for your database:

```bash
pip install SQLAlchemy==2.1.10
pip install "psycopg[binary]"   # example driver for PostgreSQL
```

## Configuration and usage
Map a table declaratively with the 2.x typed ORM style:

```python
from sqlalchemy import String, create_engine
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(255), unique=True)


engine = create_engine("postgresql+psycopg://app:secret@127.0.0.1:5432/app")
Base.metadata.create_all(engine)
```
Use a Session for transactional work; statements use bound parameters:
```python
from sqlalchemy import select
from sqlalchemy.orm import Session

with Session(engine) as session:
    user = User(email="dev@example.com")
    session.add(user)
    session.commit()

    found = session.scalars(select(User).where(User.email == "dev@example.com")).one()
    print(found.id)
```

## Limitations and trade-offs
- Two APIs (Core and ORM) plus Session identity semantics are powerful but genuinely take onboarding time.
- Lazy loading outside a session (DetachedInstanceError) is the classic first-week surprise; choose eager-loading deliberately.
- Dialect differences leak through DDL and some functions; test migrations against the real database.

## Security and trust
- Never interpolate untrusted values into SQL strings; use Core/ORM bound parameters everywhere.
- Keep engine URLs and passwords in environment variables; do not commit connection strings with credentials.

## Version notes
- `2.1.10` is the latest verified stable release as of 2026-12-11 (release tag rel_2_1_10, published 2026-12-04).
- Pair SQLAlchemy with Alembic for migrations and pin both in your Python lockfile.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SQLAlchemy 2.1.10 is published on GitHub by sqlalchemy under the MIT License. | https://github.com/sqlalchemy/sqlalchemy/releases/tag/rel_2_1_10 | 2026-12-11 |
| `ev-002` | SQLAlchemy documentation describes the Core and ORM APIs for declarative mappings, engines, connections, and transactions. | https://docs.sqlalchemy.org/en/latest/orm/quickstart.html | 2026-12-11 |
| `ev-003` | The LICENSE file in the sqlalchemy/sqlalchemy repository is the MIT License text. | https://github.com/sqlalchemy/sqlalchemy/blob/main/LICENSE | 2026-12-11 |

**Unknowns:** Python version support for SQLAlchemy 2.1.10 should be confirmed in its packaging metadata before selecting a runtime image.
