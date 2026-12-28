"""Sonido del mapache: puntillas tranquilas que se tensan con la alarma, efectos y voz. Uso: python3 juegos/mapache/audio.py out/mapache.wav"""
import json, os, subprocess, sys, numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
A=os.path.dirname(os.path.abspath(__file__)); q=json.loads(subprocess.check_output(['node','--input-type=module','-e',f"import*as p from '{A}/plan.mjs';const S=[];for(let i=1;i<p.DUR*120;i++){{const s=p.ladron(i/120),a=p.ladron((i-1)/120);if(s&&s.tipo!='quieto'&&(!a||a.tipo!=s.tipo||a.queda<s.queda-.02))S.push([i/120,s.tipo,s.queda,s.p[0]/3])}}console.log(JSON.stringify({{...p,S}}))"]))
R=48000; D=q['DUR']; N=int(D*R); rng=np.random.default_rng(5); M=np.zeros((N+4*R,2)); F=M.copy(); L=M.copy(); T=lambda d:np.arange(int(d*R))/R; P=lambda m:440*2**((m-69)/12)
def put(b,x,t,g=1,pan=0): t%=D; i=int(t*R); pan=max(-.9,min(.9,pan)); x=np.stack([x*np.sqrt(1-pan),x*np.sqrt(1+pan)],1); x=x[:len(b)-i]; b[i:i+len(x)]+=x*g
def ru(d,a,b): x=sg.sosfilt(sg.butter(2,[a/(R/2),b/(R/2)],'band',output='sos'),rng.normal(size=int(d*R))); return x/abs(x).max()
def pizz(m,d=.45): t=T(d); f=P(m); x=sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(7+4*k))/k**1.1 for k in range(1,8)); return x*np.minimum(1,t*700)*np.minimum(1,(d-t)*60)
def camp(m,d=.8,k=6): t=T(d); f=P(m); return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t)+.12*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*9))*np.exp(-t*k)*np.minimum(1,t*500)*np.minimum(1,(d-t)*40)
def bum(f=60,d=.7): t=T(d); return np.sin(2*np.pi*(f*t+f*.02*(1-np.exp(-t*18))))*np.exp(-t*6)+.3*ru(d,80,1400)*np.exp(-t*18)
def paso(): t=T(.10); return .7*np.sin(2*np.pi*170*t)*np.exp(-t*50)+.5*ru(.10,600,3200)*np.exp(-t*70)
def toc(f=230): t=T(.14); return np.sin(2*np.pi*(f*t+1.4*(1-np.exp(-t*60))))*np.exp(-t*34)+.4*ru(.14,900,4200)*np.exp(-t*70)
def aire(d,a=400,b=5000): return ru(d,a,b)*np.sin(np.pi*np.linspace(0,1,int(d*R)))**2
osc=lambda t:q['OSC1']<=t<q['LUZ1'] or q['OSC2']<=t<q['LUZ2']; al=lambda t:q['ALARMA']-.01<=t<q['FINAL']
def musica(a,b,n,tenso):   # n: corcheas entre a y b, para que cada tramo calce justo
    mel=[69,None,72,None,76,75,76,None,69,None,72,None,74,73,74,None]; baj=[45,52,45,52,41,48,40,47]; d=(b-a)/n
    for k in range(n):
        t=a+k*d
        if q['N2']<=t<q['LLEGA']-.02: continue   # silencio: todo tiembla
        if osc(t): 
            if k%4==0: put(M,pizz(33 if k%8 else 34,.5),t,.20)
            continue
        if k%2==0: put(M,pizz(baj[(k//2)%8]+(12 if tenso else 0)),t,.24)
        m=mel[k%16]
        if m: put(M,pizz(m+(3 if tenso else 0),.32),t,.12,.3*(-1)**k)
        if tenso: put(M,ru(.05,5000,12000)*np.exp(-T(.05)*80),t,.06); k%2==0 and put(M,bum(56,.3),t,.28)
musica(0,q['ALARMA'],108,0); musica(q['ALARMA'],q['FINAL'],102,1); musica(q['FINAL'],D,46,0)
def clic(t): put(F,ru(.05,1200,6000)*np.exp(-T(.05)*90),t,.6); put(F,bum(70,.6),t,.45)
for a in (q['OSC1'],q['LUZ1'],q['OSC2'],q['LUZ2']): clic(a)
for t,tipo,d,x in q['S']:   # pasitos y saltos del mapache
    if tipo=='camina': [put(F,paso(),i*.19+t,.13,x) for i in range(int(d/.19))]
    elif tipo=='salta': put(F,aire(min(.34,d),500,4500),t,.20,x); put(F,toc(170),t+d-.01,.42,x)
    else: [put(F,paso(),t+i*.075,.26,x) for i in range(int(d/.075))]
for a,b,de,c,v,ra_,_,_ in q['CAMB']:   # torbellinos: un aire que gira y crece
    t=T(b-a); w=ru(len(t)/R,300,2600)*np.sin(np.pi*np.linspace(0,1,len(t)))**.7*(.55+.45*np.sin(v*t-1)); put(F,w,a,.17 if b-a>1.2 else .10); [put(F,camp((76,81,83,88)[k%4]+12*(k%3==2),.5,9),a+.1+(b-a-.2)*k/9,.028,.7*np.sin(k*2.1)) for k in range(9)]
for i,(t,x,y,s_) in enumerate(q['ATERRIZA']): put(F,toc(200+22*(i*5%9)),t-.01,.24 if s_ else .08,x/3.5)
def golpe(t,g=1): put(F,bum(48,1.3),t,.75*g); put(F,ru(.9,900,9000)*np.exp(-T(.9)*6),t,.16*g); [put(F,camp(m,1.4,3.2),t+.02+k*.05,.09*g,(k-2)*.2) for k,m in enumerate((69,76,81,85,88))]
C=q['RELOJ'][0]['cae']; put(F,ru(.45,300,5000)*np.linspace(0,1,int(.45*R))**2,C-.29,.26); golpe(C+.16,.8)
golpe(q['LUZ1'],.8); golpe(q['LUZ2'],.9); golpe(q['LLEGA'],1.0); golpe(q['TECHO0'],.45)
N2,DE,LL=q['N2'],q['DESP'],q['LLEGA']
def metal(m,d=1.6): t=T(d); f=P(m); x=sum(np.sin(2*np.pi*f*k*t+.3*k)*np.exp(-t*(1.2+.9*k))/k for k in range(1,9)); return x*np.minimum(1,t*45)*np.minimum(1,(d-t)*10)
t=T(DE-N2); put(F,sg.sosfilt(sg.butter(2,150/(R/2),output='sos'),rng.normal(size=len(t)))*(t/t[-1])**1.3*3.2,N2,.55); [put(F,toc(95+rng.uniform(0,60)),N2+.05+k*.055,.10+.03*k,.7*(-1)**k) for k in range(10)]   # el temblor crece
put(F,aire(.8,300,4200),DE-.06,.42); put(F,bum(44,1.5),DE,.95); put(F,ru(.9,200,5000)*np.exp(-T(.9)*5),DE,.30); [put(F,metal(m,1.2),DE+.12,.10,(k-1.5)*.2) for k,m in enumerate((45,57,64,69))]   # el techo sale disparado y golpea el "Nivel 2"
t=T(LL-DE-.5); put(F,sg.sosfilt(sg.butter(2,[250/(R/2),3000/(R/2)],'band',output='sos'),rng.normal(size=len(t)))*(t/t[-1])**1.6*.5,DE+.5,.26); [put(F,camp(m,.7,6),DE+.5+k*.14,.08,(-1)**k*.4) for k,m in enumerate((64,67,69,72,76,79,81,84))]; [put(F,ru(.05,2500,9000)*np.exp(-T(.05)*70),DE+.5+k*.065,.08,(-1)**k*.5) for k in range(18)]   # baja con sus cadenas
put(F,bum(36,2.0),LL,1.0); put(F,ru(1.3,60,2200)*np.exp(-T(1.3)*4),LL,.45); [put(F,metal(m,2.2),LL+.01,.13,(k-2)*.18) for k,m in enumerate((45,57,61,64,69,73))]   # cae con todo su peso
[put(F,camp(m,.9,5),q['PARA'][1]+.06+i*.16,.15,(i-1.5)*.3) for i,m in enumerate((76,81,85,88))]   # los cuatro nuevos, uno por uno
t=T(.55); put(F,np.sin(2*np.pi*np.cumsum(1500+3800*(t/.55)**2)/R)*np.minimum(1,t*30)*np.minimum(1,(.55-t)*60),q['FOTO']-.57,.035); put(F,ru(.05,1500,9000)*np.exp(-T(.05)*80),q['FOTO'],.9); put(F,toc(320),q['FOTO']+.005,.6); put(F,ru(.06,900,7000)*np.exp(-T(.06)*70),q['FOTO']+.09,.6); put(F,ru(1.0,2000,9000)*np.exp(-T(1.0)*7),q['FOTO']+.01,.16); t=T(.34); put(F,ru(.34,300,1800)*(.6+.4*np.sign(np.sin(2*np.pi*46*t)))*np.sin(np.pi*t/.34)**.5,q['FOTO']+.14,.10)   # carga del flash, disparo y la foto que sale
put(F,camp(93,.5,9),3.18,.12); put(F,camp(97,.5,9),3.25,.08); put(F,ru(.16,300,2500)*np.exp(-T(.16)*20),2.44,.25); put(F,ru(.12,300,2500)*np.exp(-T(.12)*24),2.62,.18)   # el guino y la bolsa
for fi in (q['FIN1'],q['FINAL']):   # latido
    for e in (3,2,1.5,1,.5): put(F,bum(50,.22),fi-e,.55); put(F,bum(46,.22),fi-e+.16,.38)
pa=q['PARA']; put(F,aire(pa[1]-pa[0],500,3000),pa[0],.10); put(F,ru(.18,400,5000)*np.exp(-T(.18)*22),pa[0]+.05,.22); put(F,toc(210),pa[1]-.02,.35)
put(F,aire(.5,300,4000),q['TD']+.55,.16)
for t in (.5,1.0,1.7,2.6,3.5): put(F,ru(.5,500,7000)*np.exp(-T(.5)*9),q['SALE'][1]+.5+t,.10,.6*np.sin(t*4)); put(F,bum(75,.4),q['SALE'][1]+.5+t,.16)
for k,n in ((q['RELOJ'][0],6),(q['RELOJ'][2],5)): [put(F,toc(480 if i%2 else 400),k['ini']+i,.12+.05*(i>=n-3)) for i in range(n)]
for t in q['TOMA']: put(F,camp(93,.4,12),t,.13); put(F,aire(.22,700,5000),t,.30)
for t in q['RELAMPAGO']: put(F,bum(42,1.1),t+.05,.40); put(F,ru(.8,60,900)*np.exp(-T(.8)*5),t+.05,.16)
for a,b,n in ((q['LUZ1']+1.2,q['FIN1']-3,12),(q['FIN1']-3,q['FIN1'],12),(q['LUZ2']+1.2,q['FINAL'],15)):   # tic tac para pensar
    for k in range(n): put(F,toc(520 if k%2 else 430),a+(b-a)*k/n,.13,.25*(-1)**k)
t=T(q['FINAL']-q['ALARMA']); f=np.where((t*2.5)%1<.5,880,660); s=np.tanh(1.6*np.sin(2*np.pi*np.cumsum(f)/R)); en=np.minimum(1,t*30)*(.36+.64*np.exp(-np.maximum(0,t-.9)*1.6))*np.minimum(1,(t[-1]-t)*6); put(F,sg.sosfilt(sg.butter(2,2600/(R/2),output='sos'),s)*en,q['ALARMA'],.11); put(F,bum(50,1.2),q['ALARMA'],.6)
for i,s in enumerate(q['SALE']):
    put(F,ru(.4,900,5000)*np.linspace(0,1,int(.4*R)),s-.42,.12,-.2); put(F,toc(300),s,.5,-.2)
    for k,m in enumerate(((69,73,76,81),(72,76,79,84,88))[i]): put(F,camp(m,1.3,3.5),s+.05+k*.07,.15,(k-2)*.2)
t=T(q['GUARDA']-q['SALE'][0]-.75); put(F,ru(len(t)/R,300,900)*(.6+.4*np.sin(2*np.pi*7*t))*np.exp(-t*.9),q['SALE'][0]+.75,.07,-.4); put(F,toc(150),q['SALE'][0]+.75,.35,-.4); put(F,aire(.36,500,5000),q['GUARDA'],.18,-.3); put(F,toc(260),q['GUARDA']+.36,.35,-.2); put(F,camp(88,.8,6),q['SALE'][1]+.75,.14)
for t in (q['COMENTA']+.1,q['MANDA']+.1,q['SIGUE']+.1): put(F,camp(81,.4,12),t,.10); put(F,camp(88,.5,10),t+.07,.09)
for n_,s in q['VOZ']:
    r,x=wf.read(f'{A}/../../voces/Achird/mapache-{n_}.wav'); x=sg.resample_poly(x.astype(float)/32768,R//r,1); x=x/np.sqrt((x[abs(x)>.02]**2).mean())*.19; k=int(.012*R); x[:k]*=np.linspace(0,1,k); x[-k:]*=np.linspace(1,0,k); put(L,np.tanh(x*1.15),s); print(n_,round(s,2),round(s+len(x)/R,2))
def cola(b): b=b.copy(); b[:4*R]+=b[N:N+4*R]; return b[:N]   # lo que sobra al final suena al comienzo: el bucle calza
M,F,L=map(cola,(M,F,L)); e=sg.sosfiltfilt(sg.butter(1,6/(R/2),output='sos'),abs(L[:,0])); du=(1-.60*np.clip(e/.05,0,1))[:,None]; b=M*1.05*du+F*.85*(1-.45*(1-du)/.60)
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9); v=e>.05; print('voz sobre el resto:',round(rms(L[v])-rms(b[v]),1),'dB; cierre:',round(rms(L[int(q['COMENTA']*R):][v[int(q['COMENTA']*R):]])-rms(b[int(q['COMENTA']*R):][v[int(q['COMENTA']*R):]]),1),'dB')
x=np.tanh((b+L)*1.15); x*=.84/abs(x).max(); wf.write(sys.argv[1],R,(x*32767).astype('i2'))
