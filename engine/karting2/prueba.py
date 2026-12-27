import json,subprocess,sys,math
from PIL import Image,ImageDraw,ImageFont
import glob
P=json.load(open('out/invierno.json')); W,H,F=540,960,30; n=int(P['dura']*F); CU=P['cuentas'][0]; B=CU[1]-CU[0]; C={-1:(255,74,48),1:(24,150,255)}; X={-1:165,1:375}; Y=760; V=1.45
ff=(glob.glob('/usr/share/fonts/**/*Bold*.ttf',recursive=True)+[None])[0]; f=lambda s:ImageFont.truetype(ff,s) if ff else ImageFont.load_default(s); f1,f2,f3=f(34),f(150),f(26)
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(F),'-i','-','-i','out/invierno.wav','-c:v','libx264','-preset','veryfast','-crf','23','-pix_fmt','yuv420p','-c:a','aac','-b:a','224k','-movflags','+faststart','-shortest','out/invierno-prueba.mp4'],stdin=subprocess.PIPE)
ult=P['pasos'][-1]['t']
for i in range(n):
    t=i/F; im=Image.new('RGB',(W,H),(11,14,34)); d=ImageDraw.Draw(im)
    for s in (-1,1):
        x=X[s]; c=C[s]; d.rectangle([x-88,0,x+88,H],fill=tuple(int(11+v*.10) for v in c)); g=max([0]+[1-(t-q['t'])/.22 for q in P['pasos'] if q['s']==s and 0<=t-q['t']<.22]+[.75 for q in P['pasos'] if q['s']==s and q['f']>q['t'] and q['t']<=t<q['f']]); r=66+int(14*g)
        d.ellipse([x-r,Y-r*.62,x+r,Y+r*.62],outline=c,width=8,fill=tuple(int(v*(.15+.85*g)) for v in c)); d.text((x,Y+95),'IZQUIERDO' if s<0 else 'DERECHO',font=f3,fill=c,anchor='mm')
    for q in P['pasos']:
        u=(q['t']-t)/V
        u2=(q['f']-t)/V
        if u2>=0 and u<1.05:
            y=Y-(Y+60)*max(u,0); x=X[q['s']]; y2=Y-(Y+60)*u2
            if q['f']>q['t']: d.rounded_rectangle([x-40,y2-10,x+40,y+10],14,fill=tuple(int(v*.6) for v in C[q['s']]),outline=(255,255,255),width=3); d.text((x,(max(y2,0)+y)/2),'MANTÉN',font=f(17),fill='white',anchor='mm')
            d.rounded_rectangle([x-62,y-26,x+62,y+26],14,fill=C[q['s']],outline=(255,255,255),width=4)
    if t<CU[0]: m='Aquí irá la voz con la pregunta'
    elif t>=ult: m='Meta'
    elif P['partes'][1]-1.7<t<P['partes'][1]+1.2: m='¡Más rápido!'
    elif P['partes'][2]-1.7<t<P['partes'][2]+1.2: m='¡Último tramo!'
    else: m=''
    if m: d.rounded_rectangle([20,70,W-20,140],16,fill=(11,14,34)); d.text((W/2,105),m,font=f1,fill='white',anchor='mm')
    for _ in [0]:
        k=(t-CU[0])/B
        if 0<=k<4: d.text((W/2,400),['1','2','3','¡ya!'][int(k)],font=f2,fill=(255,216,74),anchor='mm',stroke_width=8,stroke_fill=(11,14,34))
    p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
