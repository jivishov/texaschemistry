# searches a fixed view of one hydration shell (python3 shells.py na|cl <seed>): the least visible share of any disc, maximized
import sys; sys.dont_write_bytecode=True; sys.path.insert(0,__import__('os').path.dirname(__file__))
from geo import *
def score(kind,f,sp,rO,rH,rI):
    ds=scene(kind,f,sp,rO,rH,rI); return min(a for a,n in vis(ds)),ds
random.seed(int(sys.argv[2])); kind=sys.argv[1]; rO,rH=46,35; rI={'na':102,'cl':181}[kind]*.6
best=(-1,)
for t in range(300):
    f=norm([random.gauss(0,1) for _ in range(3)]); sp=[random.uniform(0,6.283) for _ in range(6)]
    s,ds=score(kind,f,sp,rO,rH,rI)
    if s>best[0]: best=(s,f,sp,ds)
T=.5
for t in range(900):
    f=norm([x+random.gauss(0,.12*T+.01) for x in best[1]]); sp=[a+(random.gauss(0,.8*T+.05) if random.random()<.4 else 0) for a in best[2]]
    s,ds=score(kind,f,sp,rO,rH,rI); T*=.9985
    if s>=best[0]: best=(s,f,sp,ds)
s,f,sp,ds=best
w=max(d[0]+d[3] for d in ds)-min(d[0]-d[3] for d in ds); h=max(d[1]+d[3] for d in ds)-min(d[1]-d[3] for d in ds)
print(kind,'min visible',round(s,2),'view',[round(x,3) for x in f],'spins',[round(x%6.283,2) for x in sp],'extent',round(w),round(h),'k at 560 px high',round(560/h,3),'H px',round(65*560/h))
