"""Sonido del templo: su cancion de piano (cancion.py) de principio a fin, orquesta solo para los golpes, agua, fuego, derrumbes y voz. Cada lado tiene su nota (izquierda re, centro fa, derecha la), para que el oido tambien ayude a memorizar.
Uso: python3 engine/templo/audio.py out/templo.wav   (necesita fluidsynth, musescore-general-soundfont y mido)"""
import json,os,subprocess,sys,numpy as np,scipy.signal as sg,scipy.io.wavfile as wf,mido
A=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,A); import cancion as ca; q=json.loads(subprocess.check_output(['node','--input-type=module','-e',f"import*as p from '{A}/plan.mjs';const N=[0,1,2,3,4],B=[0,1,2,3,4,5];console.log(JSON.stringify({{...p,pre:N.map(p.PRENDE),rev:N.map(p.REV),pre2:B.map(p.PRENDE2),rev2:B.map(p.REV2)}}))"]))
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
AP,AP2=q['APAGA'],q['APAGA2']; PI,QU,FR,VU=q['PISA'],q['QUIEBRA'],q['FRENA'],q['VUELTA']; RV,RV2=q['rev'],q['rev2']; DE,OJ,AB,RO,TR_,FI,ID,FL=q['DESP'],q['OJOS'],q['ABRE'],q['ROCA'],q['TRAMPA'],q['FIN'],q['IDOLO'],q['FLASH']
def acorde(c,ms,t,d,v): [nota(c,m,t,d,v) for m in ms]
# caida
acorde(6,(38,50,57,62),0,.26,104); acorde(0,(38,50,57,62),0,.30,96); nota(2,36,0,.4,120); nota(2,31,PI,.5,127); acorde(6,(38,44,50),PI,.12,112)
for i in range(14): t=QU+i*(FR-QU)/14; nota(1,62+i,t,.12,70+3*i); nota(1,56+i,t,.12,64+3*i)
acorde(5,(56,61,62,67),QU+.1,FR-QU-.1,96)
# despues de volver manda la cancion; aqui solo un latido de tambor
nota(2,31,VU+.02,.5,88); nota(2,31,4.55,.5,84)
nota(5,57,AP+.1,.8,52); nota(2,36,AP+.02,.4,96)
def cruce(R_,v0,dv):   # solo el golpe de cada piedra, con el acorde que suena en la musica
    for i,r in enumerate(R_): a=ca.acorde_en(q,r); g=a[0]+12*(a[0]<38); acorde(0,(g,a[2],a[4]),r,.9,min(110,v0+dv*i)); nota(2,31,r,.5,min(127,v0+36+4*i)); i>1 and acorde(6,(g,a[2]),r,.4,min(108,v0+4+5*i))
