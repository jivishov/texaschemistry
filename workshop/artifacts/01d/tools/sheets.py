# sheets.py <src dir> <dst dir>: every contact/zoom sheet PNG split into JPEG parts (quality 82), each at most 800 KB
import sys,os
from PIL import Image
src,dst=sys.argv[1],sys.argv[2];os.makedirs(dst,exist_ok=True)
for f in sorted(os.listdir(src)):
    if not f.endswith('.png') or not (f.startswith('contact') or f.startswith('zoomsheet')):continue
    im=Image.open(os.path.join(src,f)).convert('RGB')
    for n in (2,3,4,5,6):
        h=-(-im.height//n);parts=[im.crop((0,i*h,im.width,min(im.height,(i+1)*h))) for i in range(n)]
        names=[os.path.join(dst,f[:-4]+f'-part{i+1}of{n}.jpg') for i in range(n)]
        for p,nm in zip(parts,names):p.save(nm,'JPEG',quality=82)
        if all(os.path.getsize(nm)<=800*1024 for nm in names):
            for nm in names:print(os.path.basename(nm),os.path.getsize(nm))
            break
        for nm in names:os.remove(nm)
