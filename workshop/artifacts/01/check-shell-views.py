# re-checks the step 01 shell views of sims.html (SHELLS, SRH 35, ION42 0.6): the visible share of every disc, the gap between
# discs of different molecules, the extent, and the px of an H disc at the scale the slide uses (k = min(0.92, 571 / height))
import sys,os,math,itertools; sys.dont_write_bytecode=True
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','00')); sys.argv=[sys.argv[0],'1']
from geo import *
def gapmin(ds): return min(math.hypot(a[0]-b[0],a[1]-b[1])-(a[3]+b[3]) for a,b in itertools.combinations(ds,2) if a[4][:2]!=b[4][:2])
for n,kind,f,sp,rI in (('Na+ shell','na',[-.534,.46,-.539],[.48,6.2,2.46,5.24,3.45,3.4],102*.6),('Cl- shell','cl',[.959,-.948,.955],[.29,.84,5.77,3.39,3.32,2.55],181*.6)):
    ds=scene(kind,f,sp,46,35,rI);v=vis(ds)
    w=max(d[0]+d[3] for d in ds)-min(d[0]-d[3] for d in ds);h=max(d[1]+d[3] for d in ds)-min(d[1]-d[3] for d in ds);k=min(.92,571/h)
    print(n,'min visible %.2f'%min(a for a,_ in v),'gap %.0f pm'%gapmin(ds),'extent %d x %d pm'%(w,h),'at %.3f px/pm: %d x %d px'%(k,w*k,h*k),'H disc %.1f px'%(2*k*35),'ion %d px'%(2*k*rI))
