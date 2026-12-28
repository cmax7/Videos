# Tono y energia de las tomas de voz, para comparar. Desde la raiz: python3 herramientas/tono_voz.py karting3-listo [...]
import numpy as np,scipy.io.wavfile as w,sys
for k in sys.argv[1:]:
    r,x=w.read(f'voces/Achird/{k}.wav'); x=x/32768.; h=960; P=[]; e=np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0,len(x)-h,240)]); m=e.max()
    for j in range(len(e)):
        if e[j]<.2*m: continue
        y=x[j*240:j*240+h]; y=y-y.mean(); a=np.correlate(y,y,'full')[h-1:]; lo,hi=r//400,r//75; q=lo+a[lo:hi].argmax()
        if a[q]>.5*a[0]: P.append((j,r/q))
    P=np.array(P); n=P[:,0].max(); fin=P[P[:,0]>n*.78,1]; act=e>.2*m
    sp=np.abs(np.fft.rfft(x))**2; fr=np.fft.rfftfreq(len(x),1/r); br=10*np.log10(sp[(fr>1000)&(fr<5000)].sum()/sp[(fr>80)&(fr<1000)].sum())
    print(k.ljust(14),f'{len(x)/r:.2f}s tono {np.median(P[:,1]):.0f} maximo {np.percentile(P[:,1],95):.0f} final {np.median(fin):.0f} | brillo {br:.1f} dB | volumen ultimo tercio/primero {20*np.log10(e[int(len(e)*.66):][act[int(len(e)*.66):]].mean()/e[:int(len(e)*.33)][act[:int(len(e)*.33)]].mean()):.1f} dB')
