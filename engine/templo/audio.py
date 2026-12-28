"""Sonido del templo: orquesta baja y tensa, agua, fuego, derrumbes y voz. Cada lado tiene su nota (izquierda re, derecha la), para que el oido tambien ayude a memorizar.
Uso: python3 engine/templo/audio.py out/templo.wav   (necesita fluidsynth, musescore-general-soundfont y mido)"""
import json,os,subprocess,sys,glob,numpy as np,scipy.signal as sg,scipy.io.wavfile as wf,mido
A=os.path.dirname(os.path.abspath(__file__)); q=json.loads(subprocess.check_output(['node','--input-type=module','-e',f"import*as p from '{A}/plan.mjs';console.log(JSON.stringify({{...p,pre:p.P1.map((_,i)=>p.PRENDE(i)),rev:p.P1.map((_,i)=>p.REV(i)),pre0:p.PRENDE(0)}}))"]))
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
YA,AP,LL,OJ=q['YA'],q['APAGA'],q['LLEGA'],q['OJOS']; PI,QU,FR,VU,SE=q['PISA'],q['QUIEBRA'],q['FRENA'],q['VUELTA'],q['SECAEN']; RV=q['rev']
for m in(38,50,57,62): nota(6,m,0,.26,104); nota(0,m,0,.30,96)            # salto: golpe de orquesta en el cuadro uno
nota(2,36,0,.4,120); nota(2,31,PI,.5,127); [nota(6,m,PI,.16,112) for m in(38,44,50)]
for i in range(16): t=QU+i*(FR-QU)/16; nota(1,62+i,t,.12,70+3*i); nota(1,56+i,t,.12,64+3*i)   # cuerdas que se disparan mientras caes
for m in(56,61,62,67): nota(5,m,QU+.1,FR-QU-.1,96)
for m in(38,45): nota(0,m,VU+.05,2.5,66)
nota(4,74,VU+.25,.35,58); nota(4,77,VU+.62,.35,60); nota(4,81,VU+1.0,1.0,64); nota(1,50,VU+.1,2.3,56); nota(1,57,VU+.1,2.3,52)
for m in(38,44,50): nota(1,m,SE,1.0,82); nota(6,m,SE,.5,84)              # la columna cae
for i in range(4): nota(2,43,YA-.62+i*.155,.12,56+14*i)
nota(2,43,YA,.6,116); nota(2,36,YA,.8,120); [nota(0,m,YA,.5,88) for m in(38,50,57)]
for m in(38,45): nota(0,m,q['pre'][0]-.1,AP-q['pre'][0]+.1,56)         # memorizar: casi silencio
nota(5,62,AP+.1,1.2,52); nota(2,36,AP+.02,.4,96)
bor=[AP+.25]+RV                                                                    # cruce: cuatro pulsos por fila, cada fila mas corta y mas fuerte
for f in range(5):
    a,b=bor[f],bor[f+1]; be=(b-a)/4
    for k in range(4):
        t=a+k*be; nota(2,36 if k%2==0 else 43,t,.2,(66 if k%2==0 else 48)+7*f)
        for e in(0,.5): nota(7,[38,38,41,43,45][f],t+e*be,be*.4,58+7*f); nota(1,[50,52,53,55,57][f],t+e*be,be*.45,46+7*f); f>1 and nota(1,[50,52,53,55,57][f]+12,t+e*be,be*.45,36+7*f)