cruce(RV,56,5)
# giro: el templo despierta
acorde(6,(26,38,44,50),DE,.9,104); nota(2,31,DE,.8,127); acorde(1,(56,57,62,63),DE+.1,1.1,92); acorde(6,(38,44,51,56),OJ,.7,112); nota(2,36,OJ,.5,122)
acorde(5,(50,57,62),AB,1.0,96); acorde(6,(26,33,38,45),AB,.9,104); nota(2,31,AB,.9,127); [nota(2,43,AB+.3+i*.17,.12,60+5*i) for i in range(10)]; acorde(0,(38,45,53,57),AB+.1,1.9,86)
# memorizar 2: un tambor suave en cada piedra
[nota(2,36,x,.15,56) for x in q['pre2']]; nota(2,36,AP2,.4,110)
cruce(RV2,62,5)
acorde(6,(32,38,44),RO,.7,120); nota(2,31,RO,.9,127); acorde(5,(56,62,68),RO,.9,100)
# falsa victoria y trampa
acorde(0,(50,57,62,69),RV2[-1]+.65,2.1,84); acorde(5,(62,69),RV2[-1]+.65,2.0,76); acorde(6,(50,57,62),RV2[-1]+.65,.8,80)
acorde(6,(26,38,44),TR_,.9,116); nota(2,31,TR_,.8,127); acorde(1,(61,62),TR_+.3,FI-TR_-.65,60); acorde(7,(26,27),TR_+.4,FI-TR_-.75,84); PG=q['PREG']; acorde(1,(67,68),PG+.5,FI-PG-.85,52); acorde(1,(73,74),FI-1.9,1.55,60); acorde(5,(56,62),FI-2.2,1.85,72)
for k,t in enumerate(q['LATIDOS']): nota(2,36,t,.2,min(122,60+5*k)); nota(2,43,t+.13,.12,min(110,44+5*k))
for i in range(12): nota(1,56+i,FI-1.3+i/12,.1,54+5*i)
# el idolo
nota(2,31,FI,.9,127); acorde(0,(38,50,57,62,69),FI,.8,110); acorde(6,(38,50,57,62),FI,.6,108); acorde(0,(43,55,59,62,67),FI+.72,.6,104)
acorde(0,(38,50,57,62,66,69),ID,1.6,104); acorde(5,(62,66,69,74),ID,1.5,96); acorde(6,(38,50,57,62,66),ID,1.4,108); nota(2,36,ID,.8,120); [nota(3,m,ID+.08*i,.6,90) for i,m in enumerate((74,78,81,86,90))]
PE=q['PEOR']; acorde(1,(56,62,63),PE,.8,92); acorde(6,(26,38,44),PE,.7,100); nota(2,31,PE,.8,120)   # al idolo se le encienden los ojos
for i in range(8): nota(2,43,FL-.15+i*.06,.08,60+8*i)
def toca(ev,pr,nom,rev,ref=None,ini=0):
    mf=mido.MidiFile(ticks_per_beat=480); tr=mido.MidiTrack(); mf.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo',tempo=500000)); u=0
    for c,p in pr.items(): tr.append(mido.Message('program_change',channel=c,program=p)); tr.append(mido.Message('control_change',channel=c,control=91,value=rev))
    for t,on,c,m,v in sorted(ev): w=int(max(0,t)*960); tr.append(mido.Message('note_on' if on else 'note_off',channel=c,note=int(m),velocity=int(v),time=max(0,w-u))); u=max(u,w)
    mf.save(f'/tmp/{nom}.mid'); subprocess.run(['fluidsynth','-ni','-q','-g','.6','-r',str(R),'-F',f'/tmp/{nom}.wav',SF,f'/tmp/{nom}.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    o=wf.read(f'/tmp/{nom}.wav')[1].astype(float)/32768; o=o[int(ini*R):][:len(M)]; y=np.zeros_like(M); y[:len(o)]=o; return y/(ref or np.sqrt((o[:N]**2).mean()))
M+=toca(EV,PR,'templo',90,0.0937)*.062
# ---- la musica del juego: desafiante, con pulso, muy baja y pareja; piano sin brillo dentro de una sala de piedra
C=toca([e for t,c,m,d,v in ca.notas(q) for e in ((t,1,c,m,v),(t+d,0,c,m,0))],ca.PROG,'templo-cancion',110,None,D)
C=sg.sosfilt(sg.butter(1,3200/(R/2),output='sos'),sg.sosfilt(sg.butter(2,80/(R/2),'high',output='sos'),C,axis=0),axis=0); nv=np.sqrt(np.maximum(sg.sosfiltfilt(sg.butter(1,.6/(R/2),output='sos'),(C**2).mean(1)),1e-4)); C=(C/np.maximum(nv,.2)[:,None]**.7)[:N]; C/=np.sqrt((C**2).mean())   # pareja de principio a fin
def sala(x,d=1.9):   # eco pequeno de sala de piedra: dos rebotes que se alejan y una cola corta y oscura. Da la vuelta, para que el final siga sonando en el comienzo
    h=np.zeros((N,2)); n=int(d*R); r=np.random.default_rng(5).normal(size=(n,2))*np.exp(-T(d)*3.4)[:,None]; r=sg.sosfilt(sg.butter(1,[250/(R/2),2600/(R/2)],'band',output='sos'),r,axis=0); h[int(.04*R):int(.04*R)+n]=r/np.sqrt((r**2).sum(0))*.50
    for k,(i,g) in enumerate(((.24,.34),(.48,.17),(.72,.08))): h[int(i*R),k%2]+=g; h[int((i+.013)*R),1-k%2]+=g*.7
    return x+np.fft.irfft(np.fft.rfft(x,axis=0)*np.fft.rfft(h,axis=0),N,axis=0)
C=sala(C); C*=.0274/np.sqrt((C**2).mean()); C*=(1+.22*np.clip((np.arange(N)/R-FI)/.6,0,1)*np.clip((D-np.arange(N)/R)/.4,0,1))[:,None]; C=np.concatenate([C,C[:len(M)-N]])   # volumen pedido por la persona: .046, un 30 % menos y otro 15 % menos
# ---- lugar: agua lejana, viento de caverna y fuego
t=np.arange(N)/R; w=ru(D,120,900)[:N]*(.6+.4*np.sin(t*.8)); F[:N]+=np.stack([w,np.roll(w,900)],1)*.075; w=ru(D,2500,7000)[:N]; F[:N]+=np.stack([w,np.roll(w,-1500)],1)*.012
for _ in range(240): put(F,ru(.03,900,6000)*np.exp(-T(.03)*150),rng.random()*(D-.2),.05*rng.random(),rng.choice([-.6,.6]))
def derrumbe(t0,g,pan,n=38):
    put(F,ru(.16,700,8000)*np.exp(-T(.16)*28),t0,.42*g,pan); put(F,golpe_piedra(.3,85),t0+.02,.8*g,pan); put(F,eco(rocas(1.1,n),1.8,.4),t0+.10,.36*g,pan); put(F,ru(1.5,45,320)*np.exp(-T(1.5)*2.6),t0+.05,.55*g,pan)
# salto, pisada en falso, caida y retroceso
G=np.zeros((int(2.2*R),2)); f0=F; F=G
put(F,aire(.36,300,5000),0,.40); put(F,bum(44,.8,6),PI,1.1); put(F,golpe_piedra(.22,90),PI,1.0); put(F,ru(.12,1200,9000)*np.exp(-T(.12)*40),PI+.03,.6); [put(F,golpe_piedra(.05,400+90*i),PI+.03+i*.026,.45) for i in range(5)]
derrumbe(QU,1.5,-.2,60); d=FR-QU; t=T(d); put(F,ru(d,250,2200)*(t/d)**1.6,QU,1.0); put(F,ru(d,2000,9000)*(t/d)**2.4,QU,.5); put(F,np.sin(2*np.pi*np.cumsum(880*np.exp(-t*1.05))/R)*np.minimum(1,t*6)*.5,QU,.10); [put(F,bum(46,.2,14),QU+.2+i*.27,.6) for i in range(4)]
F=f0; h_=G[:int(FR*R)].copy(); k=int(.02*R); h_[-k:]*=np.linspace(1,0,k)[:,None]; F[:len(h_)]+=h_
d=VU-FR-.05; rev=sg.resample(h_[::-1],int(d*R)); rev*=np.linspace(.5,1,len(rev))[:,None]; put(F,rev,FR+.05,.62); t=T(d); put(F,np.sin(2*np.pi*np.cumsum(260+1500*(t/d)**2)/R)*np.sin(np.pi*t/d),FR+.05,.09); put(F,camp(50,.5,8),FR,.25); put(F,golpe_piedra(.2,80),VU+.02,.6); put(F,camp(74,1.4,3),VU+.02,.12)
NOT={0:62,1:65,2:69}; PAN={0:-.55,1:0,2:.55}
def luz(k,t0,g): m=NOT[k]; put(F,eco(camp(m,1.8,2.6)+.5*camp(m+12,1.8,3.6),1.6,.25),t0,.20*g,PAN[k]); put(F,golpe_piedra(.12,120),t0,.22*g,PAN[k])   # la misma nota al memorizar y al cruzar
def apagon(t0): put(F,aire(.55,200,2400),t0-.18,.42); put(F,bum(46,.8,6),t0,.5)
def salto(r): put(F,aire(.46,350,3600),r+q['SALTO'][0],.24); put(F,golpe_piedra(.16,95),r+q['SALTO'][1]-.02,.55); put(F,bum(56,.4,10),r+q['SALTO'][1]-.02,.5)
def latido(r,e,g): [(put(F,bum(50,.2,15),r-x,.36*g),put(F,bum(46,.2,15),r-x+.12,.24*g)) for x in e]
def temblor(t0,d,g): t=T(d); x=ru(d,32,240)*np.minimum(1,t*5)*np.minimum(1,(d-t)*3)*(.75+.25*np.sin(t*23)); put(F,x,t0,g); put(F,eco(rocas(d,int(26*d))[:int(d*R)],1.0,.3),t0+.05,.16*g/.5)
for i,p in enumerate(q['pre']): luz(2*q['P1'][i],p,1.15)
apagon(AP); [latido(x,(0,),.9+.15*i) for i,x in enumerate((8.45,8.95,9.4))]
for i,r in enumerate(RV): k=2*q['P1'][i]; derrumbe(r,1.15+.06*i,.5 if k==0 else -.5); luz(k,r+.02,1.25); latido(r,(.5,.25),1+.1*i); salto(r)
temblor(DE,3.6,.62); put(F,bum(34,1.6,2.4),DE,.8); put(F,aire(.4,300,4000),DE+.05,.3); put(F,ru(.5,700,6000)*np.exp(-T(.5)*7),OJ,.30); t=T(.9); put(F,np.sin(2*np.pi*np.cumsum(70+190*np.exp(-t*3))/R)*np.exp(-t*3),OJ,.35)
put(F,bum(36,1.8,2.2),AB,.9); derrumbe(AB,1.5,0,70); derrumbe(AB+.7,1.0,.4,50); t=T(1.5); put(F,ru(1.5,70,700)*np.sin(np.pi*t/1.5)*(1+.5*np.sign(np.sin(2*np.pi*13*t))),AB+.1,.35)   # la piedra que se arrastra al abrirse
[put(F,golpe_piedra(.2,75+8*i),AB+.35+.10*i+.80,.40) for i in range(6)]
for i,p in enumerate(q['pre2']): luz(q['P2'][i],p,1.15)
temblor(20.23,3.3,.16); apagon(AP2); [latido(x,(0,),1+.15*i) for i,x in enumerate((22.88,23.21,23.49))]; [put(F,golpe_piedra(.10,300),24.08+.27*i,.5) for i in range(3)]
for i,r in enumerate(RV2): k=q['P2'][i]; derrumbe(r,1.15+.05*i,0,46); luz(k,r+.02,1.25); latido(r,(.42,.21),1.1+.1*i); salto(r)
t=T(.8); put(F,np.sin(2*np.pi*np.cumsum(900*np.exp(-t*1.6))/R)*(t/.8)**1.5,RO-.8,.10); put(F,ru(.8,200,2500)*(t/.8)**2,RO-.8,.35); derrumbe(RO,1.9,0,80); put(F,bum(34,1.4,3),RO,1.0); put(F,ru(1.2,200,3000)*np.exp(-T(1.2)*3),RO,.4)
temblor(TR_,1.5,.6); [put(F,golpe_piedra(.2,80+10*i),TR_+.62+.08*i,.55,(-.4,0,.4)[i]) for i in range(3)]; put(F,camp(56,1.6,2.4),TR_+.3,.12)
for k,x in enumerate(q['LATIDOS']): latido(x,(0,),1.0+.09*k)
d=round(FI-.35-TR_,1); t=T(d); put(F,ru(d,60,420)*(.25+.75*(t/d)**2),TR_,.34); put(F,ru(d,1500,6000)*(t/d)**4,TR_,.12)   # el aire se aprieta hasta el silencio
derrumbe(FI,1.6,-.5,50); derrumbe(FI,1.4,.5,50); luz(1,FI+.02,1.7); salto(FI); put(F,aire(.6,350,3200),FI+.72,.26); put(F,golpe_piedra(.2,80),FI+1.32,.5)
[put(F,camp(m,2.2,1.8),ID+.06*i,.12,(-1)**i*.4) for i,m in enumerate((74,78,81,86,90))]; put(F,bum(34,1.2,3),q['PEOR'],.7); t=T(.9); put(F,ru(.9,400,7000)*(t/.9)**2,FL-.45,.34); [put(F,camp(88,.5,8),x,.09) for x in (39.65,41.22,43.79)]; put(F,aire(.4,700,6000),40.69,.12)
for n_,s in q['VOZ']:
    r,x=wf.read(f'{A}/../../voces/Achird/templo-{n_}.wav'); x=sg.resample_poly(x.astype(float)/32768,R//r,1); x=x/np.sqrt((x[abs(x)>.02]**2).mean())*.19; k=int(.012*R); x[:k]*=np.linspace(0,1,k); x[-k:]*=np.linspace(1,0,k); put(L,np.tanh(x*1.15),s,1.12 if n_=='sigue' else 1); print(n_,round(s,2),round(s+len(x)/R,2))
M,F,L,C=M[:N],F[:N],L[:N],C[:N]; k=int(.05*R); [x.__setitem__(slice(-k,None),x[-k:]*np.linspace(1,0,k)[:,None]) for x in (M,F)]
e=sg.sosfiltfilt(sg.butter(1,6/(R/2),output='sos'),abs(L[:,0])); h=np.clip(e/.05,0,1)[:,None]; du=1-.68*h; C=C*(1-.35*h); b=M*du+F*.78*(1-.63*h)+C   # con la voz, la cancion baja pero no desaparece
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9); v=e>.05; print('voz sobre el resto:',round(rms(L[v])-rms(b[v]),1),'dB; cancion',round(rms(C),1),'orquesta',round(rms(M),1),'efectos',round(rms(F),1))
x=np.tanh((b+L)*1.15); g=.84/abs(x).max(); x*=g; wf.write(sys.argv[1],R,(x*32767).astype('i2'))
if len(sys.argv)>2: [wf.write(f'{sys.argv[2]}-{n}.wav',R,(np.clip(y*g*1.15,-1,1)*32767).astype('i2')) for n,y in (('cancion',C),('resto',b-C+L))]   # pistas separadas para medir
