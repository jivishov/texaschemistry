# counts the inside-the-borders lines of a chem.js or scratch-check.js log: lines, failing lines, failure strings (by rule)
import sys,re,json
from collections import Counter
for p in sys.argv[1:]:
    L=[l for l in open(p) if 'inside the borders' in l and re.match(r'\s+(PASS|FAIL)',l)]
    F=[l for l in L if l.strip().startswith('FAIL')]
    n=Counter();tot=0
    for l in F:
        m=re.search(r'(\[.*\])\s*$',l)
        for s in json.loads(m.group(1)):
            for part in s.split('; '):
                part=re.sub(r'^f\d+ \S+: ','',part)
                k=part.split(':')[0];n[k]+=1;tot+=1
    print(f'{p}: {len(L)} inside-the-borders lines, {len(F)} FAIL, {tot} failures ({", ".join(f"{k} {v}" for k,v in sorted(n.items()))})')
