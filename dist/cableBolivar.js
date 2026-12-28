// TransMiCable, del Portal Tunal al Mirador del Paraíso: trazado, marcha de las cabinas, andenes y viaje a bordo. Módulo puro, sin dibujo.
// Las cabinas no paran nunca: en la estación pasan despacio, con la puerta abierta del lado del andén, y uno sube y baja caminando.
// En cada estación, s avanza hacia el sur por el eje del cable y d mide a la derecha del que sube a Paraíso.
// Los pisos son capas de pisosCerro.js; el dibujo está en cableBolivarEstaciones.js.
import {linea} from './cableBolivarDatos.js'
const {abs,atan2,ceil,cos,floor,hypot,max,min,round,sin,PI}=Math
export const CARRIL=3.1,CUELGA=3.5                    // del eje a cada cable; del cable al piso de la cabina
const RECTA=9,LENTO=.85,FRENO=30,ENTRE=6              // m/s en línea y en estación, metros de frenada, segundos entre cabinas
export const LARGO=2.26,ANCHO=2.06
const BORDE=CARRIL+ANCHO/2-.02                        // orilla del andén

// ---------- Eje de cada estación ----------
const recta=(x,z,u,v)=>{const l=hypot(u,v);u/=l;v/=l;return {xz:(s,d)=>[x+u*s-v*d,z+v*s+u*d],sd:(X,Z)=>[(X-x)*u+(Z-z)*v,(Z-z)*u-(X-x)*v],rumbo:()=>atan2(v,u)}}
// Manitas dobla dentro de la estación: recta, arco de radio R y recta. s=0 queda en la mitad del arco.
function codo(a,b,c,e,R){
 const n=(p,q)=>{const l=hypot(q[0]-p[0],q[1]-p[1]);return [(q[0]-p[0])/l,(q[1]-p[1])/l]},p=n(a,b),q=n(c,e)
 const k=((c[0]-a[0])*q[1]-(c[1]-a[1])*q[0])/(p[0]*q[1]-p[1]*q[0]),I=[a[0]+p[0]*k,a[1]+p[1]*k]
 let g=atan2(q[1],q[0])-atan2(p[1],p[0]);g-=2*PI*round(g/2/PI)
 const m=g>0?1:-1,t=R*Math.tan(abs(g)/2),L=R*abs(g),A=[I[0]-p[0]*t,I[1]-p[1]*t],B=[I[0]+q[0]*t,I[1]+q[1]*t]
 const C=[A[0]-p[1]*m*R,A[1]+p[0]*m*R],g0=atan2(p[1],p[0]),antes=recta(...A,...p),luego=recta(...B,...q)
 const rumbo=s=>g0+m*max(0,min(1,(s+L/2)/L))*abs(g)
 return {rumbo,xz(s,d){if(s<-L/2)return antes.xz(s+L/2,d);if(s>L/2)return luego.xz(s-L/2,d);const h=rumbo(s);return [C[0]+sin(h)*m*(R-m*d),C[1]-cos(h)*m*(R-m*d)]},
  sd(X,Z){const u=antes.sd(X,Z);if(u[0]<=0)return [u[0]-L/2,u[1]];const w=luego.sd(X,Z);if(w[0]>=0)return [w[0]+L/2,w[1]]
   const x=X-C[0],z=Z-C[1];let h=atan2(x*m,-z*m)-g0;h-=2*PI*round(h/2/PI);return [m*h*R-L/2,m*(R-hypot(x,z))]}}
}
const P=linea,sur=(a,b)=>[P[b][0]-P[a][0],P[b][1]-P[a][1]]
// s0..s1: largo de la nave. entra: la punta por donde se entra (1, la del sur). piso: cota del vestíbulo; va: fondo del vestíbulo.
// puerta y vano: centro y medio ancho de la entrada.
// vuelta: s del centro de la media vuelta en las dos terminales. W: medio ancho.
export const estaciones=[
 {id:'tunal',nombre:'Portal Tunal',L:recta(P[0][0],P[0][1],...sur(0,1)),s0:-21.5,s1:21.5,W:13,entra:-1,va:7,cable:22.3,piso:10.85,vuelta:-8},
 {id:'juan',nombre:'Juan Pablo II',L:recta(P[12][0],P[12][1],...sur(11,13)),s0:-26,s1:12,W:12,entra:1,va:7,cable:125.7,piso:119.05},
 {id:'manitas',nombre:'Manitas',L:codo(P[16],P[17],P[18],P[19],16),s0:-26,s1:13,W:11.5,entra:1,va:7,cable:146.6,piso:140.4,puerta:-7,vano:2.4},
 {id:'paraiso',nombre:'Mirador del Paraíso',L:recta(-4027.6,17886.9,...sur(24,25)),s0:-19.5,s1:16.5,W:9.6,entra:1,va:7.4,cable:278.5,piso:272.55,vuelta:3}
]
for(const e of estaciones){
 e.puerta??=0;e.vano??=3.1
 e.anden=e.cable-CUELGA;e.sube=e.anden-e.piso;e.rampa=e.sube*1.76
 // t: metros hacia adentro desde la entrada.
 e.t=s=>e.entra>0?e.s1-s:s-e.s0;e.s=t=>e.entra>0?e.s1-t:e.s0+t;e.fondo=e.s1-e.s0
 e.centro=e.L.xz((e.s0+e.s1)/2,0)
}
// Gradas: a los dos lados, pegadas a los muros. Entre ellas y el carril sigue el andén.
export const GRADA=e=>[e.W-3,e.W-.45]

