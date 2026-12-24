# R1 grep: any sentence (or line) with "metal"/"metals" as a whole word together with germanium, Ge or eka-silicon.
import re,sys,html
K='/home/user/texaschemistry/tools/slides-kit/parts/lessons/3-1/'
files=[K+f for f in ['gen_slides.py','slides.html','sims.html','facts.js','chem.js','zoomchecks.js','scratch-check.js','gen_scratch.py','css.css']]+['/home/user/texaschemistry/unit3/slides-3-1.html']
if len(sys.argv)>1: files=sys.argv[1:]
MET=re.compile(r'\bmetals?\b',re.I); GE=re.compile(r'germanium|eka-silicon|\bGe\b',re.I)
GE_CS=re.compile(r'germanium|eka-silicon|\bGe\b')
n=0
for f in files:
    try: lines=open(f,encoding='utf-8').read().split('\n')
    except FileNotFoundError: continue
    for i,l in enumerate(lines,1):
        if not MET.search(l): continue
        t=html.unescape(re.sub(r'[<>]','\n',l))
        segs=re.split(r'(?<=[.!?])\s+|(?<=[.!?])["\']|\\n|\n',t)
        for s in segs:
            if MET.search(s) and (re.search(r'germanium|eka-silicon',s,re.I) or re.search(r'\bGe\b',s)):
                n+=1;print(f'{f.replace("/home/user/texaschemistry/","")}:{i}: {s.strip()[:300]}')
print('hits',n)
