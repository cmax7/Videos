import sys,subprocess,os
from PIL import Image,ImageDraw
from concurrent.futures import ThreadPoolExecutor
o=sys.argv[1]; V=sys.argv[2:]
def b(a):
    v,k=a; f=f'im/{v}_{k}.jpg'
    if not os.path.exists(f): subprocess.run(['curl','-sS','-m','15','-o',f,f'https://i.ytimg.com/vi/{v}/{k}.jpg'])
with ThreadPoolExecutor(8) as p: list(p.map(b,[(v,k) for v in V for k in('hqdefault','hq1','hq2','hq3')]))
s=Image.new('RGB',(4*400,len(V)*225))
for y,v in enumerate(V):
    for x,k in enumerate(('hqdefault','hq1','hq2','hq3')):
        try: i=Image.open(f'im/{v}_{k}.jpg').convert('RGB'); w,h=i.size; c=int(w*9/16); i=i.crop((0,(h-c)//2,w,(h+c)//2)).resize((400,225)); s.paste(i,(x*400,y*225))
        except Exception as e: pass
s.save(o,quality=88)
