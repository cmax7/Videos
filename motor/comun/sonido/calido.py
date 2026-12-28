"""Acerca una voz al timbre calido elegido (promedio por bandas en voces/calido.json). calido(x, r) -> x"""
import numpy as np, json, os, scipy.signal as sg
B=np.geomspace(90,11000,26); META=np.array(json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..','voces','calido.json'))))
def perfil(x,r): f,p=sg.welch(x,r,nperseg=int(4096*r/48000)); p=10*np.log10(p+1e-14); return np.array([p[(f>=a)&(f<b)].mean() for a,b in zip(B[:-1],B[1:])])
def curva(x,r): d=perfil(x,r); d=np.convolve(np.pad(META-(d-d.mean()),1,'edge'),[.25,.5,.25],'valid')*.8; return np.clip(d,-7,7)
def aplica(x,r,d): c=np.sqrt(B[:-1]*B[1:]); return np.convolve(x,sg.firwin2(1025,np.r_[0,c,r/2],10**(np.r_[d[0]*.3,d,d[-1]*.5]/20),fs=r),'same')
