"""La musica del templo, como la de fondo de un videojuego de exploracion: piano suave, lento y sereno en re menor, que no reacciona a los golpes. 12 compases de 4,6 s (52 pulsos por minuto) = 55,2 s justos, asi que el video se repite sin que se note el corte."""
import random
B=4.6; P=B/4
AC={'Dm':(38,45,50,53,57),'Bb':(34,41,46,50,53),'F':(41,48,53,57,60),'C':(36,43,48,52,55),'Gm':(31,38,43,46,50),'A':(33,40,45,49,52),'D':(38,45,50,54,57),'G':(31,38,43,47,50)}
PROG={0:0,1:49,2:75,3:52}   # piano, cuerdas lentas, flauta de pan, coro
COMP=['Dm','Bb','F','C','Dm','Bb','Gm','Dm','Bb','A','D','GA']   # 5: despiertan los guardianes; 11: el idolo, en mayor
# melodia con mucho aire: (compas, pulso, nota, duracion). Calla mientras se memoriza (compases 1 y 5)
MEL=[(2,1,72,1),(2,2,69,2),(3,.5,67,1),(3,1.5,72,1),(3,2.5,76,2.5),(4,1.5,69,1),(4,2.5,74,2),(6,1,70,1),(6,2,74,1),(6,3,77,2),(7,1.5,76,1),(7,2.5,74,2.5),(8,2,70,2),(9,1,69,1),(9,2,73,2.5),(10,1,69,1),(10,2,74,1),(10,3,78,2),(11,1,74,1),(11,2,76,2)]
FLA=[(3,2.5,79,1),(3,3.5,76,1.5),(7,3,81,1),(7,4,77,1.6),(10,3.5,81,1.5),(11,1,79,1.5)]
def acorde_en(q,t): c=COMP[int(t/B)%12]; return AC[c if c!='GA' else 'G' if (t%B)<B/2 else 'A']
def notas(q):
    R=random.Random(4); E=[]
    def n(c,m,t,d,v): E.append((max(0,t+R.uniform(-.012,.018)*(c==0)),c,m,d,int(v+R.uniform(-3,3))))
    for vuelta in (0,1):   # se toca dos veces y se usa la segunda: el comienzo ya trae la resonancia del final
        for i,c in enumerate(COMP):
            t=(i+12*vuelta)*B
            for k,(a,d) in enumerate([(AC[c],4)] if c!='GA' else [(AC['G'],2),(AC['A'],2)]):
                x=t+k*2*P; r=a[0] if a[0]>=36 else a[0]+12
                n(0,r,x,d*P,54); [n(0,a[j]+12,x+(e+1)*P/2,min(2.2,d-(e+1)/2)*P,v) for e,(j,v) in enumerate(((1,46),(2,49),(3,53),(4,48),(3,45),(2,46)) if d==4 else ((1,46),(2,49),(3,51)))]
                [n(1,m,x,d*P*1.04,24) for m in (a[1],a[2],a[3])]; [n(3,m+12,x,d*P*1.04,15) for m in (a[2],a[3])]
        for b,p,m,d in MEL: n(0,m,(b+12*vuelta)*B+p*P,d*P,64)
        for b,p,m,d in FLA: n(2,m,(b+12*vuelta)*B+p*P,d*P*.95,34)
    return E