// ---------- Pisos: [t0,t1,d0,d1,cota en t0,cota en t1] ----------
for(const e of estaciones){
 const [g0,g1]=GRADA(e),V=e.va,F=e.fondo-.5,a=e.anden;e.losas=[[-1.1,V,-g1,g1,e.piso,e.piso],[V,F,-g0+.25,g0-.25,e.piso,e.piso],[V+e.rampa+.1,F,-g1,g1,e.piso,e.piso]] // el vestíbulo sigue bajo el andén
 for(const m of [-1,1]){
  const r=(t0,t1,d0,d1,y0,y1)=>e.losas.push([t0,t1,m>0?d0:-d1,m>0?d1:-d0,y0,y1])
  r(V,V+e.rampa,g0,g1,e.piso,a);r(V+.1,F,BORDE,g0-.25,a,a);r(V+e.rampa,F,BORDE,g1,a,a)
 }
 // En las terminales el andén da la vuelta por detrás de las cabinas.
 if(e.vuelta!==undefined)e.losas.push([V+.1,e.t(e.vuelta)-CARRIL-ANCHO/2+.02,-g0+.25,g0-.25,a,a])
}
// Escalinata pintada del Mirador, de la Carrera 27A a la puerta: [x0,x1,z0,z1,cota abajo,cota arriba] y el rellano que sigue hasta x2.
// Donde el terreno de la ladera sube más que la grada, la grada va sobre él.
export const ESCALINATA=[-4066,-4050,17884.2,17900,269.6,272.55],RELLANO=-4036
export const HUELLA=16/17 // diecisiete gradas largas
export function cotaEscalinata(x,z,altura,liso=false){
 const [x0,x1,z0,z1,y0,y1]=ESCALINATA;if(x<x0||z<z0||z>z1||x>RELLANO)return null
 if(x>=x1)return y1
 const f=(x-x0)/(x1-x0);return max(y0+(y1-y0)*(liso?f:(floor((x-x0)/HUELLA)+1)/17),altura(x,z)+.2)
}

