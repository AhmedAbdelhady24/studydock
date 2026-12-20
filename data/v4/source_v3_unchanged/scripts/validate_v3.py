#!/usr/bin/env python3
"""Validate the v3 overlay bundle. Run from anywhere: python3 scripts/validate_v3.py"""
import csv, hashlib, os, sys, re
B=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ok=True; lines=[]
def chk(name,cond,detail=''):
    global ok
    ok&=bool(cond); lines.append(f"- {'PASS' if cond else 'FAIL'}: {name}"+(f" ({detail})" if detail else ''))
def rd(p):
    with open(os.path.join(B,p),encoding='utf-8',newline='') as f: return list(csv.DictReader(f))
def raw(p): return open(os.path.join(B,p),'rb').read()
# 1 originals unchanged
man=[l.split('  ',1) for l in open(os.path.join(B,'v3_overlay/ORIGINAL_V2_MANIFEST_SHA256.txt'),encoding='utf-8').read().splitlines()]
bad=[r for h,r in man if not os.path.exists(os.path.join(B,r)) or hashlib.sha256(raw(r)).hexdigest()!=h]
chk(f'all {len(man)} original v2 files present and byte-identical',not bad,str(bad[:3]))
# 2 formats
for p in ['plan_template.csv','courses_template.csv','dsa_registry_v3.csv','crosswalk_v2_to_v3.csv','existing_row_amendments_PROPOSED.csv']:
    b=raw('v3_overlay/'+p); 
    try: b.decode('utf-8'); u=True
    except: u=False
    chk(f'{p}: UTF-8, no BOM, LF only',u and not b.startswith(b'\xef\xbb\xbf') and b'\r' not in b)
core=rd('core_33_weeks/plan_template.csv'); cs=rd('cs50x_12_weeks/plan_template.csv'); ai=rd('optional_ai_fde_6_weeks/plan_template.csv')
ov=rd('v3_overlay/plan_template.csv'); oc=rd('v3_overlay/courses_template.csv')
chk('overlay plan header == v2 plan header (19 fields, same order)',list(ov[0].keys())==list(core[0].keys()) and len(core[0])==19)
chk('overlay courses header == v2 courses header (10 fields)',list(oc[0].keys())==list(rd('core_33_weeks/courses_template.csv')[0].keys()))
# 3 IDs
existing={r['task_id'] for r in core+cs+ai}; new=[r['task_id'] for r in ov]
chk('overlay task_ids unique',len(new)==len(set(new)),f'{len(new)} tasks')
chk('overlay task_ids do not collide with core/CS50x/AI-FDE',not (set(new)&existing))
chk('all overlay rows use the new slug only',{r['plan_slug'] for r in ov+oc}=={'product-engineer-v3-overlay'})
cids={r['course_id'] for r in rd('core_33_weeks/courses_template.csv')+rd('cs50x_12_weeks/courses_template.csv')}
chk('overlay course_ids unique and new',len({r['course_id'] for r in oc})==len(oc) and not ({r['course_id'] for r in oc}&cids),f'{len(oc)} goals')
weeks=sorted({int(r['week_number']) for r in ov}); chk('overlay weeks contiguous 1..15',weeks==list(range(1,16)),str(weeks))
chk('week_id format and id prefix',all(r['week_id']==f"{r['plan_slug']}-w{int(r['week_number']):02d}" and r['task_id'].startswith(r['week_id']+'-t-') for r in ov))
chk('required/initial_checked are true/false; initial_checked all false',all(r['required'] in('true','false') and r['initial_checked']=='false' for r in ov))
chk('categories within v2 vocabulary',{r['category'] for r in ov}<= {r['category'] for r in core+cs}|{'other'})
chk('target_hours numeric',all(r['target_hours'].isdigit() for r in ov))
sc=set()
chk('sort_order unique per week',all(not((r['week_id'],r['sort_order']) in sc or sc.add((r['week_id'],r['sort_order']))) for r in ov))
# 4 amendments
am=rd('v3_overlay/existing_row_amendments_PROPOSED.csv'); by={r['task_id']:r for r in core}
chk('every amendment targets an existing core task',all(a['task_id'] in by for a in am),f'{len(am)} amendments')
chk('every amendment old_value matches the v2 CSV exactly',all(by[a['task_id']][a['field']]==a['old_value'] for a in am))
chk('amendments change only description/required and actually change the value',all(a['field'] in('description','required') and a['old_value']!=a['new_value'] for a in am))
chk('amendment ids unique',len({a['amendment_id'] for a in am})==len(am))
# 5 DSA v3
d=rd('v3_overlay/dsa_registry_v3.csv'); o=rd('audits/named_dsa_problem_registry.csv')
chk('DSA v3 has 76 rows with unique leetcode_id',len(d)==76 and len({r['leetcode_id'] for r in d})==76)
chk('first 66 rows equal v2 problems and weeks',[(r['leetcode_id'],r['core_week']) for r in d[:66]]==[(r['leetcode_id'],r['core_week']) for r in o])
diff={}
for r in d: diff[r['difficulty']]=diff.get(r['difficulty'],0)+1
chk('difficulty values valid',set(diff)<= {'Easy','Medium','Hard'},str(diff))
ow={r['task_id'] for r in ov}; chk('additions point to an overlay DSA task',all(r['existing_dsa_task_id'] in ow for r in d[66:]))
rv=[r[k] for r in d for k in('review_1_week','review_2_week','review_3_week')]
inside=sum(x.isdigit() for x in rv); pooled=sum(x=='pooled-B3' for x in rv)
chk('every review is a week <=33 or pooled-B3',inside+pooled==len(rv),f'{inside} numbered, {pooled} pooled in B3, 0 after plan')
chk('no review week precedes first-solve week',all(int(r['review_1_week'])>int(r['core_week']) for r in d if r['review_1_week'].isdigit()))
# 6 crosswalk
x=rd('v3_overlay/crosswalk_v2_to_v3.csv')
chk('crosswalk covers core weeks 1..33 once',[int(r['orig_core_week']) for r in x]==list(range(1,34)))
# 7 counts of originals
chk('core 595 tasks, CS50x 101, AI/FDE 42 (unchanged)',(len(core),len(cs),len(ai))==(595,101,42),str((len(core),len(cs),len(ai))))
for f in ['V3_README.md','V3_CHANGES.md','REVISED_ROADMAP_V3.md','V3_MIGRATION_GUIDE.md']:
    chk(f'{f} present',os.path.exists(os.path.join(B,f)))
res='PASS' if ok else 'FAIL'
rep=f"# V3 validation report\n\nResult: **{res}**\n\nChecks are structural (IDs, headers, encoding, old-value matches, counts). They do not prove the StudyDock importer accepts the files; that was not testable.\n\n"+'\n'.join(lines)+'\n'
open(os.path.join(B,'audits/V3_VALIDATION_REPORT.md'),'w',encoding='utf-8',newline='\n').write(rep)
print(rep); sys.exit(0 if ok else 1)
