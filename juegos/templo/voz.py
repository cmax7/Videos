"""Corta la grabacion del templo: tramos [desde, hasta] de la toma original y el silencio que queda entre ellos (solo se recortan pausas).
OJO: las cinco frases del cierre (casi, centro, comenta, manda, sigue) ya NO salen de aqui: se regrabaron mas energicas y desafiantes con frases.json (tomas A, B, A, A, A) y estan guardadas en voces/Achird/templo-*.wav."""
import os,sys,numpy as np,scipy.io.wavfile as wf,warnings; warnings.filterwarnings('ignore'); R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..')); sys.path.insert(0,R+'/motor/comun/sonido'); import calido
r,x=wf.read(R+'/.voz/google/Achird-4ce1d059.wav'); x=x.astype(float)/32768; d=calido.curva(x,r)
if len(sys.argv)<2: C={'pregunta':[(0,.58),.10,(1.04,2.05)],'explica':[(5.25,6.77),.14,(7.14,7.79),.24,(8.49,8.92)],'error':[(9.59,10.03),.26,(10.79,11.78)],'listo':[(12.47,12.76),.42,(13.26,13.44)],'cruza':[(14.03,14.57)]}
else:   # version de 48 s: python3 juegos/templo/voz.py 48
    r,x=wf.read(R+'/.voz/google/Achird-09baab94.wav'); x=x.astype(float)/32768; d=calido.curva(x,r); C={'gancho':[(7.35,9.25),.16,(9.89,13.06)],'giro':[(13.77,15.06),.20,(15.79,17.23)],'cuidado':[(17.94,18.36)]}; T3={} and {'casi':[(0,2.10),.24,(3.34,3.72),.26,(4.27,5.71),.12,(5.86,6.20)],'centro':[(7.27,8.16),.16,(8.38,9.15),.22,(9.46,10.65)],'comenta':[(11.52,13.17)],'manda':[(13.96,17.09)],'sigue':[(18.04,18.53),.22,(18.97,20.10),.24,(20.48,21.13)]}
    C.update({k:v+['T3'] for k,v in T3.items()})
for n,L in C.items():
    if L[-1]=='T3': r,x=wf.read(R+'/.voz/google/Achird-af7f8413.wav'); x=x.astype(float)/32768; d=calido.curva(x,r); L=L[:-1]
    y=[]
    for q in L:
        if isinstance(q,tuple): a,b=int(max(0,q[0]-.03)*r),int((q[1]+.06)*r); s=x[a:b].copy(); k=int(.012*r); s[:k]*=np.linspace(0,1,k); s[-3*k:]*=np.linspace(1,0,3*k); y.append(s)
        else: y.append(np.zeros(int((q-.09)*r)) if q>.09 else np.zeros(0))
    y=calido.aplica(np.concatenate(y),r,d); y*=.8/max(.8,abs(y).max()); wf.write(f'{R}/voces/Achird/templo-{n}.wav',r,(y*32767).astype('i2')); print(n,round(len(y)/r,2))
