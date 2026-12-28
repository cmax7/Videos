"""Sonido de cerebro: musica calma que calza con el bucle (16 compases), electricidad, reloj y voz Achird. Uso: python3 juegos/cerebro/audio.py out/cerebro-01.wav"""
import numpy as np, json, os, subprocess, sys, scipy.signal as sg, scipy.io.wavfile as wf
AQUI=os.path.dirname(os.path.abspath(__file__)); q=json.loads(subprocess.check_output(['node',AQUI+'/timeline.mjs'])); R=48000; D=q['DUR']; N=int(round(D*R)); rng=np.random.default_rng(3)
B={k:np.zeros((N+5*R,2)) for k in('m','f','v')}; T=lambda d:np.arange(int(d*R))/R; P=lambda m:440*2**((m-69)/12)
def put(b,x,t,g=1,pan=0):
    i=int(max(0,t)*R); x=np.stack([x*np.sqrt(1-pan),x*np.sqrt(1+pan)],1) if x.ndim==1 else x; x=x[:len(B[b])-i]; B[b][i:i+len(x)]+=x*g
def fl(x,f,k='low',o=2): return sg.sosfilt(sg.butter(o,np.array(f)/(R/2),k,output='sos'),x,axis=0)
def ru(d,a,b): x=fl(rng.normal(size=int(d*R)),[a,b],'band'); return x/abs(x).max()
def env(d,a,r): t=T(d); return np.minimum(1,t/a)*np.minimum(1,(d-t)/r)
def bum(g,f=70,d=.9): t=T(d); return (np.sin(2*np.pi*(f*t+f*.35*(1-np.exp(-t*18))/2))*np.exp(-t*5.5)+.35*ru(d,60,1200)*np.exp(-t*14))*g
def zap(d=.28): t=T(d); n=len(t); g=(rng.random(n//260+1)>.45).repeat(260)[:n]; g=sg.lfilter([.03],[1,-.97],g*1.); return (ru(d,1800,9500)*g*1.6+.35*np.sign(np.sin(2*np.pi*118*t))*g*.5)*np.exp(-t*9)
def camp(m,d=.6,k=9): t=T(d); f=P(m); return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*k)*np.minimum(1,t*400)
# musica: colchon oscuro + pulso grave + arpegio lejano
AC=[(33,(57,60,64,71)),(29,(57,60,65,69)),(36,(55,60,64,67)),(31,(55,59,62,69))]
BA=D/16
for k in range(16):
    b,ch=AC[k%4]; t=T(BA+.7); x=np.zeros((len(t),2))
    for m in ch:
        for c,p in((-.06,.2),(.06,.8)): w=2*np.pi*P(m-12+c)*t+rng.random()*6; y=sum(np.sin(h*w)/h**1.35 for h in range(1,7)); x[:,0]+=y*(1-p); x[:,1]+=y*p
    a=k*BA; te=np.clip((a-q['DIEZ']+3)/8,0,1)*(a<q['TIEMPO']); put('m',fl(x,950)*env(BA+.7,.6,.7)[:,None],a,.045)
    for i in range(4): t=T(.75); put('m',np.tanh(1.6*np.sin(2*np.pi*P(b)*t)+.6*np.sin(4*np.pi*P(b)*t))*np.exp(-t*3.2)*np.minimum(1,t*200),k*BA+i*BA/4,.18)
    for i in range(16): put('m',camp(ch[(i*3)%4]+12*(1+(i%5==4)),.7,7),k*BA+i*BA/16,.030*(1+.5*(i%4==0))*(1+.7*te),.5*np.sin(i*1.7))
# electricidad en el cerebro y descargas de fondo
for i in range(9): put('f',zap(.16+.16*rng.random()),.1+i*.29+.12*rng.random(),.045+.03*rng.random(),rng.uniform(-.6,.6))
put('f',ru(1.2,200,3500)*np.linspace(0,1,int(1.2*R))**3,q['SALE']-1.2,.24); put('f',bum(1),q['SALE'],.55); put('f',zap(.5),q['SALE'],.16); put('f',ru(1.1,500,7000)*np.exp(-T(1.1)*3.5),q['SALE'],.18)
for i,s in enumerate(q['s']): put('f',ru(.3,900,5200)*np.exp(-T(.3)*16)*.5+camp(76+[0,3,7,10][i%4],.3,14)*.5,s+.04,.075,.7*np.sin(i*2.4))
t=T(1.1); put('f',(fl(sg.sawtooth(2*np.pi*(55+3*np.sin(t*31))*t),2200)*.30+ru(1.1,1800,9000)*(.3+.7*(rng.random(len(t)//480+1)>.6).repeat(480)[:len(t)])*.3)*env(1.1,.08,.25),q['MARCO'],.16)
t=T(1.0); put('f',ru(1.0,300,6000)*np.linspace(1,0,len(t))**1.5,q['VUELA'],.10)
for i,g in enumerate(q['g']):
    t=T(.42); x=np.sin(2*np.pi*(120*t+2*(1-np.exp(-t*50))))*np.exp(-t*20)+.5*ru(.42,350,3200)*np.exp(-t*38); put('f',x,g,.27+.004*i,.5*np.sin(i*1.9)); put('f',camp(69+[0,3,5,7,10][i%5],.4,13),g,.05); put('f',ru(.2,700,5200)*np.linspace(0,1,int(.2*R))**2,g-.2,.045)
put('f',bum(1,58,1.5),q['FINT'],.7); put('f',zap(.45),q['FINT'],.12)
for m in(57,64,69,76): put('f',camp(m,1.8,2.4),q['FINT'],.055)
for i,c in enumerate(q['CUENTA']): put('f',bum(1,75+8*i,.8),c,.22); put('f',camp(69+0*i,.7,6),c,.10)
put('f',ru(.8,300,7000)*np.linspace(0,1,int(.8*R))**2.5,q['RELOJ']-.8,.20); put('f',bum(1,52,1.6),q['RELOJ'],.32); put('f',zap(.5),q['RELOJ'],.12)
for m in(69,76,81): put('f',camp(m,1.4,3),q['RELOJ'],.09)
def reloj():
    M=q['MUESTRA']; put('f',bum(1,88,.6),M+.05,.12)
    for i in range(1,26):
        z=min(np.linspace(0,1,400),key=lambda z:abs(z*z*(3-2*z)-i/25)); t=T(.09); put('f',ru(.09,1800,7000)*np.exp(-t*80)+.6*np.sin(2*np.pi*(900+38*i)*t)*np.exp(-t*60),M+.12+1.1*z,.075)
    put('f',bum(1,62,1.0),M+1.22,.16); [put('f',camp(m,1.2,3.5),M+1.22,.05) for m in(76,81)]; put('f',bum(1,80,.7),q['LISTO'],.22)
def tic(s,alto,g=1): t=T(.12); put('f',ru(.12,1500,6500)*np.exp(-t*70)+.8*np.sin(2*np.pi*(1650 if alto else 1250)*t)*np.exp(-t*55),s,.40*g); t=T(.3); put('f',np.sin(2*np.pi*62*t)*np.exp(-t*13),s,.30*g); put('f',np.sin(2*np.pi*56*t)*np.exp(-t*14),s+.19,.18*g)
reloj()
for i in range(1,25): g=.42+.33*np.clip((i-8)/11,0,1); tic(q['RELOJ']+i,i%2,g if i<20 else 1.0)   # tictac: suave al buscar, mas presente al final
for i in range(20,25): tic(q['RELOJ']+i+.5,1,.6); put('f',camp(81,.25,14),q['RELOJ']+i,.11)
put('f',bum(1,60,1.4),q['DIEZ'],.30); [put('f',camp(m,1.6,3),q['DIEZ'],.07) for m in(69,75,81)]; put('f',ru(1.3,200,5000)*np.linspace(0,1,int(1.3*R))**2.5,q['TIEMPO']-1.3,.14)
for i in range(6): put('f',zap(.22),q['RELOJ']+2.3+i*3.7,.022,rng.uniform(-.8,.8))
put('f',bum(1,48,1.8),q['TIEMPO'],.36); put('f',camp(57,1.6,3)+camp(58,1.6,3),q['TIEMPO'],.10); put('f',ru(1.2,200,3000)*np.exp(-T(1.2)*4),q['TIEMPO'],.09)
esc=[0,2,4,7,9]
for i in range(25): put('f',camp(64+esc[i%5]+12*(i//5)//2,.5,10),q['TRAZA']+i*q['KT'],.10); (i%3==0) and put('f',zap(.14),q['TRAZA']+i*q['KT'],.05)
put('f',bum(.6,60,1.2),q['TRAZA']+25*q['KT'],.5); [put('f',camp(m,1.4,3),q['TRAZA']+25*q['KT'],.06) for m in(64,71,76)]
# cierre: las fichas se sueltan, el cerebro se recompone y todo vuelve al principio
C=q['CIERRE']; D8=D-C
put('f',ru(1.2,300,6000)*np.linspace(0,1,int(1.2*R))**2,C+.1,.10); put('f',bum(1,58,1.3),C+2.3,.22); put('f',zap(.4),C+2.3,.07)
for i in range(25): put('f',ru(.3,900,5200)*np.exp(-T(.3)*14)*.5+camp(83-(i%5)*3,.3,14)*.4,C+1.1+i*.05,.040,.7*np.sin(i*2.4))
for i in range(7): put('f',zap(.16+.16*rng.random()),C+3.6+i*.29,.04,rng.uniform(-.6,.6))
for n_,a,b in q['TARJETA']:
    for d,m,g in {'escribir':[(.74,81,.10),(.80,88,.08)],'compartir':[(.72,76,.10),(1.22,81,.09),(1.28,84,.08),(1.34,88,.08)],'seguir':[(.86,79,.12),(.94,86,.10)]}[n_]: put('f',camp(m,.6,8),a+d,g)
    put('f',bum(1,130,.3),a+.12,.14)
for n,s,d,_ in q['VOZ']:
    r,x=wf.read(f'{AQUI}/../../voces/Achird/cerebro-{n}.wav'); x=sg.resample_poly(x.astype(float)/32768,R//r,1); x=x/np.sqrt((x[abs(x)>.02]**2).mean())*.175; k=int(.012*R); x[:k]*=np.linspace(0,1,k); x[-k:]*=np.linspace(1,0,k)
    put('v',np.tanh(x*(1.6 if n in('tres','dos','uno','ya','tiempo') else 1.3 if n in('listo','diez') else 1.12)),s)
B={k:np.concatenate([b[:N][:5*R]+b[N:N+5*R],b[5*R:N]]) for k,b in B.items()}   # lo que sobra al final suena al principio: bucle sin corte
e=fl(np.r_[abs(B['v'][:,0]),abs(B['v'][:R,0])],6)[:N]; du=1-.58*np.clip(e/.05,0,1)[:,None]; F=B['f']*.60*(1-.5*(1-du)/.58); M=B['m']*du; x=M+F+B['v']
x=np.tanh(x*1.15)/1.15; x*=.84/abs(x).max(); wf.write(sys.argv[1],R,(x*32767).astype('i2'))
r=lambda a:20*np.log10(np.sqrt((a**2).mean())+1e-9)
for n,s,d,_ in q['VOZ']: i=int(s*R); j=i+int(min(d,1.0)*R); print(round(s,2),n,'voz sobre fondo %.1f dB'%(r(B['v'][i:j,0])-r((M+F)[i:j,0])))
a,b=int((q['RELOJ']+1)*R),int((q['TIEMPO']-6)*R); print('musica sola buscando %.1f dB, efectos %.1f dB, voz tipica %.1f dB'%(r(M[a:b]),r(F[a:b]),r(B['v'][int(.1*R):int(1.3*R)])))
