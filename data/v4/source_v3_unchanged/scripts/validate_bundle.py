from pathlib import Path
import csv, re, sys, collections
ROOT=Path(__file__).resolve().parents[1]
def load(p):
 b=p.read_bytes();assert not b.startswith(bytes([239,187,191])),f'BOM: {p}'
 with p.open(encoding='utf-8',newline='') as f:
  d=csv.DictReader(f);return d.fieldnames,list(d)

afields,cs=load(ROOT/'cs50x_12_weeks/plan_template.csv')
bfields,core=load(ROOT/'core_33_weeks/plan_template.csv')
cfields,orig=load(ROOT/'core_33_weeks/ORIGINAL_557_TASKS.csv')
assert afields==bfields==cfields
assert len({r['week_id'] for r in cs})==12
assert {int(r['week_number']) for r in cs}==set(range(1,13))
assert len(orig)==557
assert len(core)==595 and len(cs)==101
assert {a['task_id'] for a in orig}=={b['task_id'] for b in core[:557]}
for old,new in zip(orig,core[:557]):
 assert old['task_id']==new['task_id']
 assert all(old[k]==new[k] for k in old if k not in {'description','dsa_target_count'}), new['task_id']
 if old['dsa_target_count']!=new['dsa_target_count']:
  assert old['dsa_target_count']=='' and new['dsa_target_count']=='2' and new['category']=='dsa' 
assert len({r['task_id'] for r in cs+core})==len(cs)+len(core)
assert {r['plan_slug'] for r in cs}=={'cs50x-2026-foundation-12-week'}
assert {r['plan_slug'] for r in core}=={'product-engineer-33-week'}
assert all(r['required']=='false' for r in core[557:])
for p in ROOT.rglob('*.csv'):
 if p.name.startswith('ORIGINAL_'): continue
 f,rs=load(p)
 if 'required' in f:assert {r['required'] for r in rs}<={'true','false'}
 if 'initial_checked' in f:assert {r['initial_checked'] for r in rs}<={'true','false'}
_,catalog=load(ROOT/'audits/full_video_catalog.csv')
paths={r['relative_path'].lstrip('./') for r in catalog}
paths.update({p[:-4] for p in list(paths) if p.lower().endswith('.mp4.mp4')})
rx=re.compile(r'Local inventory-listed file:\s*\.?/([^|\n]+?\.(?:mp4|mkv|webm|mov))',re.I)
missing=[]
for r in core:
 m=rx.search(r['description'])
 if m and m.group(1).strip() not in paths:missing.append((r['task_id'],m.group(1)))
assert not missing,f'{len(missing)} unresolved media paths: {missing[:2]}'
_,csg=load(ROOT/'cs50x_12_weeks/courses_template.csv')
_,corg=load(ROOT/'core_33_weeks/ORIGINAL_18_COURSES.csv')
_,cnew=load(ROOT/'core_33_weeks/courses_template.csv')
assert cnew[:18]==corg
assert len(csg)==1
assert len({r['course_id'] for r in csg+cnew})==len(csg+cnew)
assert len({r['week_id'] for r in core})==33
print('PASS: 12 CS50 weeks; 33 core weeks; original IDs and required flags unchanged; descriptions enhanced; no BOM; no media mismatches; separate safe plan slugs')
print(f'CS50x tasks: {len(cs)} | core tasks: {len(core)} = 557 original + {len(core)-557} optional | course goals: {len(cnew)} core + {len(csg)} CS50x')
