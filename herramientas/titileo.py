# Titileo en movimiento: cuanto cambia cada punto de ida y vuelta entre tres cuadros seguidos (fuera de la pista y los textos).
# python3 herramientas/titileo.py nombre,out/x.mp4,segundo,cuadros [...]
import subprocess,sys,numpy as np
def L(v,a,n):
    b=subprocess.check_output(['ffmpeg','-v','error','-ss',str(a),'-i',v,'-frames:v',str(n),'-vf','scale=540:960','-f','rawvideo','-pix_fmt','gray','-']); return np.frombuffer(b,'u1').reshape(-1,960,540).astype(float)
def m(F): z=[]; 
def t(F):
    z=np.concatenate([F[:,165:300,:150],F[:,165:300,-150:]],2); a,b,c=z[:-2],z[1:-1],z[2:]; v=np.where((b-a)*(b-c)>0,np.minimum(abs(b-a),abs(b-c)),0); return v.mean(),(v>14).mean()*100
for n,v,a,k in [x.split(',') for x in sys.argv[1:]]: r=t(L(v,float(a),int(k))); print(n,'titileo %.2f | puntos que saltan %.1f %%'%r)
