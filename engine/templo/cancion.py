"""La cancion del templo: un tema de piano en re menor que suena de principio a fin, por debajo del juego. El compas se ajusta a cada parte para que los golpes grandes y las piedras que se encienden caigan a tiempo.
secciones(q) -> [(inicio, pulso, [(acorde, pulsos)...], modo)]; notas(q) -> eventos (t, canal, nota, duracion, fuerza)"""
import random
AC={'Dm':(38,45,50,53,57),'Bb':(34,41,46,50,53),'F':(41,48,53,57,60),'C':(36,43,48,52,55),'Gm':(31,38,43,46,50),'A':(33,40,45,49,52),'D':(38,45,50,54,57),'G':(31,38,43,47,50)}
PROG={0:0,1:49,2:75,3:46,4:42}   # piano, cuerdas lentas, flauta de pan, arpa, violonchelo
# el tema: (pulso, nota, duracion). Se reconoce por el salto la-re-fa y la caida mi-re
TEMA=[(0,69,1),(1,74,1),(2,77,1.5),(3.5,76,.5),(4,74,3),(7,72,1),(8,69,1),(9,72,1),(10,77,1.5),(11.5,79,.5),(12,76,3),(15,73,1)]
MAYOR=[(0,69,1),(1,74,1),(2,78,1.5),(3.5,76,.5),(4,74,2),(6,77,2),(8,76,1),(9,79,1),(10,76,1.5),(11.5,72,.5),(12,74,2.6)]
def secciones(q):
    VU,AP,DE,AB,AP2,RO,TR,FI,ID,FL=(q[k] for k in ('VUELTA','APAGA','DESP','ABRE','APAGA2','ROCA','TRAMPA','FIN','IDOLO','FLASH')); vi=q['rev2'][-1]+.65; g2=q['pre2'][0]-5*.46
    S=[(VU,(AP-VU)/16,[('Dm',4),('Bb',4),('F',4),('A',4)],'memoria'),(AP,(DE-AP)/18,[('A',2),('Dm',4),('Bb',4),('F',4),('A',4)],'cruce'),
       (g2,.46,[('Dm',4),('Bb',4),('Gm',4),('A',(AP2-g2)/.46-12)],'memoria2'),(AP2,(RO-AP2)/12,[('Dm',4),('Bb',4),('Gm',4)],'cruce2'),(RO,(vi-RO)/10,[('Bb',4),('C',4),('A',2)],'cruce3'),
       (vi,(TR-vi)/6,[('D',4),('G',2)],'gloria'),(TR,(FI-.35-TR)/16,[('Dm',16)],'reloj'),(ID,(FL-ID)/16,[('D',4),('Bb',4),('C',4),('D',4)],'cierre')]
    return S
def acorde_en(q,t):
    r='Dm'
    for ini,p,cs,_ in secciones(q):
        for c,n in cs:
            if t>=ini-.05: r=c
            ini+=n*p
    return AC[r]
