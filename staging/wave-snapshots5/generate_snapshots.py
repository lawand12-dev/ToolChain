#!/usr/bin/env python3
"""Draft knowledge/versions snapshot files for EOL majors (DRAFT-ONLY).

Wave 5 continuation of staging/wave-snapshots4/generate_snapshots.py:
same template, selection, and evidence-clause logic, with one scope change:
staging/wave-recency-github3/2026-12-14.json is appended LAST to the scope
file list, so it is consulted only after the recency/lifecycle/github
sources (no duplicate drafting; earlier sources win for shared majors).
Its notes use the same "major M last tag ... published ..." phrasing as
wave-recency-github / wave-recency-github2. Waves 1-4 (900 snapshots) are
applied in the current catalog, so those majors fall through to
has_snapshot_path.

Scope (task step 2): eol entries from, in order,
  staging/wave-recency/2026-12-14.json
  staging/wave-recency2/2026-12-14.json
  staging/wave-recency3/2026-12-14.json
  staging/wave-recency-other/2026-12-14.json
  staging/wave-lifecycle/2026-12-14.json
  staging/wave-lifecycle2/2026-12-14.json
  staging/wave-recency-github/2026-12-14.json
  staging/wave-recency-github2/2026-12-14.json
  staging/wave-recency-github3/2026-12-14.json

Selection: catalog order (generated/catalog.json record order, then
tracked_majors order within the record), cap 250 written files.
A candidate must still be eol in the current catalog with no snapshot_path.
Previous major = immediately preceding tracked major in the catalog record;
candidates with no preceding tracked major are skipped (no faithful
"vs <previous major>" heading exists).

Source/evidence: first occurrence in scope-file order whose evidence_note
yields a clause for the major (recency: "... || <prefix>: major M last
published ..."; github: "... || <prefix>: major M last tag ...";
lifecycle: "major 'M' -> cycle ... => 'eol' eol_at=...").
migration_url = that draft's source_url verbatim.

Output (all inside staging/wave-snapshots5/):
  drafts/knowledge/versions/<id with ':'->'-'>/<major>.md
  patches.json   [{record_id, major, snapshot_path}]
  residual.json  [{record_id, major, reason, detail?}]
"""

import collections
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "staging" / "wave-snapshots5"
CAP = 250
DATE = "2026-12-14"

SCOPE = [
    "staging/wave-recency/2026-12-14.json",
    "staging/wave-recency2/2026-12-14.json",
    "staging/wave-recency3/2026-12-14.json",
    "staging/wave-recency-other/2026-12-14.json",
    "staging/wave-lifecycle/2026-12-14.json",
    "staging/wave-lifecycle2/2026-12-14.json",
    "staging/wave-recency-github/2026-12-14.json",
    "staging/wave-recency-github2/2026-12-14.json",
    "staging/wave-recency-github3/2026-12-14.json",
]

SAFE_TOKEN = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._-]*$")


def evidence_clause(note: str, major: str):
    """Verbatim clause/segment of the wave-draft note pertaining to `major`."""
    for part in note.split(" || "):
        if f"major {major} last published" in part or f"major {major} last tag" in part:
            return part.strip()
    needle = f"major '{major}' ->"
    i = note.find(needle)
    if i >= 0:
        nxt = note.find(" major '", i + len(needle))
        seg = note[i : nxt if nxt >= 0 else len(note)].strip()
        if seg.endswith("."):
            seg = seg[:-1].rstrip()
        return seg
    return None


