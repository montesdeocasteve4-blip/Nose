import json,sys
for l in open(sys.argv[1]):
    if l.startswith('{'):
        r=json.loads(l); print(r['id'],'won' if r['won'] else 'NO',r.get('err','')[:80],'lv',r['lvStart'],'->',r['lvEnd'],'muertes',r['deaths'],'ayudas',[(h['from'],h['to']) for h in r['helps']])
    else: print(l[:200])
