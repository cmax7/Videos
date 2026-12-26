"""Sonido de la muestra del mapache: musica de puntillas, pasitos, interruptor y alarma (sin voz). Uso: python3 engine/mapache/audio-muestra.py out/mapache.wav"""
import json, os, subprocess, sys, numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
A=os.path.dirname(os.path.abspath(__file__)); q=json.loads(subprocess.check_output(['node','--input-type=module','-e',f"import*as p from '{A}/plan.mjs';console.log(JSON.stringify(p))"]))
R=48000; D=q['DUR']; N=int(D*R); rng=np.random.default_rng(5); M=np.zeros((N+4*R,2)); F=M.copy(); T=lambda d:np.arange(int(d*R))/R; P=lambda m:440*2**((m-69)/12)
def put(b,x,t,g=1,pan=0): i=int(max(0,t)*R); x=np.stack([x*np.sqrt(1-pan),x*np.sqrt(1+pan)],1); x=x[:len(b)-i]; b[i:i+len(x)]+=x*g
def ru(d,a,b): x=sg.sosfilt(sg.butter(2,[a/(R/2),b/(R/2)],'band',output='sos'),rng.normal(size=int(d*R))); return x/abs(x).max()
def pizz(m,d=.45): t=T(d); f=P(m); x=sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(7+4*k))/k**1.1 for k in range(1,8)); return x*np.minimum(1,t*700)
def camp(m,d=.8,k=6): t=T(d); f=P(m); return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*9))*np.exp(-t*k)*np.minimum(1,t*500)
def bum(f=60,d=.7): t=T(d); return np.sin(2*np.pi*(f*t+f*.02*(1-np.exp(-t*18))))*np.exp(-t*6)+.3*ru(d,80,1400)*np.exp(-t*18)
def paso(): t=T(.12); return .7*np.sin(2*np.pi*150*t)*np.exp(-t*45)+.6*ru(.12,500,3000)*np.exp(-t*60)
B=.5; mel=[69,None,72,None,76,75,76,None,69,None,72,None,74,73,74,None]; baj=[45,52,45,52,41,48,40,47]; k=0; t=0
while t<D-.05:
    al=t>=q['ALARMA']-.01; d=(B if not al else .33)/2; osc=(q['OSC1']<=t<q['LUZ1']) or q['OSC2']<=t<q['LUZ2']
    if not osc:
        if k%2==0: put(M,pizz(baj[(k//2)%8]+(12 if al else 0)),t,.26)
        m=mel[k%16]
        if m: put(M,pizz(m+(3 if al else 0),.3),t,.13,.3*(-1)**k)
        if al: put(M,ru(.05,5000,12000)*np.exp(-T(.05)*80),t,.07); k%2==0 and put(M,bum(56,.3),t,.32)
    k+=1; t+=d
for a in (.30,.46): put(F,ru(.06,1500,7000)*np.exp(-T(.06)*60),a,.25)
[put(F,pizz(m,.7),q['GIRA']+.02,.2) for m in (63,69,75)]; put(F,camp(88,.5,9),q['GIRA']+.4,.12)
for i in range(9): put(F,paso(),q['HUYE']+.12+i*.095,.34,min(.9,-.1+i*.12))
put(F,ru(.7,400,5000)*np.sin(np.pi*np.linspace(0,1,int(.7*R)))**2,q['HUYE']+.15,.18,.4)
def clic(t): put(F,ru(.05,1200,6000)*np.exp(-T(.05)*90),t,.6); put(F,bum(70,.6),t,.45)
def corre(a,b,p0,p1,n): [put(F,paso(),a+(b-a)*i/n,.30,p0+(p1-p0)*i/n) for i in range(n)]
clic(q['OSC1']); corre(q['OSC1']+.25,q['OSC1']+.98,.8,0,8); put(F,camp(93,.4,12),q['OSC1']+1.05,.12); put(F,ru(.25,500,3500)*np.sin(np.pi*np.linspace(0,1,int(.25*R))),q['OSC1']+1.0,.28); corre(q['OSC1']+1.5,q['OSC1']+2.15,0,-.8,8); clic(q['LUZ1'])
t=T(D-q['ALARMA']); f=np.where((t*2.5)%1<.5,880,660); s=np.tanh(1.6*np.sin(2*np.pi*np.cumsum(f)/R)); put(F,sg.sosfilt(sg.butter(2,3000/(R/2),output='sos'),s)*np.minimum(1,t*30),q['ALARMA'],.10); put(F,bum(50,1.2),q['ALARMA'],.6)
clic(q['OSC2']); corre(q['OSC2']+.03,q['OSC2']+.5,-.7,.7,6); clic(q['LUZ2'])
x=(M*.7+F)[:N]; e=int(.4*R); x[-e:]*=np.linspace(1,0,e)[:,None]; x=np.tanh(x*1.3); x*=.84/abs(x).max(); wf.write(sys.argv[1],R,(x*32767).astype('i2'))
