"""Sonido del templo: orquesta baja y tensa, agua, fuego, derrumbes y voz. Cada lado tiene su nota (izquierda re, derecha la), para que el oido tambien ayude a memorizar.
Uso: python3 engine/templo/audio.py out/templo.wav   (necesita fluidsynth, musescore-general-soundfont y mido)"""
import json,os,subprocess,sys,glob,numpy as np,scipy.signal as sg,scipy.io.wavfile as wf,mido
A=os.path.dirname(os.path.abspath(__file__)); q=json.loads(subprocess.check_output(['node','--input-type=module','-e',f"import*as p from '{A}/plan.mjs';console.log(JSON.stringify({{...p,pre:p.P1.map((_,i)=>p.PRENDE(i)),rev:p.P1.map((_,i)=>p.REV(i))}}))"]))
R=48000; D=q['DUR']; N=int(D*R); rng=np.random.default_rng(11); M=np.zeros((N+4*R,2)); F=M.copy(); L=M.copy(); T=lambda d:np.arange(int(d*R))/R; P=lambda m:440*2**((m-69)/12)
def put(b,x,t,g=1,pan=0): i=int(max(0,t)*R); pan=max(-.9,min(.9,pan)); x=np.stack([x*np.sqrt(1-pan),x*np.sqrt(1+pan)],1) if x.ndim==1 else x; x=x[:len(b)-i]; b[i:i+len(x)]+=x*g
def ru(d,a,b): x=sg.sosfilt(sg.butter(2,[a/(R/2),b/(R/2)],'band',output='sos'),rng.normal(size=int(d*R))); return x/abs(x).max()
def bum(f=50,d=.9,k=5): t=T(d); return np.sin(2*np.pi*(f*t+f*.03*(1-np.exp(-t*16))))*np.exp(-t*k)
def camp(m,d=1.6,k=3): t=T(d); f=P(m); return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*4)+.16*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*9))*np.exp(-t*k)*np.minimum(1,t*400)*np.minimum(1,(d-t)*20)
def aire(d,a=300,b=3000): return ru(d,a,b)*np.sin(np.pi*np.linspace(0,1,int(d*R)))**2
def eco(x,d=2.2,g=.35): r=ru(d,150,3500)*np.exp(-T(d)*3.0); y=sg.fftconvolve(x,r)[:len(x)+len(r)]; y=y/abs(y).max()*abs(x).max()*g; y[:len(x)]+=x; return y
def golpe_piedra(d=.12,f=170): t=T(d); return np.sin(2*np.pi*f*t)*np.exp(-t*45)+.8*ru(d,300,2600)*np.exp(-t*50)
def rocas(d,n,g=1):   # cascada de golpes irregulares que cae y se aleja
    y=np.zeros(int((d+.4)*R))
    for _ in range(n): t=d*rng.random()**1.5; x=golpe_piedra(.10+.10*rng.random(),70+220*rng.random())*(1-t/d)**1.2*(.3+.7*rng.random()); i=int(t*R); y[i:i+len(x)]+=x
    return y*g
