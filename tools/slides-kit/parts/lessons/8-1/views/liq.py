# the liquid-water stage: one neighbor of the ice scene turns away (its H no longer points at the ringed molecule); searches the
# final orientation with every disc visible, and checks the discs on the way (H directions interpolated and rescaled to 95.8 pm)
import sys,os; sys.dont_write_bytecode=True; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); sys.argv=[sys.argv[0],'1']
from geo import *
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'ice.py')).read().split('random.seed')[0]; exec(src)
V=[-.717,.014,-.697]; SP=[1.44,2.42,5.49,.67]; base=ice(SP)
def gap(ds): return min(math.hypot(a[0]-b[0],a[1]-b[1])-a[3]-b[3] for a,b in itertools.combinations(ds,2) if a[4][:2]!=b[4][:2])
def ext(ds): return max(d[0]+d[3] for d in ds)-min(d[0]-d[3] for d in ds),max(d[1]+d[3] for d in ds)-min(d[1]-d[3] for d in ds)
R=[]
for n in (3,4):
    l=lp[n-3]; O=mul(l,OO)
    for k in range(72):
        s=k*2*math.pi/72; new=waterO(O,l,rnd(s,l))
        for sw in (0,1):
            nw=[new[0],new[1+sw],new[2-sw]]; m=[list(x) for x in base]; m[n]=nw; ds=ds_of(m,V,48,34); mv=min(a for a,_ in vis(ds)); g=gap(ds)
            worst=1
            for q in (.25,.5,.75):
                P=[O]+[add(O,mul(norm(add(mul(sub(base[n][j],O),1-q),mul(sub(nw[j],O),q))),OH)) for j in (1,2)]
                m2=[list(x) for x in base]; m2[n]=P; worst=min(worst,min(a for a,_ in vis(ds_of(m2,V,48,34))))
            R.append((mv+min(0,g)/200,worst,n,round(s,3),sw,[round(x) for x in ext(ds)],round(g)))
R.sort(reverse=True); print(*[r for r in R if r[0]>.97][:0]); print(*sorted([r for r in R if r[0]>.95],key=lambda r:-r[1])[:8],sep='\n')
