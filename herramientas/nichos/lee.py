from base import *
def seg(t):
    p=[int(x) for x in t.split(':')]; s=0
    for x in p: s=s*60+x
    return s
def canal(i):
    f=f'c/{i}.json'
    d=data(get(f'https://www.youtube.com/channel/{i}/videos'))
    if not d: return 0
    t=json.dumps(d,ensure_ascii=False); m=re.search(r'"([\d.,]+(?: thousand| million|\s?[KMB])?) subscribers?[",]',t); V=[]
    for l in walk(d,'lockupViewModel'):
        x=json.dumps(l,ensure_ascii=False); b=re.search(r'"text": "(\d+:[\d:]+)"',x); w=re.search(r'"accessibilityLabel": "([\d.,]+(?: thousand| million| billion|\s?[KMB])?) views?"',x); a=re.search(r'"([^"]{1,25} ago)"',x)
        ti=next((q.get('content') for q in walk(l.get('metadata',{}),'title') if isinstance(q,dict)),'')
        V.append([l.get('contentId'),ti,num(w[1]) if w else None,seg(b[1]) if b else None,a and a[1]])
    md=next(walk(d,'channelMetadataRenderer'),{})
    json.dump(dict(id=i,n=md.get('title'),desc=md.get('description','')[:250],sub=num(m[1]) if m else None,V=V),open(f,'w'),ensure_ascii=False); return 1
if __name__=='__main__':
    t0=time.time(); A=[a for a in json.load(open('canales.json')) if not os.path.exists(f'c/{a}.json')]; ok=0
    with ThreadPoolExecutor(12) as p:
        for r in p.map(lambda a: canal(a) if time.time()-t0<95 else 0,A): ok+=r
    print('leidos',ok,'faltan',len(A)-ok)
