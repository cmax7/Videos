"""Sonido del mini reto de historia: musica calma, roce de vasos y golpes. Uso: PARTE=pregunta|respuesta python3 juegos/historia/audio.py salida.wav"""
import json, os, subprocess, sys, numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
A=os.path.dirname(os.path.abspath(__file__)); q=json.loads(subprocess.check_output(['node','--input-type=module','-e',f"import*as p from '{A}/plan.mjs';console.log(JSON.stringify({{C:p.CAMBIOS,TAPA:p.TAPA,NUMS:p.NUMS,PARA:p.PARA,ALZA:p.ALZA,SEG:p.SEG,VOZ:p.VOZ,TOTAL:p.TOTAL,...p.plan()}}))"]))
R=48000; D=q['TOTAL']; N=int(D*R); rng=np.random.default_rng(5); M=np.zeros((N+3*R,2)); F=M.copy(); T=lambda d:np.arange(int(d*R))/R; P=lambda m:440*2**((m-69)/12)
def put(b,x,t,g=1,pan=0): i=int(t*R); x=np.stack([x*np.sqrt(1-pan),x*np.sqrt(1+pan)],1); x=x[:len(b)-i]; b[i:i+len(x)]+=x*g
def ru(d,a,b): x=sg.sosfilt(sg.butter(2,[a/(R/2),b/(R/2)],'band',output='sos'),rng.normal(size=int(d*R))); return x/abs(x).max()
def camp(m,d=.6,k=9): t=T(d); f=P(m); return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t)+.12*np.sin(6*np.pi*f*t))*np.exp(-t*k)*np.minimum(1,t*400)
def bum(f=70,d=.7): t=T(d); return np.sin(2*np.pi*(f*t+f*.02*(1-np.exp(-t*18))))*np.exp(-t*6)+.3*ru(d,80,1400)*np.exp(-t*18)
def toc(): t=T(.16); return (np.sin(2*np.pi*(210*t+1.6*(1-np.exp(-t*60))))*np.exp(-t*30)+.5*ru(.16,900,4200)*np.exp(-t*60))
B=60/104; AC=[(45,(57,60,64,67)),(41,(57,60,65,69)),(48,(55,60,64,67)),(43,(55,59,62,67))]; k=0
while k*B/2<D:   # marimba suave, bajo redondo y pulso
    t0=k*B/2; b,ch=AC[(k//8)%4]; put(M,camp(ch[[0,2,1,3,2,1,3,2][k%8]]+12,.7,8),t0,.085,.35*(-1)**k)
    if k%4==0: t=T(1.0); put(M,np.tanh(1.8*np.sin(2*np.pi*P(b)*t)+.5*np.sin(4*np.pi*P(b)*t))*np.exp(-t*2.6)*np.minimum(1,t*200),t0,.17)
    if k%2==1: put(M,ru(.06,6000,12000)*np.exp(-T(.06)*70),t0,.045)
    if k%2==0: put(M,bum(58,.35),t0,.12)
    k+=1
for s in (.0,.56): put(F,toc(),s+.0,.18)
put(F,ru(.3,500,4000)*np.linspace(0,1,int(.3*R))**2,q['TAPA'],.20); put(F,toc(),q['TAPA']+.28,.75); put(F,bum(95,.4),q['TAPA']+.28,.35)
for i,c in enumerate(q['C']):
    n=int(c['d']*R); x=ru(c['d'],500,3800)*np.sin(np.pi*np.arange(n)/n)**1.4; put(F,x,c['t'],.26+.008*i,.5*np.sin(i*2.1)); put(F,toc(),c['t']+c['d']-.02,.30,.5*np.sin(i*2.1))
put(F,bum(60,.9),q['PARA'],.5)
for i in range(4): put(F,camp(76+[0,3,7,12][i],.4,12),q['NUMS']+i*.1,.17)
[put(F,camp(m,.8,6),q['NUMS']+.75,.12) for m in (81,88)]
z=q['ALZA']; put(F,ru(1.1,250,7000)*np.linspace(0,1,int(1.1*R))**2.4,z-1.1,.30)
for i in range(6): put(F,bum(80+5*i,.3),z-1.1+[0,.24,.45,.63,.79,.93][i],.26+.05*i)
put(F,bum(55,1.3),z,.8); put(F,ru(.9,900,9000)*np.exp(-T(.9)*5),z+.05,.18)
for i,m in enumerate((69,73,76,81,85)): put(F,camp(m,1.6,3),z+.05+i*.07,.17,(i-2)*.25)
for s in (.66,1.22,1.78): put(F,toc(),z+s,.25)
G=q['SEG']; [put(F,camp(m,.7,7),z+2.0+i*.08,.11) for i,m in enumerate((76,81))]; put(F,ru(.5,500,6000)*np.sin(np.pi*np.linspace(0,1,int(.5*R)))**2,G-.42,.22); put(F,toc(),G+.10,.4); put(F,ru(.75,900,7000)*np.sin(np.pi*np.linspace(0,1,int(.75*R)))**2,G+.15,.09)
put(F,ru(.05,1500,7000)*np.exp(-T(.05)*110),G+.86,.45); [put(F,camp(m,1.1,4),G+.90+i*.07,.15,.2*(i-1)) for i,m in enumerate((81,85,88,93))]; put(F,toc(),G+1.10,.3); [put(F,toc(),G+.9+.8+i*.10,.28) for i in range(4)]
L=np.zeros((N+3*R,2))
for n_,s in q['VOZ']:
    r,x=wf.read(f'{A}/../../voces/Achird/historia1-{n_}.wav'); x=sg.resample_poly(x.astype(float)/32768,R//r,1); x=x/np.sqrt((x[abs(x)>.02]**2).mean())*.19; k=int(.012*R); x[:k]*=np.linspace(0,1,k); x[-k:]*=np.linspace(1,0,k); put(L,np.tanh(x*1.15),s); print(n_,round(s,2),round(s+len(x)/R,2))
e=sg.sosfiltfilt(sg.butter(1,6/(R/2),output='sos'),abs(L[:,0])); du=(1-.62*np.clip(e/.05,0,1))[:,None]; b=M*.62*du+F*.72*(1-.45*(1-du)/.62); x=(b+L)[int(q['desde']*R):int((q['desde']+q['dur'])*R)]; e=int(.03*R); x[:e]*=np.linspace(0,1,e)[:,None]; e=int(.5*R); x[-e:]*=np.linspace(1,0,e)[:,None]; x=np.tanh(x*1.15); x*=.84/abs(x).max(); wf.write(sys.argv[1],R,(x*32767).astype('i2'))
