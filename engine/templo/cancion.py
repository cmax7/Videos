"""La musica del templo, como la de fondo de un videojuego de aventura: desafiante, energica y con pulso, pero muy baja. La energia crece por partes: explicar y memorizar < cruzar < cierre. No reacciona a los golpes.
22 compases de 2,27 s (106 pulsos por minuto) = los 50 s justos, asi que el video se repite sin que se note el corte.
Para que no suene triste ni a caja de musica: nada de melodia aguda y larga; mandan un ritmo de piano medio, cuerdas cortas y tambor de mano, con motivos cortos que terminan subiendo."""
import random
B=50/22; P=B/4
AC={'D5':(38,45,50,57,62),'G':(43,50,55,59,62),'C':(36,43,48,55,60),'Bb':(34,41,46,53,58),'As':(33,45,50,57,62),'D':(38,45,50,57,62)}
PROG={0:0,1:48,2:42,3:45,4:116,5:117}   # piano, cuerdas, violonchelo, cuerdas pellizcadas, tambores
COMP=['D5','D5','C','G', 'D5','D5','Bb','C', 'D5','D5','C','G', 'Bb','C','D5','D5', 'Bb','C','G', 'D','G','C']
CALMA={0,1,2,3,4,8,9,10,16,17}   # habla la voz o se memoriza: queda el pulso, sin motivo
X=[(0,62,.4),(.5,62,.4),(1,69,.7),(2,67,.4),(2.5,69,.4),(3,72,.8)]; Y=[(0,74,1.2),(1.5,72,.4),(2,69,.4),(2.5,72,.4),(3,74,.8)]
U=[(0,70,.4),(.5,70,.4),(1,74,.7),(2,72,.4),(2.5,74,.4),(3,77,.8)]; V=[(0,76,1.2),(1.5,74,.4),(2,72,.4),(2.5,76,.4),(3,79,.8)]; W=[(0,74,.4),(.5,74,.4),(1,81,.7),(2,79,.4),(2.5,76,.4),(3,79,.8)]; Z=[(0,81,1.2),(1.5,79,.4),(2,81,1.4)]
MEL={5:X,6:U,7:V,11:[(2,67,.4),(2.5,71,.4),(3,74,.8)],12:U,13:V,14:W,15:Z,18:[(2,74,.4),(2.5,76,.4),(3,79,.8)],19:X,20:[(0,74,1.2),(1.5,71,.4),(2,74,.4),(2.5,76,.4),(3,79,.8)],21:V}
def acorde_en(q,t): return AC[COMP[int(t/B)%len(COMP)]]
def notas(q):
    R=random.Random(4); E=[]
    def n(c,m,t,d,v): E.append((max(0,t+R.uniform(-.004,.006)*(c==0)),c,m,d,int(v+R.uniform(-3,3))))
    for vuelta in (0,1):   # se toca dos veces y se usa la segunda: el comienzo ya trae la resonancia del final
        for i,c in enumerate(COMP):
            t=(i+len(COMP)*vuelta)*B; a=AC[c]; cal=i in CALMA; f=5*(i>=12)
            for e in range(8):   # acentos 3+3+2: empuja sin correr
                x=t+e*P/2; ac=e in(0,3,6)
                if ac: [n(0,m,x,P*.55,70+f) for m in (a[1],a[2],a[3])]; n(0,a[0],x,P*.7,72+f)
                else: n(0,a[2],x,P*.32,50+f)
                n(2,a[2] if e%4<3 else a[2]+(7 if e==3 else 0),x,P*.30,(66 if ac else 48)+f); ac and n(1,a[3],x,P*.35,46+f); n(3,a[2]+12*(e%2),x,P*.3,52 if ac else 38)
            for b,m,v in ((0,45,62),(1.5,50,46),(2,57,38),(3,50,52),(3.5,57,34)): n(4,m,t+b*P,P*.4,v-8*cal+f)
            # el empuje: sonajero en semicorcheas, tambores graves y un golpe seco a contratiempo; las cuerdas corren cuando se juega
            for e in range(16): n(9,82,t+e*P/4,P*.1,(58 if e%4==2 else 44 if e%2==0 else 32)-12*cal)
            for b,m,v in ((0,41,88),(.75,41,58),(1.5,43,76),(2.5,41,72),(3,45,70),(3.5,43,64)): n(9,m,t+b*P,P*.3,v-22*cal+f)
            if not cal:
                [n(9,37,t+b*P,P*.2,60+f) for b in (1,3)]; [n(1,(a[2],a[3],a[2],a[4])[e%4],t+e*P/4,P*.17,(62 if e%4==0 else 44)+f) for e in range(16)]
            if i>=18: [n(9,m,t+b*P,P*.3,v) for b,m,v in ((0,36,92),(1,36,60),(2,36,86),(3,36,60),(2,54,58))]; [n(1,m,t+b*P,P*.5,70) for b in (0,1.5,3) for m in (a[1],a[2],a[3],a[4])]
            i%4==3 and [n(5,55-3*k,t+(3+k*.25)*P,P*.2,34+6*k) for k in range(4)]
            for b,m,d in MEL.get(i,()): n(0,m,t+b*P,d*P,76+f); n(0,m-12,t+b*P,d*P,66+f); n(1,m,t+b*P,d*P*.8,44)
    return E
