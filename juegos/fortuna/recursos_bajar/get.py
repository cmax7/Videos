import json,sys,urllib.request,os
from concurrent.futures import ThreadPoolExecutor
def q(u):return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'asset-fetch/1.0'}),timeout=90).read()
def th(k):
    p=f'ph/th_{k}.jpg'
    if not os.path.exists(p): open(p,'wb').write(q(f'https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/{k}.jpg'))
def thumb(k):
    p=f'ph/{k}.jpg'
    try:
        if not os.path.exists(p):
            import io;from PIL import Image
            d=json.loads(q('https://api.polyhaven.com/files/'+k)); im=Image.open(io.BytesIO(q(d['tonemapped']['url'])));im.thumbnail((1000,500));im.convert('RGB').save(p,quality=85)
    except Exception as e: print(k,e)
if __name__=='__main__':
    K=sys.argv[2:]; ThreadPoolExecutor(8).map(thumb,K).__class__; list(ThreadPoolExecutor(8).map(thumb,K))
    from PIL import Image,ImageDraw
    n=len(K);S=Image.new('RGB',(4*480,-(-n//4)*240))
    for i,k in enumerate(K):
        if os.path.exists(f'ph/{k}.jpg'):
            S.paste(Image.open(f'ph/{k}.jpg').resize((480,240)),(i%4*480,i//4*240));ImageDraw.Draw(S).text((5,3),k,fill='yellow',stroke_width=2,stroke_fill='black')
    S.save(sys.argv[1],quality=85)
