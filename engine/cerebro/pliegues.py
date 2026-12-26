# Pliegues del cerebro: laberinto de franjas de ancho parejo sobre la superficie (patron de Turing en una cascara fina). Deja engine/cerebro/pliegues.bin; los surcos son los cruces por cero (128).
import numpy as np, os
H=.0333; n=(64,72,82); r=np.random.default_rng(23); X,Y,Z=np.meshgrid(*[np.arange(k)*H+o for k,o in zip(n,(-1.05,-1.2,-1.36))],indexing='ij'); Q=np.abs(X)
def el(c,R):
    a,b,d=[(p-q)/s for p,q,s in zip((Q,Y,Z),c,R)]; k=np.sqrt(a*a+b*b+d*d); g=np.sqrt((a/R[0])**2+(b/R[1])**2+(d/R[2])**2)+1e-6; return k*(k-1)/g
def une(a,b,k): h=np.maximum(k-abs(a-b),0)/k; return np.minimum(a,b)-h*h*k*.25
d=une(une(une(el((.40,.16,-.02),(.47,.66,1.12)),el((.35,.06,.58),(.38,.46,.56)),.16),el((.36,.02,-.78),(.36,.44,.44)),.16),el((.52,-.30,.20),(.30,.27,.64)),.05)
M=np.exp(-((d+.02)/.085)**2); f=np.sqrt(sum(a*a for a in np.meshgrid(*[np.fft.fftfreq(b) for b in n],indexing='ij'))); lam=.37/H; bp=np.exp(-((f-1/lam)/(.30/lam))**2); u=r.normal(size=n)*M; BP=lambda q: np.fft.ifftn(np.fft.fftn(q)*bp).real
for i in range(70): v=BP(u); v/=np.sqrt((v*v*M).sum()/M.sum()); u=np.tanh(2.6*v)*M
v=BP(u); v/=np.sqrt((v*v*M).sum()/M.sum()); w=v
open(os.path.dirname(os.path.abspath(__file__))+'/pliegues.bin','wb').write((np.clip(w/2*.5+.5,0,1)*255).astype('u1').tobytes(order='F')); print(abs(w).max())