# ---- orquesta (grabada de verdad, por partes): re menor, muy baja mientras se memoriza
SF=next(f for f in ('/usr/share/sounds/sf3/MuseScore_General_Full.sf3','/usr/share/sounds/sf3/MuseScore_General.sf3') if os.path.exists(f)); EV=[]; PR={0:48,1:44,2:116,3:108,4:77,5:52,6:58,7:43}
def nota(c,m,t,d,v): EV.append((t,1,c,m,v)); EV.append((t+d,0,c,m,0))
YA,AP,LL,OJ=q['YA'],q['APAGA'],q['LLEGA'],q['OJOS']; r0=q['rev'][0]; be=(q['rev'][1]-r0)/4
for m in(38,45,50): nota(0,m,0,2.6,74); nota(6,m,0,.9,70)
nota(5,62,.1,2.2,62); nota(5,69,.1,2.2,52)
for t,m,d,v in((.10,81,.5,60),(.62,79,.25,52),(.88,77,.9,62),(2.0,74,.4,46),(2.45,77,.4,48),(2.9,81,1.2,54)): nota(4,m,t,d,v)      # flauta de cana: el tema del templo
nota(1,50,2.0,2.4,50); nota(1,57,2.0,2.4,46); nota(7,38,2.0,2.4,60)
for m in(38,44,50): nota(1,m,q['SECAEN'],1.6,70)                     # la columna cae: tritono
nota(7,26,5.3,2.0,84); nota(1,61,5.95,1.3,52); nota(1,62,5.95,1.3,52)      # vacio
nota(2,43,YA,.6,112); nota(2,36,YA,.8,118); nota(0,38,YA,1.2,72)
for m in(38,45): nota(0,m,q['pre'][0]-.1,AP-q['pre'][0]+.2,58)            # memorizar: casi silencio
nota(5,62,AP+.35,1.8,40)
k=0
while r0-1.0+k*be/1<LL-.05:                                                    # cruce: tambor suave en cada pulso y cuerdas que suben fila a fila
    t=r0-4*be+k*be; k+=1
    if t<13.9: continue
    f=max(0,int((t-r0)/(4*be)+1e-6)+(t>=r0)); nota(2,36 if k%4==1 else 43,t,.3,54+5*f if k%4==1 else 34+5*f)
    for e in(0,.5): nota(7,38 if k%4 else 26+12,t+e*be,be*.35,44+5*f); nota(1,[50,50,52,53,55,57][min(5,f)],t+e*be,be*.4,36+4*f)