def notas(q):
    R=random.Random(4); E=[]; VU,QU,FR,FI,DE,AB=(q[k] for k in ('VUELTA','QUIEBRA','FRENA','FIN','DESP','ABRE'))
    def n(c,m,t,d,v): E.append((max(0,t+R.uniform(-.006,.008)*(c==0)),c,m,d,int(max(12,min(120,v+R.uniform(-4,4))))))
    # la caida: el piano se desploma contigo y vuelve a subir cuando el tiempo retrocede
    [n(0,m,0,.5,78) for m in (50,57,62)]; esc=(86,81,77,74,69,65,62,57,53,50,45,41,38,33)
    for i,m in enumerate(esc): t=QU+(FR-QU)*(i/len(esc))**1.15; n(0,m,t,.22,70+2*i)
    for i,m in enumerate(reversed(esc)): n(0,m,FR+.08+(VU-FR-.10)*i/len(esc),.16,58+i)
    for ini,p,cs,modo in secciones(q):
        t=ini; k=0
        for c,np_ in cs:
            a=AC[c]
            if modo=='reloj':   # dos notas que no descansan: la duda; suben hasta el silencio
                for i in range(32):
                    x=t+i*p/2; j=i//8; b=(38,39,41,42)[j]; n(0,b+(24 if i%2 else 12),x,p*.5,56+6*j); i%4==0 and n(0,(74,75,77,78)[j],x,p*1.6,52+7*j); i%4==2 and n(0,(69,69,70,70)[j],x,p*1.2,44+6*j)
                [n(1,m,t+j*4*p,4*p,32+6*j) for j in range(4) for m in ((50,57),(51,57),(53,60),(54,60))[j]]; break
            v={'memoria':54,'cruce':64,'memoria2':58,'cruce2':68,'cruce3':74,'gloria':66,'cierre':60}[modo]; L=(0,1,2,3,4,3,2,1)
            for i in range(int(np_*2+.01)):   # arpegio que no para, una octava arriba: en un telefono lo grave no se oye
                n(0,a[L[i%8]]+12,t+i*p/2,p*(1.6 if i%8==0 else .95),v+(9 if i%8==0 else 3 if i%8==4 else -5))
            if modo in('cruce','cruce2','cruce3'):
                for i in range(int(np_+.01)): n(0,a[0]-(12 if a[0]>36 else 0),t+i*p,p*.8,v-4) if i%2==0 else None
                [n(4,a[0]+(12 if a[0]<36 else 0),t+i*p/2,p*.42,v-10+8*(i%2==0)) for i in range(int(np_*2+.01))]
            [n(1,m,t,np_*p*1.02,{'memoria':32,'memoria2':34,'cierre':40,'gloria':46}.get(modo,42)) for m in a[1:4:1 if modo in('gloria','cierre') else 2]]
            t+=np_*p; k+=np_
        def tema(T,desde,hasta,ini,p,v,oct=0,c=0,armonia=False):
            for b,m,d in T:
                if desde<=b<hasta: x=ini+(b-desde)*p; n(c,m+oct,x,min(d,hasta-b)*p*.98,v+(4 if b%4==0 else 0)); armonia and n(c,m+oct-12,x,d*p*.95,v-14)
        if modo=='memoria': tema(TEMA,0,6,ini,p,60)          # se presenta y calla cuando se enciende la primera piedra
        if modo=='cruce': tema(TEMA,0,16,ini+2*p,p,68,0,0,True)
        if modo=='memoria2': tema(TEMA,0,4.6,ini,p,66,0,0,True)
        if modo=='cruce2': tema(TEMA,0,8,ini,p,74,0,0,True); tema([(0,74,1),(1,79,1),(2,82,1.5),(3.5,81,.5)],0,4,ini+8*p,p,78,0,0,True)
        if modo=='cruce3': tema([(0,82,1),(1,81,1),(2,77,1.5),(3.5,79,.5),(4,79,1),(5,76,1),(6,79,1.5),(7.5,81,.5),(8,81,1),(9,85,1)],0,10,ini,p,80,0,0,True)
        if modo=='gloria': tema([(0,86,1.5),(1.5,81,.5),(2,78,1),(3,81,1),(4,83,1),(5,86,1)],0,6,ini,p,74,0,0,True)
        if modo=='cierre': tema(MAYOR,0,16,ini,p,66,0,0,True); tema(MAYOR,0,14.5,ini,p,54,0,2); [n(3,AC[c][2+j%3]+24,ini+(4*b+j*.5)*p,p,36) for b,(c,_) in enumerate(cs) for j in range(1,8,2)]
    # el despertar de los guardianes y la respuesta: campanadas graves
    for t,ms in ((DE,(26,38,45)),(DE+.45,(38,50)),(DE+.80,(33,45))): [n(0,m,t,.9,84) for m in ms]
    [n(0,m,AB+.02,.6,88) for m in (26,38,50)]; [n(0,m,FI,.7,86) for m in (38,50,57,62,66,74)]; [n(0,m,FI+.36,.5,72) for m in (69,74,78)]; [n(0,m,FI+.72,.45,82) for m in (43,55,59,62,67,79)]
    return E