// ---------- Trazado del circuito ----------
// Apoyos del cable: bocas de las estaciones y pilonas. Entre dos apoyos cuelga; dentro de la estación va a nivel.
export const tramos=[]
{
 const [T,J,M,Z]=estaciones,boca=(e,s)=>[...e.L.xz(s,0),e.cable],pil=(a,b)=>P.slice(a,b+1).filter(p=>p[4]).map(p=>[p[0],p[1],p[3]])
 const sueltos=[[boca(T,T.s1),...pil(1,11),boca(J,J.s0)],[boca(J,J.s1),...pil(13,16),boca(M,M.s0)],[boca(M,M.s1),...pil(19,24),boca(Z,Z.s0)]]
 for(const [i,l] of sueltos.entries())for(let k=1;k<l.length;k++)tramos.push({i,a:l[k-1],b:l[k],l:hypot(l[k][0]-l[k-1][0],l[k][1]-l[k-1][1])})
}
export const flecha=l=>min(5.1,l*l*.000108)
const normal=(a,b)=>{const l=hypot(b[0]-a[0],b[1]-a[1]);return [-(b[1]-a[1])/l,(b[0]-a[0])/l]}
// La normal de cada apoyo es la media de sus dos tramos: los carriles no se quiebran en las pilonas.
const junta=new Map()
for(const {a,b} of tramos)for(const p of [a,b]){const k=p[0].toFixed(1)+p[1].toFixed(1),[x,z]=normal(a,b),q=junta.get(k)??junta.set(k,[0,0]).get(k);q[0]+=x;q[1]+=z}
for(const q of junta.values()){const l=hypot(...q);q[0]/=l;q[1]/=l}
const nudo=p=>junta.get(p[0].toFixed(1)+p[1].toFixed(1))
// Punto del cable del lado d a la fracción t de un tramo.
export function colgado({a,b,l},t,d){const m=nudo(a),n=nudo(b),k=(p,q)=>p+(q-p)*t;return [k(a[0]+m[0]*d,b[0]+n[0]*d),k(a[2],b[2])-4*flecha(l)*t*(1-t),k(a[1]+m[1]*d,b[1]+n[1]*d)]}
// Muestras del circuito cerrado: x, z, cota del piso, estación (o -1) y, al final, el segundo en que pasa la cabina cero.
const X=[],Z=[],Y=[],E=[]
{
 const poner=(x,z,y,e)=>{X.push(x);Z.push(z);Y.push(y-CUELGA);E.push(e)}
 const nave=(i,s0,s1,d)=>{const e=estaciones[i],n=ceil(abs(s1-s0)/.8);for(let k=0;k<n;k++)poner(...e.L.xz(s0+(s1-s0)*k/n,d),e.cable,i)}
 const vano=(i,d)=>{const l=tramos.filter(t=>t.i===i);for(const t of d>0?l:l.slice().reverse()){const n=ceil(t.l/2);for(let k=0;k<n;k++){const [x,y,z]=colgado(t,d>0?k/n:1-k/n,d);poner(x,z,y,-1)}}}
 const giro=(i,m)=>{const e=estaciones[i];for(let k=0;k<12;k++){const g=k/12*PI;poner(...e.L.xz(e.vuelta+m*CARRIL*sin(g),m*CARRIL*cos(g)),e.cable,i)}}
 const [T,J,M,F]=estaciones,c=CARRIL
 nave(0,T.vuelta,T.s1,c);vano(0,c);nave(1,J.s0,J.s1,c);vano(1,c);nave(2,M.s0,M.s1,c);vano(2,c);nave(3,F.s0,F.vuelta,c);giro(3,1)
 nave(3,F.vuelta,F.s0,-c);vano(2,-c);nave(2,M.s1,M.s0,-c);vano(1,-c);nave(1,J.s1,J.s0,-c);vano(0,-c);nave(0,T.s1,T.vuelta,-c);giro(0,-1)
}
const N=X.length,D=new Float64Array(N+1),S=new Float64Array(N+1)
for(let i=0;i<N;i++)D[i+1]=D[i]+hypot(X[(i+1)%N]-X[i],Z[(i+1)%N]-Z[i])
// Distancia a la estación más cercana por el circuito, para frenar y arrancar.
const lejos=new Float64Array(N).fill(1e9),bocas=[];for(let i=0;i<N;i++)if(E[i]>=0&&(E[(i+1)%N]<0||E[(i+N-1)%N]<0))bocas.push(D[i])
for(let i=0;i<N;i++)if(E[i]<0)for(const b of bocas){const l=abs(D[i]-b);lejos[i]=min(lejos[i],l,D[N]-l)}else lejos[i]=0
const veloz=i=>{const f=min(1,lejos[i]/FRENO);return Math.sqrt(LENTO*LENTO+(RECTA*RECTA-LENTO*LENTO)*f)}
for(let i=0;i<N;i++)S[i+1]=S[i]+(D[i+1]-D[i])/((veloz(i)+veloz((i+1)%N))/2)
export const VUELTA=S[N],CABINAS=round(VUELTA/ENTRE),METROS=D[N]
const PASO=VUELTA/CABINAS
// Tramo del circuito en el segundo q, con búsqueda binaria.
function lugar(q,o){
 q-=floor(q/VUELTA)*VUELTA;let a=0,b=N;while(b-a>1){const m=a+b>>1;if(S[m]<=q)a=m;else b=m}
 const j=(a+1)%N,f=(q-S[a])/(S[a+1]-S[a]);o.i=a;o.x=X[a]+(X[j]-X[a])*f;o.z=Z[a]+(Z[j]-Z[a])*f;o.y=Y[a]+(Y[j]-Y[a])*f;o.e=E[a]
 // Rumbo entre los puntos medios: gira sin saltos en las curvas.
 const h=(a+N-1)%N,k=(a+2)%N,u=(X[j]-X[h])*(1-f)+(X[k]-X[a])*f,v=(Z[j]-Z[h])*(1-f)+(Z[k]-Z[a])*f,l=hypot(u,v)||1;o.u=u/l;o.v=v/l
 // La puerta se abre entrando a la nave y se cierra antes de salir.
 o.puerta=o.e<0?0:max(0,min(1,(puertas[a]+(puertas[j]-puertas[a])*f)))
 return o
}
// Metros dentro de la nave hasta la boca, menos 1,6; en 1,2 m se abre del todo.
const puertas=new Float64Array(N);for(let i=0;i<N;i++){if(E[i]<0)continue;let l=1e9;for(const b of bocas){const g=abs(D[i]-b);l=min(l,g,D[N]-g)}puertas[i]=(l-1.6)/1.2}
let hora=0
export const cabinas=Array.from({length:CABINAS},(_,k)=>lugar(k*PASO,{k}))
const enNave=estaciones.map(()=>[])
function mover(dt){
 hora=(hora+dt)%VUELTA;for(const l of enNave)l.length=0
 for(const c of cabinas){lugar(hora+c.k*PASO,c);if(c.e>=0)enNave[c.e].push(c)}
}
mover(0)