for i,r in enumerate(RV): [nota(0,m+[0,3,5,7,12][i],r,1.1,64+7*i) for m in(50,57)]; nota(2,31,r,.5,100+5*i); i>2 and [nota(6,m,r,.45,70+6*i) for m in(38,50+i)]
for m in(50,57,62,65,69): nota(0,m,LL,.6,86); nota(6,m-12,LL,.4,80)
for m in(26,38,44,50): nota(6,m,OJ,1.6,88); nota(1,m+12,OJ,1.7,74)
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
# salto, pisada en falso, caida y retroceso
G=np.zeros((int(2.2*R),2)); f0=F; F=G
put(F,aire(.36,300,5000),0,.40); put(F,bum(44,.8,6),PI,1.1); put(F,golpe_piedra(.22,90),PI,1.0); put(F,ru(.12,1200,9000)*np.exp(-T(.12)*40),PI+.03,.6); [put(F,golpe_piedra(.05,400+90*i),PI+.03+i*.026,.45) for i in range(5)]
derrumbe(QU,1.5,-.2,60); d=FR-QU; t=T(d); put(F,ru(d,250,2200)*(t/d)**1.6,QU,1.0); put(F,ru(d,2000,9000)*(t/d)**2.4,QU,.5); put(F,np.sin(2*np.pi*np.cumsum(880*np.exp(-t*1.05))/R)*np.minimum(1,t*6)*.5,QU,.10); [put(F,bum(46,.2,14),QU+.2+i*.27,.6) for i in range(4)]
F=f0; h_=G[:int(FR*R)].copy(); k=int(.02*R); h_[-k:]*=np.linspace(1,0,k)[:,None]; F[:len(h_)]+=h_
d=VU-FR-.05; rev=sg.resample(h_[::-1],int(d*R)); rev*=np.linspace(.5,1,len(rev))[:,None]; put(F,rev,FR+.05,.62); t=T(d); put(F,np.sin(2*np.pi*np.cumsum(260+1500*(t/d)**2)/R)*np.sin(np.pi*t/d),FR+.05,.09); put(F,camp(50,.5,8),FR,.25); put(F,golpe_piedra(.2,80),VU+.02,.6); put(F,camp(74,1.4,3),VU+.02,.12)
for i in range(5): put(F,camp(74+[0,3,5,7,12][i],1.2,3.6),q['BRILLAN']+i*.08,.085,(-1)**i*.4)
derrumbe(SE,1.5,-.45,60)
for x in(5.66,5.98): put(F,bum(48,.3,11),x,.6); put(F,bum(44,.3,11),x+.13,.4)
put(F,bum(40,1.2,4),YA,.95); put(F,ru(.5,500,6000)*np.exp(-T(.5)*8),YA,.22)
NOT={0:62,1:69}
def luz(i,t0,g):   # izquierda re, derecha la: la misma nota al memorizar y al cruzar
    k=q['P1'][i]; pa=-.55 if k==0 else .55; m=NOT[k]; put(F,eco(camp(m,1.8,2.6)+.5*camp(m+12,1.8,3.6),1.6,.25),t0,.20*g,pa); put(F,golpe_piedra(.12,120),t0,.22*g,pa)
for i,p in enumerate(q['pre']): luz(i,p,1.15)
put(F,aire(.55,200,2400),AP-.18,.42); put(F,bum(46,.8,6),AP,.45)
for i,r in enumerate(q['rev']):
    k=q['P1'][i]; derrumbe(r,1.15+.06*i,.5 if k==0 else -.5); luz(i,r+.02,1.25)
    for e in(.62,.31): put(F,bum(50,.2,15),r-e,.36+.05*i); put(F,bum(46,.2,15),r-e+.12,.24+.04*i)   # latido antes de decidir
    s=r+q['SALTO'][0]; put(F,aire(.44,350,3600),s,.24); put(F,golpe_piedra(.16,95),r+q['SALTO'][1]-.02,.55); put(F,bum(56,.4,10),r+q['SALTO'][1]-.02,.5)
put(F,aire(.55,350,3200),LL-.42,.26); put(F,golpe_piedra(.2,80),LL+.18,.7); put(F,aire(.6,250,1800),LL+.25,.22)
put(F,bum(34,1.6,2.2),OJ,.62); t=T(1.6); put(F,ru(1.6,35,260)*np.minimum(1,t*3),OJ,.42); put(F,eco(rocas(1.4,30),1.0,.3),OJ+.1,.20); put(F,ru(.5,700,5000)*np.exp(-T(.5)*7),OJ,.28)
for n_,s in q['VOZ']:
    r,x=wf.read(f'{A}/../../voces/Achird/templo-{n_}.wav'); x=sg.resample_poly(x.astype(float)/32768,R//r,1); x=x/np.sqrt((x[abs(x)>.02]**2).mean())*.19; k=int(.012*R); x[:k]*=np.linspace(0,1,k); x[-k:]*=np.linspace(1,0,k); put(L,np.tanh(x*1.15),s); print(n_,round(s,2),round(s+len(x)/R,2))
M,F,L=M[:N],F[:N],L[:N]; e=sg.sosfiltfilt(sg.butter(1,6/(R/2),output='sos'),abs(L[:,0])); du=(1-.60*np.clip(e/.05,0,1))[:,None]; b=M*1.0*du+F*.85*(1-.55*(1-du)/.60)
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9); v=e>.05; print('voz sobre el resto:',round(rms(L[v])-rms(b[v]),1),'dB; musica',round(rms(M),1),'efectos',round(rms(F),1))
x=np.tanh((b+L)*1.15); x*=.84/abs(x).max(); wf.write(sys.argv[1],R,(x*32767).astype('i2'))
