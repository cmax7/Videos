"""Sonido del expreso: vapor que sigue la velocidad del tren, silbato, frenos, pasos, musica de misterio y voz. Uso: python3 engine/expreso/audio.py out/expreso.wav"""
import json, os, subprocess, sys, numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
A=os.path.dirname(os.path.abspath(__file__)); q=json.loads(subprocess.check_output(['node','--input-type=module','-e',f"import*as p from '{A}/plan.mjs';const v=[],d=[];for(let i=0;i<=p.DUR*200;i++){{v.push(p.vel(i/200));d.push(p.D(i/200))}}console.log(JSON.stringify({{...p,v,d}}))"]))
R=48000; DU=q['DUR']; N=int(DU*R); rng=np.random.default_rng(7); M=np.zeros((N+4*R,2)); F=M.copy(); L=M.copy(); T=lambda d:np.arange(int(d*R))/R; P=lambda m:440*2**((m-69)/12)
def put(b,x,t,g=1,pan=0): i=int(max(0,t)*R); pan=max(-.9,min(.9,pan)); x=np.stack([x*np.sqrt(1-pan),x*np.sqrt(1+pan)],1); x=x[:len(b)-i]; b[i:i+len(x)]+=x*g
def ru(d,a,b): x=sg.sosfilt(sg.butter(2,[a/(R/2),b/(R/2)],'band',output='sos'),rng.normal(size=int(d*R))); return x/abs(x).max()
def pizz(m,d=.6): t=T(d); f=P(m); x=sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(5+3.5*k))/k**1.15 for k in range(1,8)); return x*np.minimum(1,t*600)*np.minimum(1,(d-t)*40)
def camp(m,d=1.2,k=4): t=T(d); f=P(m); return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t)+.12*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*9))*np.exp(-t*k)*np.minimum(1,t*400)*np.minimum(1,(d-t)*30)
def bum(f=60,d=.7): t=T(d); return np.sin(2*np.pi*(f*t+f*.02*(1-np.exp(-t*18))))*np.exp(-t*6)+.3*ru(d,80,1400)*np.exp(-t*18)
def paso(): t=T(.10); return .7*np.sin(2*np.pi*150*t)*np.exp(-t*50)+.5*ru(.10,500,2600)*np.exp(-t*70)
def toc(f=230): t=T(.14); return np.sin(2*np.pi*(f*t+1.4*(1-np.exp(-t*60))))*np.exp(-t*34)+.4*ru(.14,900,4200)*np.exp(-t*70)
def aire(d,a=400,b=5000): return ru(d,a,b)*np.sin(np.pi*np.linspace(0,1,int(d*R)))**2
def cuerda(m,d,at=.5): t=T(d); f=P(m); x=sum(np.sin(2*np.pi*f*k*t*(1+e)+k+2*e*900+.25*np.sin(2*np.pi*5.1*t+k))/k**1.5 for k in range(1,9) for e in(-.0015,.0015)); return x*np.minimum(1,t/at)*np.minimum(1,(d-t)/.5)*.5
# ---- musica: vals de misterio, pizzicato y celesta (la menor), 3 tiempos
be=.40; AC=[(45,(60,64)),(45,(60,64)),(41,(57,60)),(41,(57,60)),(38,(57,62)),(38,(57,65)),(40,(56,62)),(40,(56,64))]; ME=[76,None,75,76,None,72,69,None,72,77,None,76,74,None,73,74,None,77,76,None,74,71,None,68]
for k in range(int(DU/be)+1):
    c,s=divmod(k,3); ba,ar=AC[c%8]; t=k*be; j=t>q['YA']
    if s==0: put(M,pizz(ba,.9),t,.34); put(M,cuerda(ba+12,be*3+.4),t,.035,-.3); put(M,cuerda(ar[1],be*3+.4),t,.026,.3)
    else: [put(M,pizz(n,.4),t,.10,(-.25,.25)[i]) for i,n in enumerate(ar)]
    m=ME[k%24]
    if m and not 6.6<t<7.95: put(M,camp(m+(0 if j else 0),1.3,3.6),t,.085,.35*(-1)**k)
# ---- el tren: bocanadas segun lo recorrido, ruedas y viento
v=np.array(q['v']); d=np.array(q['d']); tt=np.arange(len(v))/200; paso_=np.floor((d-d[0])/1.9)
for i in np.flatnonzero(np.diff(paso_)>0):
    s=abs(v[i])/30; put(F,ru(.20,180,2600)*np.exp(-T(.20)*(16+14*s)),tt[i],.15+.05*(1-s),-.1); put(F,bum(62,.18),tt[i],.13)