// ---------- A bordo ----------
let bordo=null
const local=(c,x,z)=>[(x-c.x)*c.u+(z-c.z)*c.v,(z-c.z)*c.u-(x-c.x)*c.v]
const abierta=c=>c.puerta>.75
function salon(c,x,z,r=0){const [a,b]=local(c,x,z);return abs(a)<LARGO/2-.1-r&&abs(b)<ANCHO/2-r}
// Lo que se pisa desde afuera: el ancho de la puerta, a la derecha de la marcha, hasta pasar la mitad de la cabina.
function umbral(c,x,z){const [a,b]=local(c,x,z);return abs(a)<.86&&b>-ANCHO/2&&b<ANCHO/2+.12}
const pie={y:0,c:null}
// Piso a la mano en un punto de la estación e: el más cercano a la cota y.
function apoyo(e,x,z,y,tope=.45){
 let m=tope+1e-6,h=null;pie.c=null
 const probar=(q,c)=>{const g=abs(q-y);if(g<m){m=g;h=q;pie.c=c}}
 if(bordo&&!abierta(bordo.c)){if(salon(bordo.c,x,z))probar(bordo.c.y,bordo.c);return h}
 for(const c of enNave[e.k])if(bordo?.c===c?salon(c,x,z)||umbral(c,x,z):!bordo&&abierta(c)&&umbral(c,x,z))probar(c.y,c)
 const [s,d]=e.L.sd(x,z),t=e.t(s);for(const [t0,t1,d0,d1,y0,y1] of e.losas)if(t>=t0&&t<=t1&&d>=d0&&d<=d1)probar(y0+(y1-y0)*max(0,min(1,(t-t0)/(t1-t0))),null)
 if(e.id==='paraiso'&&t<.2){const g=cotaEscalinata(x,z,suelo,true);if(g!==null)probar(g,null)}
 return h
}
estaciones.forEach((e,k)=>e.k=k)
let suelo=()=>0,tr=t=>t // los pone preparar(): así las cuadras no cargan la interfaz
const RUEDA=Array.from({length:8},(_,i)=>[cos(i*PI/4),sin(i*PI/4)]),ALTO=.25
const adentro=(e,x,z,r=0)=>{const [s,d]=e.L.sd(x,z),t=e.t(s);return t>-r&&t<e.fondo+r&&abs(d)<e.W+r}
// Muros de adentro: el frente con su puerta y el borde de las gradas contra el andén.
function muro(e,x,z,r,y){
 const [s,d]=e.L.sd(x,z),t=e.t(s),a=abs(d),[g0]=GRADA(e)
 if(t>-.3-r&&t<.3+r&&abs(d-e.puerta)>e.vano-r)return true
 if(t>.3-r&&t<2+r&&a>g0-r)return true // taquillas
 return t>e.va-r&&t<e.va+e.rampa+r&&a>g0-.25-r&&a<g0+r
}
function chocaEn(e,x,z,r,y){
 const h=apoyo(e,x,z,y)
 if(h===null){
  if(adentro(e,x,z,r))return true
  if(e.id==='paraiso'){const g=cotaEscalinata(x,z,suelo,true);if(g!==null)return g-y>.45&&g-y<3}
  return false
 }
 if(!bordo&&muro(e,x,z,r,h))return true
 for(const [a,b] of RUEDA){
  const u=x+a*r*.8,v=z+b*r*.8
  if(apoyo(e,u,v,h,.62)!==null)continue
  // Afuera de la nave se puede salir a donde el terreno quede a un escalón.
  if(!bordo&&!adentro(e,u,v)&&abs(suelo(u,v)+ALTO-h)<.5)continue
  return true
 }
 return false
}
const caja=e=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const s of [e.s0-2,-6,0,6,e.s1+2])for(const w of [-e.W-1,e.W+1]){const [x,z]=e.L.xz(max(e.s0-2,min(e.s1+2,s)),w);a=min(a,x);b=max(b,x);c=min(c,z);d=max(d,z)}if(e.id==='paraiso'){a=min(a,ESCALINATA[0]-1);c=min(c,ESCALINATA[2]-1);d=max(d,ESCALINATA[3]+1)}return {x0:a,x1:b,z0:c,z1:d}}
const camaraEn=(x,z,r)=>bordo?!salon(bordo.c,x,z,min(r,.2)):false
export const capas=estaciones.map(e=>({...caja(e),solo:true,e,
 piso:(x,z,y)=>apoyo(e,x,z,y),choca:(x,z,r,y)=>chocaEn(e,x,z,r,y),camara:camaraEn}))
