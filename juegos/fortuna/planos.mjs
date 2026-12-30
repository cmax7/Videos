import * as O from './objetos.mjs';
const cielo=(E,o={})=>{E.lugar('kloofendal_48d_partly_cloudy_puresky',{yaw:200,radio:300,des:0,lod:0,suelo:0,amb:.62,tinte:[.95,1,1.06],...o});E.luz({key:[36,46,'#ffedd0',3.2,22,.42],a:[0,1,-1]})};
const T0=[
{f(E,s){cielo(E);E.sitio('casa');[['ana','f_wave_01',-2.0,14],['nora','f_gestic_listen_self-assured_01',-1.15,10],['owen','m_idle_neutral_02',1.35,-8],['iris','f_wave_01',2.2,-14]].forEach(([q,c,x,r],i)=>E.muneco(q,{c,t:1.2+s+i*.3,p:[x,1.0+(i%2)*.1],r,g:{risa:.85,abre:i%3?0:.6},mira:[0,1.4,8]}));E.pieza('cart',O.conPie('sv',"NORA'S CAFE",'#ffffff','#ff6a10',1.05,1.5,.75),{p:[.1,0,.85]});E.cam({p:[-.9+s*.28,1.25,10.4-s*.22],m:[.1,2.75,0],fov:38,ap:.2,foco:9})}},
{f(E,s){cielo(E);E.sitio('casa');E.muneco('nora',{c:'f_idle_neutral_01',t:2+s,p:[-.35,1],r:8,g:{risa:.9,abre:.5},mira:[0,1.6,4]});E.muneco('marcus',{c:'m_gestic_talk_relaxed_01',t:2+s,p:[.35,.95],r:-8,g:{risa:.8,abre:.35+.35*Math.sin(s*9)*Math.sin(s*2.3)},mira:[0,1.6,4]});E.cam({p:[.5-s*.08,1.55,3.2-s*.09],m:[0,1.45,1],fov:34,ap:.8,foco:2.2})}},
{f(E,s){cielo(E);E.sitio('casa');['ruth','owen','nora','marcus','cole'].forEach((q,i)=>E.muneco(q,{c:['f_walk_neutral_01','m_walk_neutral_01','f_walk_neutral_01','m_walk_cool_01','m_walk_neutral_01'][i],t:.3+s+i*.4,p:[(i-2)*.75,-.2+s*.42],r:0,g:{risa:.7},mira:[0,1.5,9]}));E.cam({p:[-1.9+s*.35,1.0,6.9],m:[0,1.4,1],fov:36,ap:.35,foco:6})}},
];
export const PLANOS=T0; export const enSeg=t=>{const i=Math.min(T0.length-1,Math.floor(t/10));return [T0[i],t-i*10,(t-i*10)/10]};