clac=np.floor((d-d[0])/12.5)
for i in np.flatnonzero(np.diff(clac)>0): [put(F,toc(150),tt[i]+e,.22) for e in(0,.07)]
vi=np.interp(np.arange(N)/R,tt,abs(v))/36; vw=sg.sosfilt(sg.butter(2,[120/(R/2),900/(R/2)],'band',output='sos'),rng.normal(size=N)); F[:N]+=(vw/abs(vw).max()*vi**1.3*.34)[:,None]
def silbato(t0,d=.9,g=.13): t=T(d); e=np.minimum(1,t*14)*np.minimum(1,(d-t)*5); x=sum(np.sin(2*np.pi*P(m)*(1-.03*np.exp(-t*9))*t+.12*np.sin(2*np.pi*6*t)) for m in(69,72,75,78))/4+.10*ru(d,1500,6000); put(F,x*e,t0,g)
def vapor(t0,d=1.3,g=.26): put(F,ru(d,1200,9000)*np.minimum(1,T(d)*30)*np.exp(-T(d)*3),t0,g)
for k,l in enumerate(q['LLEGA']):   # frenos, golpe y vapor
    dd=1.0; t=T(dd); fr=2350-500*(t/dd); x=np.sin(2*np.pi*np.cumsum(fr)/R+2.5*np.sin(2*np.pi*31*t))*.5+ru(dd,1800,5200)*.6; put(F,x*np.minimum(1,t*5)*np.minimum(1,(dd-t)*9),l-dd,.055); put(F,bum(46,.9),l,.55); put(F,toc(95),l,.4); vapor(l)
    put(F,ru(.30,300,2200)*np.sin(np.pi*T(.30)/.30),l+.03,.12); put(F,toc(180),l+.33,.30)
for s in q['SALE']: put(F,ru(.30,300,2200)*np.sin(np.pi*T(.30)/.30),s-.38,.10); put(F,toc(150),s-.05,.32); vapor(s,1.1,.22)
silbato(q['YA']+.02,1.15,.17); put(F,bum(42,1.3),q['YA'],.9); vapor(q['YA'],1.5,.30); silbato(q['SALE'][1]+.05,.5,.07); silbato(q['SALE'][2]+.05,.5,.07); silbato(.02,.5,.05)
for m,g in((64,.10),(69,.12),(76,.13)): put(F,camp(m,1.8,2.4),q['YA']+.03,g)
# ---- pasajeros: pasos y una campanita distinta si sube o baja
for k,tp,tc,_,_ in q['GENTE']:
    for i in range(9): put(F,paso(),tc+(-1.5 if tp>0 else 0)+i*.27,.13,.3*tp)
    put(F,camp(88 if tp>0 else 81,.9,6),tc,.10,-.4*tp); put(F,camp(93 if tp>0 else 76,.9,6),tc+.09,.09,-.4*tp)
for i in range(2,8): put(F,toc(520 if i%2 else 430),i*.5+3.4 if False else 6.9+i*.15,.07)   # tic tac del reloj en "Listo"
for t in(3.70,4.62,5.76): put(F,aire(.24,600,5000),t-.10,.12)
for n_,s in q['VOZ']:
    r,x=wf.read(f'{A}/../../voces/Achird/expreso-{n_}.wav'); x=sg.resample_poly(x.astype(float)/32768,R//r,1); x=x/np.sqrt((x[abs(x)>.02]**2).mean())*.19; k=int(.012*R); x[:k]*=np.linspace(0,1,k); x[-k:]*=np.linspace(1,0,k); put(L,np.tanh(x*1.15),s); print(n_,round(s,2),round(s+len(x)/R,2))
M,F,L=(b[:N] for b in(M,F,L)); e=sg.sosfiltfilt(sg.butter(1,6/(R/2),output='sos'),abs(L[:,0])); du=(1-.55*np.clip(e/.05,0,1))[:,None]; b=M*.95*du+F*.85*(1-.50*(1-du)/.55); fi=np.minimum(1,(DU-np.arange(N)/R)/.5)[:,None]; b*=fi
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9); w=e>.05; print('voz sobre el resto:',round(rms(L[w])-rms(b[w]),1),'dB; musica sola',round(rms(M),1),'efectos',round(rms(F),1))
x=np.tanh((b+L)*1.15); x*=.84/abs(x).max(); wf.write(sys.argv[1],R,(x*32767).astype('i2'))
