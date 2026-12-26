# Esculpe el cerebro y lo deja en out/cerebro.bin: dos hemisferios con circunvoluciones de ancho parejo, lobulo temporal, cerebelo, tronco y vasos finos, con la sombra de los surcos ya calculada.
import numpy as np, os, struct
from scipy import fft, ndimage as nd
from skimage.measure import marching_cubes
H=.0150; O=np.array((-1.09,-1.52,-1.42),'f4'); n=(146,172,184); X,Y,Z=np.meshgrid(*[np.arange(k,dtype='f4')*H+o for k,o in zip(n,O)],indexing='ij'); Q=np.abs(X); r=np.random.default_rng(23)
def el(c,R,q=Q):
    a,b,d=[(p-s)/t for p,s,t in zip((q,Y,Z),c,R)]; k=np.sqrt(a*a+b*b+d*d); g=np.sqrt((a/R[0])**2+(b/R[1])**2+(d/R[2])**2)+1e-6; return k*(k-1)/g
def une(a,b,k): h=np.maximum(k-abs(a-b),0)/k; return np.minimum(a,b)-h*h*k*.25
sup=une(une(el((.40,.18,-.02),(.47,.66,1.10)),el((.35,.08,.60),(.38,.47,.56)),.16),el((.36,.04,-.80),(.36,.44,.44)),.16); tem=el((.53,-.32,.20),(.30,.25,.66)); base=une(sup,tem,.03)
F=np.sqrt(sum(a*a for a in np.meshgrid(*[fft.fftfreq(b).astype('f4') for b in n[:2]],fft.rfftfreq(n[2]).astype('f4'),indexing='ij')))
def filtro(lam,an): g=1/(lam/H); return np.exp(-((F-g)/(an*g))**2).astype('f4')
def BP(u,b): return fft.irfftn(fft.rfftn(u,workers=4)*b,s=n,workers=4)
M=np.exp(-((base+.02)/.075)**2).astype('f4')
def franjas(lam,it,sem):
    b=filtro(lam,.30); u=np.random.default_rng(sem).normal(size=n).astype('f4')*M
    for _ in range(it): v=BP(u,b); v/=np.sqrt((v*v*M).sum()/M.sum()); u=np.tanh(2.6*v)*M
    v=BP(u,b); return v/np.sqrt((v*v*M).sum()/M.sum())
v=franjas(.268,50,31); v2=BP(r.normal(size=n).astype('f4'),filtro(.16,.4)); v2/=v2.std(); s=np.sqrt(v*v+.006)
cerca=np.clip(1-abs(base+.02)/.16,0,1)
sur=np.clip(1-s/1.05,0,1)**1.7; d=base+cerca*(.112*sur+.010*np.clip(1-abs(v2)/.35,0,1)*np.clip(s-.5,0,1))-.026
d+=.17*np.exp(-(Q/.036)**2)*(Y>-.42); d+=.05*np.exp(-((sup-tem)/.035)**2)*(abs(base)<.12)
# vasos: lineas finas en relieve
def linea(lam,sem,an): q=BP(np.random.default_rng(sem).normal(size=n).astype('f4'),filtro(lam,.5)); g=np.gradient(q); return np.exp(-(q/(np.sqrt(sum(a*a for a in g))/H*an))**2)
m1=BP(r.normal(size=n).astype('f4'),filtro(.9,.6)); m1/=m1.std(); ves=np.maximum(linea(.62,5,.011)*np.clip(m1*1.6+.5,0,1),linea(.36,8,.0075)*np.clip(-m1*1.6-.1,0,1)); d-=.018*ves*cerca*(base>-.12)
cb=el((.27,-.50,-.76),(.41,.28,.36)); fo=Y+.34*(Z+.76)**2+.10*Q*Q; cb2=cb+.017*np.cos(fo*78)*(abs(cb)<.12)+.05*np.exp(-(Q/.05)**2)
t=np.clip((-.30-Y)/1.1,0,1); ra=.165-.070*t; cz=-.30-.20*t; tr=np.maximum(np.maximum(np.sqrt(X*X+(Z-cz)**2)-ra,Y+.2),-1.42-Y); tr=une(tr,el((0,-.56,-.24),(.21,.20,.20),X),.10)
T=une(une(d,cb2,.02),tr,.05); T=nd.gaussian_filter(T,.95); V,I,N,_=marching_cubes(T,0); oc=(T<0).astype('f4'); a1=nd.gaussian_filter(oc,4.2); a2=nd.gaussian_filter(oc,10.4)
en=lambda q: nd.map_coordinates(q,V.T,order=1,mode='nearest'); ao=np.clip(1-2.3*(en(a1)-.42),0,1)*np.clip(1-1.5*(en(a2)-.42),.25,1); G=[nd.map_coordinates(a,V.T,order=1) for a in np.gradient(T)]; N=np.stack(G,1); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
tip=np.where(en(cb2)<en(d)-.004,1,np.where(en(tr)<en(d)-.004,2,0)); P=V*H+O; S=np.where(tip==0,np.clip(en(s)/1.4,0,1),.8)
A=np.stack([S*255,np.clip(ao,0,1)*255,en(ves*cerca)*255*(tip==0),tip*100],1).astype('u1'); a,b,c=P[I[:,0]],P[I[:,1]],P[I[:,2]]; nn=np.cross(b-a,c-a); 
if ((nn*N[I[:,0]]).sum(1)).mean()<0: I=I[:,::-1]
f=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../out/cerebro.bin'); open(f,'wb').write(struct.pack('<II',len(P),len(I))+P.astype('<f4').tobytes()+N.astype('<f4').tobytes()+A.tobytes()+I.astype('<u4').tobytes()); print(len(P),len(I),os.path.getsize(f)//1000,'KB')
