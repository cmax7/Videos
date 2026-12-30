import json,re,subprocess,urllib.parse as U,os,time,statistics as S
from concurrent.futures import ThreadPoolExecutor
def get(u,l='en-US,en;q=0.9'):
    return subprocess.run(['curl','-sS','-L','-m','25','-H','Accept-Language: '+l,'-H','Cookie: CONSENT=YES+1; SOCS=CAI; PREF=hl=en','-A','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36',u],capture_output=True,text=True).stdout
def data(h):
    m=re.search(r'var ytInitialData = (\{.*?\});</script>',h,re.S); return json.loads(m[1]) if m else None
def walk(o,k):
    if isinstance(o,dict):
        for a,b in o.items():
            if a==k: yield b
            yield from walk(b,k)
    elif isinstance(o,list):
        for b in o: yield from walk(b,k)
def num(s):
    m=re.search(r'([\d.,]+)\s*(thousand|million|billion|K|M|B)?',s or '')
    if not m: return None
    return float(m[1].replace(',',''))*{'thousand':1e3,'million':1e6,'billion':1e9,'K':1e3,'M':1e6,'B':1e9,None:1}[m[2]]