const tiempo=s=>floor(s/60)+':'+String(floor(s%60)).padStart(2,'0')
// Segundos hasta la próxima estación y cuál es, desde la muestra de la cabina.
function falta(c){
 let i=c.i,n=0;const de=c.e;while(n<N&&(E[i]<0||E[i]===de)){i=(i+1)%N;n++}
 let q=S[i]-(hora+c.k*PASO)%VUELTA;if(q<0)q+=VUELTA;return [q,E[i]]
}
// La capa del viaje sólo existe alrededor de quien va en una cabina.
export const viaje={
 get x0(){return bordo?bordo.c.x-3:1e9},get x1(){return bordo?bordo.c.x+3:-1e9},get z0(){return bordo?bordo.c.z-3:1e9},get z1(){return bordo?bordo.c.z+3:-1e9},solo:true,
 piso(x,z,y){return bordo&&salon(bordo.c,x,z)&&abs(bordo.c.y-y)<=.45?bordo.c.y:null},
 choca(x,z,r){return !!bordo&&!abierta(bordo.c)&&!salon(bordo.c,x,z,min(r,.3))},
 camara:camaraEn,
 techo:()=>bordo?1.95:Infinity,
 abordo:()=>bordo?bordo.c.y:null,
 llevar(p,dt,cota){
  let a=0,b=0;const previa=bordo;bordo=null
  if(cota!==null&&cota!==undefined){
   const probar=c=>{if(bordo||abs(c.y-cota)>.6||!salon(c,p.x,p.z))return;[a,b]=local(c,p.x,p.z);bordo={c}}
   if(previa)probar(previa.c)
   if(!bordo)for(const l of enNave)for(const c of l)if(abierta(c))probar(c)
  }
  const y=bordo?.c.y;mover(dt)
  // Quien aparece adentro de una estación sin piso debajo o dentro de una taquilla (un viaje del mapa, una caída) sale a la puerta.
  if(!bordo&&!p.seat)for(const e of estaciones)if(abs(p.x-e.centro[0])<30&&abs(p.z-e.centro[1])<30){
   const [s,d]=e.L.sd(p.x,p.z),t=e.t(s);if(t>.35&&t<e.fondo-.7&&abs(d)<e.W-.5&&(cota===null||cota===undefined||muro(e,p.x,p.z,.15))){[p.x,p.z]=e.L.xz(e.s(-2.4),e.puerta);break}
  }
  if(!bordo)return null
  const c=bordo.c;a=max(-.78,min(.78,a));if(!abierta(c))b=max(-.72,min(.72,b))
  const x=c.x+c.u*a-c.v*b,z=c.z+c.v*a+c.u*b,r=[x-p.x,c.y-y,z-p.z];p.x=x;p.z=z
  return r
 },
 letrero(p){
  if(bordo){
   const [q,k]=falta(bordo.c),n=estaciones[k].nombre
   return 'TransMiCable · '+(abierta(bordo.c)?tr('Puertas abiertas'):tr('Próxima estación: {n}',{n}))+' · '+tiempo(q)
  }
  for(const e of estaciones)if(abs(p.x-e.centro[0])<40&&abs(p.z-e.centro[1])<40&&adentro(e,p.x,p.z))return 'TransMiCable · '+tr('Estación {nombre}',{nombre:e.nombre})
  return null
 }
}
export const aBordo=()=>bordo?.c??null
export function preparar(altura,traducir){suelo=altura;if(traducir)tr=traducir}
// Para fotos y pruebas.
export function adelantar(s){mover(s)}