def q(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


def main() -> int:
    catalog = json.load(open(ROOT / "generated" / "catalog.json"))
    by_id = {r["id"]: r for r in catalog}
    cat_idx = {r["id"]: i for i, r in enumerate(catalog)}

    occurrences = collections.defaultdict(list)  # (record_id, major) -> [(file_order, label, source_url, note)]
    for file_order, rel in enumerate(SCOPE):
        label = rel.split("/")[1]
        data = json.load(open(ROOT / rel))
        for draft in data["drafts"]:
            for entry in draft.get("after_tracked_majors", []):
                if entry.get("status") == "eol":
                    occurrences[(draft["record_id"], str(entry["major"]))].append(
                        (file_order, label, draft.get("source_url", ""), draft.get("evidence_note", ""))
                    )

    def sort_key(key):
        rid, major = key
        rec = by_id.get(rid)
        tracked_idx = 10**6
        if rec:
            majors = [str(m["major"]) for m in rec.get("versions", {}).get("tracked_majors", [])]
            if major in majors:
                tracked_idx = majors.index(major)
        return (cat_idx.get(rid, 10**9), tracked_idx, rid, major)

    patches = []
    residual = []
    written = 0

    for rid, major in sorted(occurrences.keys(), key=sort_key):
        if written >= CAP:
            residual.append({"record_id": rid, "major": major, "reason": f"beyond_cap_{CAP}"})
            continue

        rec = by_id.get(rid)
        if rec is None:
            residual.append({"record_id": rid, "major": major, "reason": "not_in_catalog"})
            continue
        tracked = rec.get("versions", {}).get("tracked_majors", [])
        majors = [str(m["major"]) for m in tracked]
        if major not in majors:
            residual.append({"record_id": rid, "major": major, "reason": "catalog_major_missing"})
            continue
        idx = majors.index(major)
        entry = tracked[idx]
        if entry.get("status") != "eol":
            residual.append({
                "record_id": rid, "major": major, "reason": "catalog_status_not_eol",
                "detail": f"current catalog status is {entry.get('status')!r}",
            })
            continue
        if entry.get("snapshot_path"):
            residual.append({
                "record_id": rid, "major": major, "reason": "has_snapshot_path",
                "detail": f"current catalog snapshot_path is {entry['snapshot_path']!r}",
            })
            continue
        if idx == 0:
            residual.append({
                "record_id": rid, "major": major, "reason": "no_previous_tracked_major",
                "detail": "first tracked major in the catalog record; no previous major exists for the 'Breaking differences vs <previous major>' heading",
            })
            continue
        prev_major = majors[idx - 1]

        clause = None
        source_url = ""
        source_file = ""
        for _fo, label, url, note in occurrences[(rid, major)]:
            got = evidence_clause(note, major)
            if got:
                clause, source_url, source_file = got, url, label
                break
        name = str(rec.get("name", ""))
        if not clause:
            residual.append({"record_id": rid, "major": major, "reason": "no_evidence_clause"})
            continue
        if not source_url:
            residual.append({
                "record_id": rid, "major": major, "reason": "missing_source_url",
                "detail": f"wave draft in {source_file} has no source_url",
            })
            continue
        if not SAFE_TOKEN.match(major) or "`" in name or "`" in source_url or "\n" in name:
            residual.append({
                "record_id": rid, "major": major, "reason": "unsafe_token",
                "detail": "major/name/source_url contains characters unsafe for path or template code span",
            })
            continue

        slug = rid.replace(":", "-")
        snapshot_path = f"knowledge/versions/{slug}/{major}.md"
        dest = OUT / "drafts" / snapshot_path
        dest.parent.mkdir(parents=True, exist_ok=True)
        clause_sentence = clause[:-1] if clause.endswith(".") else clause
        content = (
            "---\n"
            f"resource_id: {q(rid)}\n"
            f"applies_to_major: {q(major)}\n"
            f"status: {q(str(entry['status']))}\n"
            f"migration_url: {q(source_url)}\n"
            f"last_verified_at: {q(DATE)}\n"
            "---\n"
            "\n"
            f"# {name} {major} version delta\n"
            "\n"
            "## Support status\n"
            f"{name} major `{major}` is tracked as `eol` in the {name} record. "
            f"Evidence: {clause_sentence}.\n"
            "\n"
            f"## Breaking differences vs {name} {prev_major}\n"
            "No verified breaking differences are recorded here. "
            "No changelog was fetched for this major in this wave; "
            f"check the official {name} upgrade guidance before migrating.\n"
            "\n"
            "## Upgrade reference\n"
            f"Observed release: `{source_url}`.\n"
        )
        dest.write_text(content, encoding="utf-8")
        patches.append({"record_id": rid, "major": major, "snapshot_path": snapshot_path})
        written += 1

    (OUT / "patches.json").write_text(json.dumps(patches, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    (OUT / "residual.json").write_text(json.dumps(residual, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    reasons = collections.Counter(r["reason"] for r in residual)
    records_covered = len({p["record_id"] for p in patches})
    print(f"written={written} records_covered={records_covered}")
    print(f"residual_total={len(residual)} reasons={dict(reasons)}")
    print(f"candidates_last_written={patches[-1] if patches else None}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
