import sys; sys.dont_write_bytecode=True; sys.path.insert(0,__import__('os').path.dirname(__file__))
from geo import *
OO=280
def waterO(O,bis,sp): # H's around direction bis
    b=norm(bis); s=norm(sub(sp,mul(b,dot(sp,b)))); return [O]+[add(O,add(mul(b,OH*math.cos(A/2)),mul(s,q*OH*math.sin(A/2)))) for q in(1,-1)]
def waterH(O,h,sp): # one O-H along h
    h=norm(h); s=norm(sub(sp,mul(h,dot(sp,h)))); return [O,add(O,mul(h,OH)),add(O,add(mul(h,OH*math.cos(A)),mul(s,OH*math.sin(A))))]
C=waterO([0,0,0],[0,1,0],[1,0,0])
lp=[[0,-.5774,.8165],[0,-.5774,-.8165]]
def rnd(sp,d):
    d=norm(d); a=norm(cross(d,[.31,.77,.55])); b=cross(d,a); return add(mul(a,math.cos(sp)),mul(b,math.sin(sp)))
def ice(sp):
    m=[C]
    for i in(0,1):
        u=norm(C[i+1]); O=mul(u,OO); m.append(waterO(O,u,rnd(sp[i],u)))
    for i in(0,1):
        l=lp[i]; O=mul(l,OO); m.append(waterH(O,mul(l,-1),rnd(sp[i+2],l)))
    return m
def ds_of(m,f,rO,rH):
    F,R,U=view(f); out=[]
    for i,w in enumerate(m):
        for k,p in enumerate(w):
            q=proj(p,F,R,U); out.append((*q,rO if k==0 else rH,f'm{i}{"OHh"[k]}'))
    return out
random.seed(int(sys.argv[1])); best=(-1,); T=.5
def sc(f,sp):
    ds=ds_of(ice(sp),f,48,34); h=max(d[1]+d[3] for d in ds)-min(d[1]-d[3] for d in ds)
    # nonbonded gap
    g=min(math.hypot(a[0]-b[0],a[1]-b[1])-a[3]-b[3] for a,b in itertools.combinations(ds,2) if a[4][:2]!=b[4][:2])
    return min(a for a,n in vis(ds))+min(0,g)/200-max(0,h-700)/500,ds,h,g
for t in range(1500):
    if t<300: f=norm([random.gauss(0,1) for _ in range(3)]); sp=[random.uniform(0,6.283) for _ in range(4)]
    else: f=norm([x+random.gauss(0,.12*T+.01) for x in best[1]]); sp=[a+(random.gauss(0,.8*T+.05) if random.random()<.5 else 0) for a in best[2]]; T*=.998
    s,ds,h,g=sc(f,sp)
    if s>=best[0]: best=(s,f,sp,ds,h,g)
s,f,sp,ds,h,g=best; w=max(d[0]+d[3] for d in ds)-min(d[0]-d[3] for d in ds)
print('ice score',round(s,2),'min vis',round(min(a for a,n in vis(ds)),2),'view',[round(x,3) for x in f],'spins',[round(x%6.283,2) for x in sp],'ext',round(w),round(h),'gap',round(g),'k@580',round(580/h,3),'H px',round(68*580/h))
