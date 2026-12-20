#!/usr/bin/env python3
"""Validate the StudyDock V4 parallel learning track bundle. Run: python3 scripts/validate_v4.py"""
from pathlib import Path
import csv, hashlib, sys

BASE = Path(__file__).resolve().parents[1]
DATA = BASE / "data"
V4_DIR = DATA / "v4"

ok = True
lines = []

def chk(name, cond, detail=''):
    global ok
    ok &= bool(cond)
    status = 'PASS' if cond else 'FAIL'
    lines.append(f"- {status}: {name}" + (f" ({detail})" if detail else ''))

def rd(path):
    with open(path, encoding='utf-8', newline='') as f:
        return list(csv.DictReader(f))

def check_encoding(path):
    raw = open(path, 'rb').read()
    u = True
    try:
        raw.decode('utf-8')
    except:
        u = False
    return u and not raw.startswith(b'\xef\xbb\xbf') and b'\r' not in raw

# 1. Check all key V4 files exist and have valid encoding
v4_files = [
    V4_DIR / "v4_schedule/46_WEEK_ILLUSTRATIVE_CALENDAR.csv",
    V4_DIR / "v4_schedule/CORE_31_UNITS_BUDGETS.csv",
    V4_DIR / "v4_schedule/CORE_TASK_CROSSWALK_595_ROWS.csv",
    V4_DIR / "v4_schedule/DSA_76_PROBLEM_REGISTRY_V4.csv",
    V4_DIR / "v4_proposals/CS50X_8_HOURS_PER_WEEK_PROPOSED_ONLY.csv",
    V4_DIR / "v4_proposals/EXISTING_CORE_AMENDMENTS_REVIEW_ONLY.csv",
    V4_DIR / "v4_audits/VALIDATION.md",
    V4_DIR / "V4_PARALLEL_WEEK1_MASTER_ROADMAP.md",
    V4_DIR / "V4_FIRST_FOUR_WEEKS.md",
    V4_DIR / "V4_AUDIT_DECISIONS.md",
    V4_DIR / "V4_SAFE_MIGRATION.md",
]

for vf in v4_files:
    chk(f"{vf.name} present", vf.exists())
    if vf.suffix == '.csv' and vf.exists():
        chk(f"{vf.name} encoding (UTF-8, no BOM, LF only)", check_encoding(vf))

# 2. Check 46-Week Illustrative Calendar
calendar_path = V4_DIR / "v4_schedule/46_WEEK_ILLUSTRATIVE_CALENDAR.csv"
if calendar_path.exists():
    cal = rd(calendar_path)
    chk("Calendar has exactly 46 weeks", len(cal) == 46, f"{len(cal)} rows")
    weeks = [int(r['calendar_week']) for r in cal]
    chk("Calendar weeks contiguous 1..46", weeks == list(range(1, 47)))
    buffer_weeks = [int(r['calendar_week']) for r in cal if r['track'] == 'FLEX BUFFER']
    chk("Three flex buffer weeks at B1 (24), B2 (37), B3 (46)", buffer_weeks == [24, 37, 46], str(buffer_weeks))
    parallel_weeks = [int(r['calendar_week']) for r in cal if r['track'] == 'CS50x + Core']
    chk("23 parallel CS50x + Core overlap weeks (Weeks 1..23)", parallel_weeks == list(range(1, 24)))

# 3. Check 31 Core Competency Units
units_path = V4_DIR / "v4_schedule/CORE_31_UNITS_BUDGETS.csv"
if units_path.exists():
    units = rd(units_path)
    chk("31 core competency units C01..C31", len(units) == 31, f"{len(units)} units")
    expected_unit_codes = [f"C{i:02d}" for i in range(1, 32)]
    chk("Unit codes match C01..C31 exactly", [r['core_unit'] for r in units] == expected_unit_codes)
    chk("Every unit target_total_hours == 16 (496h total)", all(r['target_total_hours'] == '16' for r in units))

# 4. Check Core Task Crosswalk
crosswalk_path = V4_DIR / "v4_schedule/CORE_TASK_CROSSWALK_595_ROWS.csv"
core_plan_path = DATA / "core_33_weeks/plan_template.csv"
if crosswalk_path.exists() and core_plan_path.exists():
    cw = rd(crosswalk_path)
    core = rd(core_plan_path)
    chk("Crosswalk has exactly 595 rows", len(cw) == 595)
    chk("All 595 task IDs match core plan", {r['task_id'] for r in cw} == {r['task_id'] for r in core} and len({r['task_id'] for r in cw}) == 595)
    chk("All crosswalk recommended units belong to C01..C31", all(r['recommended_core_unit'] in expected_unit_codes for r in cw))

# 5. Check DSA 76 Problem Registry
dsa_path = V4_DIR / "v4_schedule/DSA_76_PROBLEM_REGISTRY_V4.csv"
if dsa_path.exists():
    dsa = rd(dsa_path)
    chk("DSA V4 has exactly 76 problems", len(dsa) == 76)
    chk("All 76 leetcode_ids are unique", len({r['leetcode_id'] for r in dsa}) == 76)
    chk("DSA problems mapped to valid C01..C31 units", all(r['v4_proposed_core_unit'] in expected_unit_codes for r in dsa))

# 6. Check CS50x 8h Target Proposal
cs50_path = DATA / "cs50x_12_weeks/plan_template.csv"
if cs50_path.exists():
    cs = rd(cs50_path)
    chk("CS50x template has 101 tasks", len(cs) == 101)
    chk("All CS50x tasks have target_hours == '8'", all(r['target_hours'] == '8' for r in cs))

res = 'PASS' if ok else 'FAIL'
rep = f"# StudyDock V4 Validation Report\n\nResult: **{res}**\n\n" + '\n'.join(lines) + '\n'
print(rep)
sys.exit(0 if ok else 1)