for i,r in enumerate(q['rev']): nota(0,[50,53,55,57,62][i],r,1.9,52+5*i); nota(0,[57,60,62,65,69][i],r,1.9,48+5*i); nota(2,31,r,.6,88+4*i)
for m in(50,57,62,65,69): nota(0,m,LL,.8,78)
for m in(26,38,44,50): nota(6,m,OJ,1.6,84); nota(1,m+12,OJ,1.7,70)
nota(2,31,OJ,.8,124); nota(5,56,OJ,1.6,80); nota(5,62,OJ,1.6,80)
mf=mido.MidiFile(ticks_per_beat=480); tr=mido.MidiTrack(); mf.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo',tempo=500000))
for c,p in PR.items(): tr.append(mido.Message('program_change',channel=c,program=p)); tr.append(mido.Message('control_change',channel=c,control=91,value=90))
u=0
for t,on,c,m,v in sorted(EV): w=int(max(0,t)*960); tr.append(mido.Message('note_on' if on else 'note_off',channel=c,note=m,velocity=v,time=max(0,w-u))); u=max(u,w)
mf.save('/tmp/templo.mid'); subprocess.run(['fluidsynth','-ni','-q','-g','.8','-r',str(R),'-F','/tmp/templo.wav',SF,'/tmp/templo.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
_,o=wf.read('/tmp/templo.wav'); o=o.astype(float)/32768; o=o[:len(M)]; M[:len(o)]+=o/np.sqrt((o[abs(o).max(1)>.01]**2).mean())*.075
# ---- lugar: agua lejana, viento de caverna y fuego
t=np.arange(N)/R; w=ru(D,120,900)[:N]*(.6+.4*np.sin(t*.8)); F[:N]+=np.stack([w,np.roll(w,900)],1)*.075; w=ru(D,2500,7000)[:N]; F[:N]+=np.stack([w,np.roll(w,-1500)],1)*.012
for _ in range(120): put(F,ru(.03,900,6000)*np.exp(-T(.03)*150),rng.random()*(D-.2),.05*rng.random(),rng.choice([-.6,.6]))
def derrumbe(t0,g,pan,n=38):
    put(F,ru(.16,700,8000)*np.exp(-T(.16)*28),t0,.42*g,pan); put(F,golpe_piedra(.3,85),t0+.02,.8*g,pan); put(F,eco(rocas(1.1,n),1.8,.4),t0+.10,.36*g,pan); put(F,ru(1.5,45,320)*np.exp(-T(1.5)*2.6),t0+.05,.55*g,pan)
# vuelo de entrada
put(F,aire(1.7,200,2600),0,.30); put(F,bum(41,1.6,3),.02,.6)
for i in range(5): put(F,camp(74+[0,3,5,7,12][i],1.3,3.4),q['BRILLAN']+i*.09,.075,(-1)**i*.4)
derrumbe(q['SECAEN'],1.5,-.45,60); [put(F,eco(sg.sosfilt(sg.butter(2,500/(R/2),output='sos'),golpe_piedra(.4,60)+rocas(.5,14)[:int(.4*R)]),2.6,.9),q['SECAEN']+2.05+e,.34*g,-.2) for e,g in((0,1),(.28,.45))]   # el golpe llega tarde: muy hondo
t=T(1.5); v=ru(1.5,180,900); put(F,v*np.sin(np.pi*t/1.5)**1.5,q['VACIO']-.35,.42); put(F,np.sin(2*np.pi*np.cumsum(420*np.exp(-t*1.1))/R)*np.sin(np.pi*t/1.5)**2,q['VACIO']-.3,.05)
for x in(7.28,7.66): put(F,bum(48,.3,11),x,.55); put(F,bum(44,.3,11),x+.15,.35)
put(F,bum(40,1.4,3.5),YA,.95); put(F,ru(.6,500,6000)*np.exp(-T(.6)*8),YA,.20)
NOT={0:62,1:69}
def luz(i,t0,g):   # izquierda re, derecha la: la misma nota al memorizar y al cruzar
    k=q['P1'][i]; pa=-.55 if k==0 else .55; m=NOT[k]; put(F,eco(camp(m,1.8,2.6)+.5*camp(m+12,1.8,3.6),1.6,.25),t0,.20*g,pa); put(F,golpe_piedra(.12,120),t0,.22*g,pa)
for i,p in enumerate(q['pre']): luz(i,p,1.15)
for i in range(4): put(F,golpe_piedra(.05,900)*.5,9.6+i*1.0,.10)   # reloj
put(F,aire(.55,200,2400),AP-.18,.42); put(F,bum(46,.8,6),AP,.45)
for i,r in enumerate(q['rev']):
    k=q['P1'][i]; derrumbe(r,1.15+.06*i,.5 if k==0 else -.5); luz(i,r+.02,1.25)
    for e in(1.0,.5): put(F,bum(50,.24,13),r-e,.30+.03*i); put(F,bum(46,.24,13),r-e+.15,.20+.02*i)   # latido antes de decidir
    s=r+q['SALTO'][0]; put(F,aire(.50,350,3200),s+.02,.20); put(F,golpe_piedra(.16,95),r+q['SALTO'][1]-.02,.55); put(F,bum(56,.4,10),r+q['SALTO'][1]-.02,.5)
put(F,aire(.7,350,3200),LL-.55,.24); put(F,golpe_piedra(.2,80),LL+.18,.7); put(F,aire(.6,250,1800),LL+.25,.22)
put(F,bum(34,1.6,2.2),OJ,.62); t=T(1.6); put(F,ru(1.6,35,260)*np.minimum(1,t*3),OJ,.42); put(F,eco(rocas(1.4,30),1.0,.3),OJ+.1,.20); put(F,ru(.5,700,5000)*np.exp(-T(.5)*7),OJ,.28)
for n_,s in q['VOZ']:
    r,x=wf.read(f'{A}/../../voces/Achird/templo-{n_}.wav'); x=sg.resample_poly(x.astype(float)/32768,R//r,1); x=x/np.sqrt((x[abs(x)>.02]**2).mean())*.19; k=int(.012*R); x[:k]*=np.linspace(0,1,k); x[-k:]*=np.linspace(1,0,k); put(L,np.tanh(x*1.15),s); print(n_,round(s,2),round(s+len(x)/R,2))
M,F,L=M[:N],F[:N],L[:N]; e=sg.sosfiltfilt(sg.butter(1,6/(R/2),output='sos'),abs(L[:,0])); du=(1-.60*np.clip(e/.05,0,1))[:,None]; b=M*1.0*du+F*.85*(1-.55*(1-du)/.60)
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9); v=e>.05; print('voz sobre el resto:',round(rms(L[v])-rms(b[v]),1),'dB; musica',round(rms(M),1),'efectos',round(rms(F),1))
x=np.tanh((b+L)*1.15); x*=.84/abs(x).max(); wf.write(sys.argv[1],R,(x*32767).astype('i2'))
