# re-checks the fixed views of plan 8-1 section 4: the visible share of every disc, the extent, the px of an H disc
import sys,os; sys.path.insert(0,os.path.dirname(__file__)); sys.argv=[sys.argv[0],'1']
from geo import *
def rep(n,ds,k):
    w=max(d[0]+d[3] for d in ds)-min(d[0]-d[3] for d in ds); h=max(d[1]+d[3] for d in ds)-min(d[1]-d[3] for d in ds)
    v=vis(ds); print(n,'min visible %.2f'%min(a for a,_ in v),'extent %d x %d pm'%(w,h),'at %.2f px/pm: %d x %d px'%(k,w*k,h*k),'H disc %.1f px'%(2*k*min(d[3] for d in ds)))
rep('Na+ shell',scene('na',[-.493,.870,-.014],[5.04,1.85,2.99,3.02,3.49,.76],46,33,102*.42),.92)
rep('Cl- shell',scene('cl',[-.580,.568,.584],[5.08,2.15,4.22,.48,4.22,.80],46,33,181*.42),.92)
src=open(os.path.join(os.path.dirname(__file__),'ice.py')).read().split('random.seed')[0]; exec(src)
rep('ice',ds_of(ice([1.44,2.42,5.49,.67]),[-.717,.014,-.697],48,34),.99)
