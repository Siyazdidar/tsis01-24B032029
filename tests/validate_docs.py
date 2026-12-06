#!/usr/bin/env python3
"""Checks docs/requirements.csv and docs/tests.csv against the submission guide.
Run from the repository root:  python3 tests/validate_docs.py   (standard library only)"""
import csv, datetime, os, re, sys
errors = []
def err(m): errors.append(m)
def read(p):
    raw = open(p, 'rb').read()
    if raw.startswith(b'\xef\xbb\xbf'): err(f'{p}: has a UTF-8 BOM')
    if b'\r' in raw: err(f'{p}: has CRLF line endings')
    return list(csv.DictReader(open(p, encoding='utf-8', newline='')))
req = read('docs/requirements.csv'); tests = read('docs/tests.csv')
if list(req[0].keys()) != ['id','type','parent','text','priority','iteration']: err('requirements.csv: wrong columns')
if list(tests[0].keys()) != ['test_id','ac_id','category','steps','expected','actual','result','date','evidence','fix']: err('tests.csv: wrong columns (delimiter must be a comma)')
cnt = {t: sum(r['type'] == t for r in req) for t in ('FR','NFR','US','AC')}
for t, m in (('FR',8),('NFR',6),('US',6)):
    if cnt[t] < m: err(f'requirements.csv: {cnt[t]} {t}, need {m}')
us = [r['id'] for r in req if r['type']=='US']; ac = [r for r in req if r['type']=='AC']
for u in us:
    if not any(a['parent']==u for a in ac): err(f'{u} has no acceptance criterion')
if len({r['iteration'] for r in req}) < 2: err('fewer than 2 iterations')
if len(tests) < 12: err(f'tests.csv: {len(tests)} tests, need 12')
for a in ac:
    if not any(t['ac_id']==a['id'] for t in tests): err(f"{a['id']} has no test")
for t in tests:
    i = t['test_id']
    if not re.fullmatch(r'T-\d\d+', i): err(f'{i}: bad id')
    if t['result'] not in ('PASS','FAIL'): err(f'{i}: result must be PASS or FAIL')
    try: datetime.date.fromisoformat(t['date'])
    except ValueError: err(f"{i}: date '{t['date']}' is not YYYY-MM-DD")
    if t['result']=='PASS' and not t['evidence']: print(f'warning: {i} is PASS without an evidence path')
    if t['evidence'] and not os.path.exists(t['evidence']): err(f"{i}: evidence file {t['evidence']} not found")
print(f'{cnt}  tests={len(tests)}  errors={len(errors)}')
for e in errors: print('ERROR', e)
sys.exit(1 if errors else 0)
