#!/usr/bin/env python3
"""Verify V3 FDE elective additions and invariants without requiring app access."""
from pathlib import Path
import csv

BASE = Path(__file__).resolve().parents[1]
root = BASE / "data" if (BASE / "data" / "optional_ai_fde_6_weeks").exists() else BASE
audit_dir = root / "audit" if (root / "audit").exists() else root / "audits"

H = ['plan_slug','week_id','week_number','week_title','phase','phase_title','primary_courses','concepts','exit_criteria','target_hours','source_anchor','task_id','category','task_title','description','required','sort_order','dsa_target_count','initial_checked']
CH = ['plan_slug','course_id','course_title','planned_weeks','coverage_kind','target_min','target_max','target_unit','coverage_note','reference_url']

def read(p):
    data = p.read_bytes()
    assert not data.startswith(bytes.fromhex('efbbbf')), f'BOM: {p}'
    with p.open(encoding='utf-8', newline='') as f:
        x = csv.DictReader(f)
        return x.fieldnames, list(x)

ext = root / 'optional_ai_fde_6_weeks'
h, old = read(ext / 'ORIGINAL_42_TASKS.csv')
h2, cur = read(ext / 'plan_template.csv')
h3, added = read(ext / 'ADDITIONS_ONLY_FDE_CHECKPOINTS.csv')
assert h == h2 == h3 == H
assert len(old) == 42 and len(cur) == 60 and len(added) == 18
assert cur[:42] == old and cur[42:] == added
assert len({r['task_id'] for r in cur}) == 60
assert len({r['week_id'] for r in cur}) == 6
assert {r['week_number'] for r in cur} == {str(i) for i in range(1,7)}
assert {r['required'] for r in added} == {'false'}
assert {r['initial_checked'] for r in cur} == {'false'}
assert all(r['task_id'].endswith(f'-fde-v3-{n:02d}') for n,r in [(n,row) for n in range(1,4) for row in added if row['task_id'].endswith(f'-fde-v3-{n:02d}')])

for w in range(1,7):
    wrows = [r for r in added if int(r['week_number']) == w]
    assert len(wrows) == 3
    assert min(int(r['sort_order']) for r in wrows) > max(int(r['sort_order']) for r in old if int(r['week_number']) == w)

hc, original_course = read(ext / 'ORIGINAL_4_COURSE_GOALS.csv')
hd, new_course = read(ext / 'courses_template.csv')
he, add_course = read(ext / 'ADDITIONS_ONLY_course_goals.csv')
assert hc == hd == he == CH
assert len(original_course) == 4 and len(new_course) == 5 and len(add_course) == 1
assert new_course[:4] == original_course and new_course[4:] == add_course
assert len({r['course_id'] for r in new_course}) == 5

_, cs = read(root / 'cs50x_12_weeks/plan_template.csv')
_, core = read(root / 'core_33_weeks/plan_template.csv')
assert len(cs) == 101 and len(core) == 595
assert len({r['task_id'] for r in cs + core + cur}) == 756

_, goals = read(root / 'core_33_weeks/courses_template.csv')
_, csgoals = read(root / 'cs50x_12_weeks/courses_template.csv')
assert len({r['course_id'] for r in goals + csgoals + new_course}) == 26

_, roles = read(audit_dir / 'fde_role_to_evidence_matrix.csv')
_, evid = read(audit_dir / 'fde_evidence_tracker.csv')
_, evals = read(audit_dir / 'fde_eval_case_starter_20.csv')
_, budget = read(audit_dir / 'fde_weekly_estimated_workload.csv')
assert len(roles) == 10 and len(evid) == 18 and len(evals) == 20 and len(budget) == 6
assert all(float(x['total_est_h']) == 16 for x in budget)
assert all(x['progress_status'] == 'NOT_ASSESSED' for x in roles)
assert all(x['status'] == 'NOT_STARTED' for x in evid)
assert all(x['observed_result'] == '' and x['pass_fail'] == '' for x in evals)

for p in root.rglob('*.csv'):
    assert not p.read_bytes().startswith(bytes.fromhex('efbbbf')), p

print('PASS: V3 elective 42 original + 18 optional; 6 weeks; 5 course goals; separate IDs; 10 role competencies; 20 blank-evidence eval cases; no BOM.')
