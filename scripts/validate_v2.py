#!/usr/bin/env python3
"""Validate core and CS50x CSV structure, IDs and V2 practice registries."""
from pathlib import Path
import csv,collections
BASE = Path(__file__).resolve().parents[1]
root = BASE / "data" if (BASE / "data" / "cs50x_12_weeks").exists() else BASE
audit_dir = root / "audit" if (root / "audit").exists() else root / "audits"

def read(path):
 p=audit_dir/path if (audit_dir/path).exists() else root/path
 raw=p.read_bytes();assert not raw.startswith(bytes.fromhex('efbbbf')),p;return list(csv.DictReader(p.open(encoding='utf-8',newline='')))
core=read('core_33_weeks/plan_template.csv')
cs=read('cs50x_12_weeks/plan_template.csv')
assert len(core)==595 and len(cs)==101
assert len({r['task_id'] for r in core+cs})==696
assert len({r['week_id'] for r in core})==33 and len({r['week_id'] for r in cs})==12
assert sum(int(r['dsa_target_count']) for r in core if r['category']=='dsa')==66
assert sum(r['category']=='dsa' for r in core)==33
problems=read('named_dsa_problem_registry.csv')
assert len(problems)==66 and len({r['leetcode_id'] for r in problems})==66
assert all(not r['first_solved_date'] and r['solved_independently']=='false' for r in problems)
assert len(read('weekly_debugging_drills.csv'))==45
assert len(read('weekly_design_pattern_checkpoints.csv'))==33
assert len(read('cs50x_design_checkpoints.csv'))==12
for p in root.rglob('*.csv'):assert not p.read_bytes().startswith(bytes.fromhex('efbbbf'))
print('PASS: 45-week enhancements; stable IDs; 66 distinct DSA assignments; 45 debugging drills; UTF-8 no BOM')
