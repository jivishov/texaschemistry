import math, itertools, random
A=math.radians(104.5); OH=95.8
def sub(a,b):return [a[i]-b[i] for i in range(3)]
def add(a,b):return [a[i]+b[i] for i in range(3)]
def mul(a,k):return [x*k for x in a]
def dot(a,b):return sum(a[i]*b[i] for i in range(3))
def cross(a,b):return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
def norm(a):
    l=math.sqrt(dot(a,a)); return [x/l for x in a]
AX=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]
def cation(d,sp,D=243):  # O inward; H outward; sp in-plane dir
    d=norm(d); s=norm(sub(sp,mul(d,dot(sp,d)))); O=mul(d,D)
    return [O]+[add(O,add(mul(d,OH*math.cos(A/2)),mul(s,q*OH*math.sin(A/2)))) for q in(1,-1)]
def anion(d,sp,DH=225):
    d=norm(d); s=norm(sub(sp,mul(d,dot(sp,d)))); O=mul(d,DH+OH); H1=mul(d,DH)
    # second H at 104.5 from O->H1 (=-d)
    H2=add(O,add(mul(d,-OH*math.cos(A)),mul(s,OH*math.sin(A)))); return [O,H1,H2]
def proj(p,f,r,u):return (dot(p,r),dot(p,u),dot(p,f))
def view(f,up=[0,1,0],roll=0):
    f=norm(f); r=norm(cross(up,f)); u=cross(f,r)
    c,s=math.cos(roll),math.sin(roll)
    return f,add(mul(r,c),mul(u,s)),add(mul(u,c),mul(r,-s))
def vis(discs):
    out=[]
    for i,(x,y,z,R,n) in enumerate(discs):
        ok=t=0
        for a in range(-12,13):
            for b in range(-12,13):
                if a*a+b*b>144: continue
                t+=1; X,Y=x+a/12*R*.98,y+b/12*R*.98
                if not any(j!=i and q[2]>z and (X-q[0])**2+(Y-q[1])**2<q[3]**2 for j,q in enumerate(discs)): ok+=1
        out.append((ok/t,n))
    return out
def scene(kind,f,spins,rO,rH,rI):
    F,R,U=view(f); ds=[(0,0,0,rI,'ion')]
    for i,d in enumerate(AX):
        sp=AX[(i+2)%6]; o=AX[(i+4)%6]
        s=add(mul(sp,math.cos(spins[i])),mul(o,math.sin(spins[i])))
        w=cation(d,s) if kind=='na' else anion(d,s)
        for k,p in enumerate(w): 
            q=proj(p,F,R,U); ds.append((q[0],q[1],q[2],rO if k==0 else rH,f'w{i}{"OHh"[k]}'))
    return ds
if __name__=='__main__':
    random.seed(4)
    for kind,rI in(('na',102*.42),('cl',181*.42)):
        best=None
        for t in range(700):
            f=[1+random.uniform(-.35,.35) for _ in range(3)]
            sp=[random.uniform(0,2*math.pi) for _ in range(6)]
            ds=scene(kind,f,sp,44,37,rI); v=vis(ds) if False else None
            # quick metric: min over pairs of distance minus occlusion for non-bonded
            m=min((math.hypot(a[0]-b[0],a[1]-b[1])-(a[3]+b[3])*.72) for a,b in itertools.combinations(ds,2) if a[4][:2]!=b[4][:2])
            if best is None or m>best[0]: best=(m,f,sp,ds)
        ds=best[3]; v=vis(ds)
        w=max(d[0]+d[3] for d in ds)-min(d[0]-d[3] for d in ds); h=max(d[1]+d[3] for d in ds)-min(d[1]-d[3] for d in ds)
        print(kind,'metric',round(best[0]),'extent pm',round(w),round(h),'view',[round(x,2) for x in best[1]],'min vis',sorted((round(a,2),n) for a,n in v)[:5],'px/pm for 640x560',round(min(640/w,560/h),3),'H disc px',round(2*37*min(640/w,560/h)))
