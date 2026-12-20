#!/usr/bin/env python3
"""Validate V5 curriculum structural invariants + WhatsApp minimal 4-reference patch."""
from pathlib import Path
import csv

repo = Path(__file__).resolve().parents[1]
root = repo / "data"
rollback = repo / "backups" / "v5_canonical_rollback"

EXPECTED_PATCHED_IDS = {
    "product-engineer-33-week-w06-t-1717020f8c4f": "https://developer.chrome.com/docs/modern-web-guidance",
    "product-engineer-33-week-w07-t-1717020f8c4f": "https://developer.chrome.com/docs/modern-web-guidance",
    "product-engineer-33-week-w25-t-1717020f8c4f": "https://developer.chrome.com/docs/modern-web-guidance",
    "product-engineer-ai-fde-optional-6-week-w03-t01": "https://ai-sdk.dev/docs/ai-sdk-ui/overview",
    "product-engineer-ai-fde-optional-6-week-w04-t01": "https://cs329z.stanford.edu/",
    "product-engineer-ai-fde-optional-6-week-w05-t03": "https://developers.googleblog.com/the-anatomy-of-harness-engineering-how-to-evaluate-iterate-and-guard-ai-coding-agents/",
}


def load(path: Path):
    data = path.read_bytes()
    assert not data.startswith(bytes.fromhex("efbbbf")), f"UTF-8 BOM found: {path}"
    with path.open(encoding="utf-8", newline="") as f:
        dr = csv.DictReader(f)
        return dr.fieldnames, list(dr)


plans = {}
for track, n in [("core_33_weeks", 595), ("cs50x_12_weeks", 101), ("optional_ai_fde_6_weeks", 70)]:
    plan = root / track / "plan_template.csv"
    h, rs = load(plan)
    assert len(rs) == n, (track, len(rs))
    assert len({r["task_id"] for r in rs}) == n
    assert len({(r["week_id"], r["sort_order"]) for r in rs}) == n, f"{track} duplicate sort orders"
    assert all(r["initial_checked"] == "false" for r in rs)
    plans[track] = (h, rs)

all_rows = [r for _, rows in plans.values() for r in rows]
assert len({r["task_id"] for r in all_rows}) == 766

_, old = load(root / "core_33_weeks" / "ORIGINAL_557_TASKS.csv")
_, newcore = plans["core_33_weeks"]
original_ids = {r["task_id"] for r in old}
assert original_ids.issubset({r["task_id"] for r in newcore})
lookup = {r["task_id"]: r for r in newcore}
for r in old:
    assert r["required"] == lookup[r["task_id"]]["required"]
    assert r["sort_order"] == lookup[r["task_id"]]["sort_order"]

_, adds = load(root / "core_33_weeks" / "ADDITIONS_ONLY_plan.csv")
assert len(adds) == 38 and all(r["required"] == "false" for r in adds)

_, sort_patch = load(root / "audit" / "V5_OPTIONAL_SORT_ORDER_CHANGES_REVIEW_ONLY.csv")
assert len(sort_patch) == 33
for r in sort_patch:
    assert lookup[r["task_id"]]["sort_order"] == r["proposed_sort_order"]
    assert r["task_id"] not in original_ids

# Verify only the 6 expected descriptions differ from canonical V5 rollback
patched_seen = set()
for track in ("core_33_weeks", "cs50x_12_weeks", "optional_ai_fde_6_weeks"):
    _, cur_rows = plans[track]
    _, rb_rows = load(rollback / track / "plan_template.csv")
    assert len(cur_rows) == len(rb_rows)
    for cur, rb in zip(cur_rows, rb_rows):
        tid = cur["task_id"]
        for k in cur:
            if k == "description" and tid in EXPECTED_PATCHED_IDS:
                assert cur[k].startswith(rb[k]), f"Original description altered for {tid}"
                assert EXPECTED_PATCHED_IDS[tid] in cur[k], f"Missing URL in {tid}"
                assert "Optional supporting reference" in cur[k], f"Missing optional label in {tid}"
                patched_seen.add(tid)
            else:
                assert cur[k] == rb[k], f"Unexpected mutation in {track}/{tid}.{k}"
assert patched_seen == set(EXPECTED_PATCHED_IDS.keys())

_, goals_core = load(root / "core_33_weeks" / "courses_template.csv")
_, goals_cs = load(root / "cs50x_12_weeks" / "courses_template.csv")
_, goals_fde = load(root / "optional_ai_fde_6_weeks" / "courses_template.csv")
assert (len(goals_cs), len(goals_core), len(goals_fde)) == (1, 20, 13)
assert len({r["course_id"] for r in goals_cs + goals_core + goals_fde}) == 34

_, dsa = load(root / "audit" / "named_dsa_problem_registry.csv")
assert len(dsa) == len({r["leetcode_id"] for r in dsa}) == 66

_, review = load(root / "audit" / "V5_FDE_12_DSA_REVISITS_NOT_NEW.csv")
assert len(review) == 12 and set(r["leetcode_id"] for r in review).issubset({r["leetcode_id"] for r in dsa})

_, wk = load(root / "audit" / "V5_51_WEEK_WORKLOAD_MODEL_AUDITOR_ESTIMATE.csv")
assert len(wk) == 51 and set(range(1, 52)) == {int(r["chronological_week"]) for r in wk}
assert all("ESTIMATE" in r["basis"] for r in wk)

for p in (root / "core_33_weeks", root / "cs50x_12_weeks", root / "optional_ai_fde_6_weeks"):
    for f in p.glob("*.csv"):
        assert not f.read_bytes().startswith(bytes.fromhex("efbbbf")), str(f)

print(
    "PASS V5 + WhatsApp Audit Patch: 766 stable task IDs; 34 goals; 33 optional sort collisions fixed; "
    "6 optional supporting reference descriptions verified against canonical V5 rollback; 12 DSA revisits; no BOM."
)
