# re-checks the fixed views of sims.html: the visible share of every disc, the least gap between discs of different molecules,
# the extent, and the px of an H disc at the scale the slide uses. The shells (slide 12): SHELLS, H 35 pm, O 46 pm, the ions at 0.6
# of their radii, k = min(0.92, 571 / height). The ice (slide 10): ICE at 0.99 px/pm. Run: python3 check-views.py
import sys,os,math,itertools; sys.dont_write_bytecode=True
D=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,D); sys.argv=[sys.argv[0],'1']
from geo import *
def gapmin(ds): return min(math.hypot(a[0]-b[0],a[1]-b[1])-(a[3]+b[3]) for a,b in itertools.combinations(ds,2) if a[4][:2]!=b[4][:2])
def rep(n,ds,k,rH):
    w=max(d[0]+d[3] for d in ds)-min(d[0]-d[3] for d in ds);h=max(d[1]+d[3] for d in ds)-min(d[1]-d[3] for d in ds);k=k or min(.92,571/h)
    print(n,'min visible %.2f'%min(a for a,_ in vis(ds)),'extent %d x %d pm'%(w,h),'at %.3f px/pm: %d x %d px'%(k,w*k,h*k),'H disc %.1f px'%(2*k*rH))
for n,kind,f,sp,rI in (('Na+ shell','na',[-.534,.46,-.539],[.48,6.2,2.46,5.24,3.45,3.4],102*.6),('Cl- shell','cl',[.959,-.948,.955],[.29,.84,5.77,3.39,3.32,2.55],181*.6)):
    ds=scene(kind,f,sp,46,35,rI);rep(n,ds,None,35);print('   least gap between molecules %.0f pm'%gapmin(ds))
src=open(os.path.join(D,'ice.py')).read().split('random.seed')[0]; exec(src)
rep('ice',ds_of(ice([1.44,2.42,5.49,.67]),[-.717,.014,-.697],48,34),.99,34)
