#!/usr/bin/env python3
"""Draft knowledge/versions snapshot files for EOL majors (DRAFT-ONLY).

Wave 10 continuation of staging/wave-snapshots8/generate_snapshots.py
(same logic as waves 5-9): same template, selection, evidence-clause logic.
Drafts the 250 AFTER wave 9's segment: wave 9's first 250 picks are skipped.

Scope files in order (a missing file is skipped and reported):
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
A candidate must still be eol in the current catalog with no snapshot_path,
have a previous tracked major, AND not already be in patches.json/drafts
of waves 1-8. Waves 1-8 may be applied in the current catalog (applied
majors fall through to has_snapshot_path), but their patches/drafts are
also excluded explicitly (already_in_prior_wave). Wave 9 is concurrent: if
its patches.json exists at run time, its actual patches+drafts are the
exclusion set (the exact pairs, no simulation); if not, the first 250
picks of a dry-run simulation of the wave-9 selection (same scope present
at run time, same eligibility, excluding waves 1-8) are excluded as
already_in_prior_wave, so wave 10 cannot overlap wave 9 even if wave 9
finishes afterwards. Partial wave-9 drafts on disk are always unioned
into the exclusion set.

Source/evidence: first occurrence in scope-file order whose evidence_note
yields a clause for the major (recency: "... || <prefix>: major M last
published ..."; github: "... || <prefix>: major M last tag ...";
lifecycle: "major 'M' -> cycle ... => 'eol' eol_at=...").
migration_url = that draft's source_url verbatim.

Output (all inside staging/wave-snapshots10/):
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
OUT = ROOT / "staging" / "wave-snapshots10"
CAP = 250
DATE = "2026-12-14"

SCOPE_ALL = [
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

PRIOR_WAVES = [
    "wave-snapshots",
    "wave-snapshots2",
    "wave-snapshots3",
    "wave-snapshots4",
    "wave-snapshots5",
    "wave-snapshots6",
    "wave-snapshots7",
    "wave-snapshots8",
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


def load_prior_wave_sets(waves=None):
    """(record_id, major) -> detail string, from patches.json + draft frontmatter."""
    found = {}
    for wave in (waves if waves is not None else PRIOR_WAVES):
        wdir = ROOT / "staging" / wave
        pfile = wdir / "patches.json"
        if pfile.exists():
            for p in json.load(open(pfile)):
                key = (p["record_id"], p["major"])
                found.setdefault(key, f"in {wave} patches.json")
        ddir = wdir / "drafts"
        if ddir.exists():
            for path in sorted(ddir.rglob("*.md")):
                try:
                    lines = path.read_text(encoding="utf-8").splitlines()
                    if not lines or lines[0] != "---":
                        continue
                    end = lines.index("---", 1)
                    fm = {}
                    for ln in lines[1:end]:
                        k, v = ln.split(": ", 1)
                        fm[k] = json.loads(v)
                    key = (str(fm["resource_id"]), str(fm["applies_to_major"]))
                except Exception:
                    continue
                found.setdefault(key, f"in {wave} drafts ({path.relative_to(wdir).as_posix()})")
    return found


def build_occurrences(scope):
    occurrences = collections.defaultdict(list)
    for file_order, rel in enumerate(scope):
        label = rel.split("/")[1]
        data = json.load(open(ROOT / rel))
        for draft in data["drafts"]:
            for entry in draft.get("after_tracked_majors", []):
                if entry.get("status") == "eol":
                    occurrences[(draft["record_id"], str(entry["major"]))].append(
                        (file_order, label, draft.get("source_url", ""), draft.get("evidence_note", ""))
                    )
    return occurrences


def main() -> int:
    catalog = json.load(open(ROOT / "generated" / "catalog.json"))
    by_id = {r["id"]: r for r in catalog}
    cat_idx = {r["id"]: i for i, r in enumerate(catalog)}

    scope = []
    missing_scope = []
    for rel in SCOPE_ALL:
        (scope if (ROOT / rel).exists() else missing_scope).append(rel)
    if missing_scope:
        print(f"scope_missing_skipped={missing_scope}")

    occurrences = build_occurrences(scope)

    def sort_key(key):
        rid, major = key
        rec = by_id.get(rid)
        tracked_idx = 10**6
        if rec:
            majors = [str(m["major"]) for m in rec.get("versions", {}).get("tracked_majors", [])]
            if major in majors:
                tracked_idx = majors.index(major)
        return (cat_idx.get(rid, 10**9), tracked_idx, rid, major)

    def first_clause(rid, major):
        for _fo, label, url, note in occurrences[(rid, major)]:
            got = evidence_clause(note, major)
            if got:
                return got, url, label
        return None, "", ""

    def eligible_picks(exclude, cap):
        """Dry-run selection mirrors main loop eligibility (no prior-wave9 simulation)."""
        picks = []
        for rid, major in sorted(occurrences.keys(), key=sort_key):
            if len(picks) >= cap:
                break
            rec = by_id.get(rid)
            if rec is None:
                continue
            tracked = rec.get("versions", {}).get("tracked_majors", [])
            majors = [str(m["major"]) for m in tracked]
            if major not in majors:
                continue
            idx = majors.index(major)
            entry = tracked[idx]
            if entry.get("status") != "eol":
                continue
            if entry.get("snapshot_path"):
                continue
            if (rid, major) in exclude:
                continue
            if idx == 0:
                continue
            clause, source_url, _label = first_clause(rid, major)
            name = str(rec.get("name", ""))
            if not clause or not source_url:
                continue
            if not SAFE_TOKEN.match(major) or "`" in name or "`" in source_url or "\n" in name:
                continue
            picks.append((rid, major))
        return picks

    prior = load_prior_wave_sets()
    w9_sets = load_prior_wave_sets(["wave-snapshots9"])
    wave9_actual = set(w9_sets)
    w9_patches_path = ROOT / "staging" / "wave-snapshots9" / "patches.json"
    if w9_patches_path.exists():
        # Actual wave-9 segment: exclude those exact pairs (patches + drafts).
        ordered9 = list(w9_sets.keys())
        print("wave9_exclusion_method=actual_patches")
        print(f"wave9_actual_excluded={len(wave9_actual)}")
        print(f"wave9_actual_first={ordered9[0] if ordered9 else None} last={ordered9[-1] if ordered9 else None}")
        exclusion = dict(prior)
        for key, detail in w9_sets.items():
            exclusion.setdefault(key, detail)
    else:
        # Wave-9 segment simulated exactly as wave 9 selects: catalog order,
        # still-eol + no snapshot_path, previous tracked major required,
        # clause/url/safe-token required, excluding waves 1-8, cap 250.
        # Any partial wave-9 drafts on disk are unioned in afterwards.
        simulated = eligible_picks(set(prior), CAP)
        print("wave9_exclusion_method=simulated_first_250")
        print(f"simulated_wave9={len(simulated)} partial_wave9_drafts={len(wave9_actual)}")
        print(f"simulated_wave9_first={simulated[0] if simulated else None} last={simulated[-1] if simulated else None}")
        exclusion = dict(prior)
        for key in simulated:
            exclusion.setdefault(key, "in simulated wave9 selection (wave-snapshots9 patches.json absent at generation)")
        for key, detail in w9_sets.items():
            exclusion.setdefault(key, detail)

    patches = []
    residual = []
    written = 0
    source_counts = collections.Counter()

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
        if (rid, major) in exclusion:
            residual.append({
                "record_id": rid, "major": major, "reason": "already_in_prior_wave",
                "detail": exclusion[(rid, major)],
            })
            continue
        if idx == 0:
            residual.append({
                "record_id": rid, "major": major, "reason": "no_previous_tracked_major",
                "detail": "first tracked major in the catalog record; no previous major exists for the 'Breaking differences vs <previous major>' heading",
            })
            continue
        prev_major = majors[idx - 1]

        clause, source_url, source_file = first_clause(rid, major)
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
        source_counts[source_file] += 1
        written += 1

    (OUT / "patches.json").write_text(json.dumps(patches, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    (OUT / "residual.json").write_text(json.dumps(residual, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    reasons = collections.Counter(r["reason"] for r in residual)
    records_covered = len({p["record_id"] for p in patches})
    print(f"written={written} records_covered={records_covered}")
    print(f"residual_total={len(residual)} reasons={dict(reasons)}")
    print(f"candidates_last_written={patches[-1] if patches else None}")
    print(f"scope_used={[r.split('/')[1] for r in scope]}")
    print(f"prior_exclusion_total={len(exclusion)}")
    print(f"source_breakdown={dict(source_counts)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
