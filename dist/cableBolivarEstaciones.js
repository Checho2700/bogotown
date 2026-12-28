// Estaciones, pilonas, cables y cabinas del TransMiCable. Las medidas, los pisos y la marcha son los de cableBolivar.js.
import {estaciones,GRADA,CARRIL,ESCALINATA,RELLANO,HUELLA,cotaEscalinata,tramos,colgado} from './cableBolivar.js'
const {abs,atan2,ceil,cos,floor,hypot,max,min,sin,PI}=Math
const ACERO='#585e62',GRIS='#a4a6a3',CLARO='#d1ccc4',OSCURO='#353b40',VIDRIO='#40535b',ROJO='#b82e30',HORMIGON='#b1aea6',PISO='#a9a59c',BANDA='#c9a93c'
const TECHO={tunal:'#4c565b',juan:'#2e6e69',manitas:'#2e6e69',paraiso:'#3b4f58'}
const uv=p=>p.flatMap(([x,y,z])=>[x*.25+z*.16,z*.25+y*.23])

// ---------- Letras de trazo ----------
const glifos={
 A:[3,0,4,10,11],B:[0,1,2,3,4,5,6],C:[0,1,3,5],D:[0,1,2,3,5,6],
 E:[0,1,3,4,5],G:[0,1,2,3,4,5],I:[1,3,7,8],J:[1,2,6],L:[0,1,5],
 M:[0,2,5,6,12,13],N:[0,2,5,6,14,15],O:[0,1,2,3,5,6],P:[0,3,4,5,6],
 R:[0,3,4,5,6,15],S:[1,2,3,4,5],T:[3,7,8],U:[0,1,2,5,6],
 V:[5,6,16,17],Z:[1,3,18,19]
}
const trazos=[
 [0,0,0,.5],[0,0,1,0],[1,0,1,.5],[0,1,1,1],[0,.5,1,.5],[0,.5,0,1],[1,.5,1,1],
 [.5,0,.5,.5],[.5,.5,.5,1],[0,0,1,1],[1,0,1,.5],[1,.5,1,1],[0,1,.5,.5],
 [.5,.5,1,1],[0,1,.5,.5],[.5,.5,1,0],[0,.5,.5,0],[1,.5,.5,0],[0,0,.5,.5],[.5,.5,1,1]
]
export function texto(m,nombre,y,z,t,ancho,signo=1,color=CLARO){
 const inicio=min(ancho,nombre.length*.61*t)*.5
 for(const [i,letra] of [...nombre].entries()){
  const x=signo*(inicio-i*t*.61)
  for(const q of new Set(glifos[letra]??[])){
   const [ax,ay,bx,by]=trazos[q]
   m.tramo(color,x-signo*ax*t*.42,y+ay*t,z,x-signo*bx*t*.42,y+by*t,z,t*.031,t*.031,4)
  }
 }
}

// ---------- Nave ----------
// Piezas en (t, d): t entra desde la puerta. En el codo de Manitas las cajas largas se parten para seguir la curva.
function obra(k,e){
 const {altura}=k,W=(t,y,d)=>{const [x,z]=e.L.xz(e.s(t),d);return [x,y-altura(x,z),z]},signo=e.entra // el sentido de t voltea las caras
 const quad=(c,a,b,g,h)=>{const p=signo>0?[a,b,g,h]:[h,g,b,a];k.b.face('solid',p,c,uv(p))}
 const cortes=(t0,t1)=>{if(e.id!=='manitas')return [t0,t1];const l=[t0];for(let t=t0+2.6;t<t1-1;t+=2.6)if(abs(e.s(t))<11)l.push(t);l.push(t1);return l}
 function caja(c,t0,t1,y0,y1,d0,d1){
  const l=cortes(t0,t1)
  for(let i=1;i<l.length;i++){
   const a=l[i-1],b=l[i]
   quad(c,W(a,y1,d0),W(b,y1,d0),W(b,y1,d1),W(a,y1,d1))
   quad(c,W(a,y0,d1),W(b,y0,d1),W(b,y0,d0),W(a,y0,d0))
   quad(c,W(a,y0,d0),W(b,y0,d0),W(b,y1,d0),W(a,y1,d0))
   quad(c,W(b,y0,d1),W(a,y0,d1),W(a,y1,d1),W(b,y1,d1))
  }
  quad(c,W(t0,y0,d1),W(t0,y0,d0),W(t0,y1,d0),W(t0,y1,d1))
  quad(c,W(t1,y0,d0),W(t1,y0,d1),W(t1,y1,d1),W(t1,y1,d0))
 }
 const tubo=(c,a,b,r,s=r,l=5)=>k.b.rod('solid',c,W(...a),W(...b),r,s,l)
 return {W,quad,caja,tubo}
}
const pie=(k,e)=>{let y=1e9;for(let i=0;i<=8;i++)for(const d of [-e.W,0,e.W])y=min(y,k.altura(...e.L.xz(e.s0+(e.s1-e.s0)*i/8,d)));return y-1}
export function* estacion(k,e,n){
 const {caja,quad,W,tubo}=obra(k,e),F=e.fondo,V=e.va,A=e.anden,G=e.piso,w=e.W,H=e.cable+3.5,base=pie(k,e),[g0,g1]=GRADA(e),terminal=e.vuelta!==undefined
 const O=BOCA+.1,techo=TECHO[e.id]
 if(!n){
  caja(HORMIGON,0,F,base,A+.9,-w,w);caja(VIDRIO,0,F,A+.9,H-.6,-w+.15,w-.15);caja(techo,-.8,F+.8,H-.6,H,-w-.6,w+.6)
  for(const t of e.bocas)caja(ROJO,...t,A-.8,e.cable+1.7,-O,O)
  return
 }
 // Zócalo de concreto: costados, fondo y el frente con su puerta.
 for(const m of [-1,1])caja(HORMIGON,0,F,base,A+.85,m>0?w-.3:-w,m>0?w:-w+.3)
 caja(HORMIGON,F-.3,F,base,A-.35,-w+.3,w-.3)
 const p0=e.puerta-e.vano,p1=e.puerta+e.vano,D=min(A-.55,G+2.7)
 caja(HORMIGON,0,.3,base,A+.85,-w+.3,p0);caja(HORMIGON,0,.3,base,A+.85,p1,w-.3);caja(HORMIGON,0,.3,D,A-.45,p0,p1);caja(e.id==='paraiso'?'#c98a35':OSCURO,-.18,.3,D-.02,D+.35,p0-.35,p1+.35)
 for(const p of [p0,p1])caja(e.id==='paraiso'?'#c98a35':OSCURO,-.18,.3,base,D,p-.18,p+.18)
 yield
 // Pisos: vestíbulo, andenes, foso de las cabinas y gradas.
 caja(PISO,-1.1,V,base,G,-g1,g1);caja(PISO,V,F-.3,base,G,-w+.3,w-.3)
 for(const m of [-1,1]){
  const r=(c,t0,t1,y0,y1,d0,d1)=>caja(c,t0,t1,y0,y1,m>0?d0:-d1,m>0?d1:-d0)
  r(PISO,V+.1,F-.3,A-.35,A,BOCA,g0-.25);r(PISO,V+e.rampa,F-.3,A-.35,A,g0-.25,w-.3)
  r(BANDA,V+.6,F-1,A,A+.012,BOCA+.08,BOCA+.42)
  const N=ceil(e.sube/.17),h=e.sube/N,g=e.rampa/N
  yield
  if(n===2)for(let i=0;i<N;i++){r(i%2?'#b9b5ab':'#aeaaa0',V+i*g,V+(i+1)*g+.02,G+i*h-.12,G+(i+1)*h,g0,g1);if(i%24===23)yield}
  else{const c=[W(V,G,m*g0),W(V+e.rampa,A,m*g0),W(V+e.rampa,A,m*g1),W(V,G,m*g1)];m>0?quad(PISO,...c):quad(PISO,...c.reverse())}
  // Antepecho entre la grada y el andén, y pasamanos.
  yield
  const M=max(1,Math.round(e.rampa/2.4));for(let i=0;i<M;i++){const t0=V+e.rampa*i/M,t1=V+e.rampa*(i+1)/M,y0=G+e.sube*i/M,y1=G+e.sube*(i+1)/M;r(HORMIGON,t0,t1,y0-.3,A,g0-.25,g0-.05);if(n===2)tubo(ACERO,[t0,y0+.95,m*(g0-.02)],[t1,y1+.95,m*(g0-.02)],.03);tubo(ACERO,[t0,A+1.05,m*(g0-.15)],[t1,A+1.05,m*(g0-.15)],.03)}
  yield
 }
 caja('#77756f',terminal?e.t(e.vuelta)-CARRIL-1.2:.3,F,A-.75,A-.62,-BOCA,BOCA)
 if(terminal){caja(PISO,V+.1,e.t(e.vuelta)-CARRIL-1.01,A-.35,A,-g0+.25,g0-.25);tubo(ACERO,[V+.15,A+1.05,-g0+.2],[V+.15,A+1.05,g0-.2],.035);tubo(ACERO,[V+.15,A+.55,-g0+.2],[V+.15,A+.55,g0-.2],.03);for(let d=-g0+.3;d<g0;d+=1.6)tubo(ACERO,[V+.15,A,d],[V+.15,A+1.05,d],.03)}
 else for(const m of [-1,1]){tubo(ACERO,[V+.15,A+1.05,m*BOCA],[V+.15,A+1.05,m*(g0-.2)],.035);tubo(ACERO,[V+.15,A,m*BOCA],[V+.15,A+1.05,m*BOCA],.035)}
 yield
 // Celosía de los costados: parales y tabletas inclinadas, con aire entre ellas.
 const alto=H-.7-(A+.85),filas=n===2?9:4
 for(const m of [-1,1]){
  for(let t=.15;t<=F;t+=(F-.3)/(n===2?18:7))caja(GRIS,t-.045,t+.045,A+.85,H-.6,m>0?w-.16:-w+.04,m>0?w-.04:-w+.16)
  yield
  for(let i=0;i<filas;i++){const y=A+1+i*alto/filas;caja(i%3===1?'#8fa3a6':'#c3c9c8',.1,F-.1,y,y+(n===2?.24:.5),m>0?w+.02:-w-.06,m>0?w+.06:-w-.02);if(i%3===2)yield}
  yield
 }
 // Testeros: celosía a los lados de la boca y la cenefa con el nombre.
 for(const [t,s] of [[.12,-1],[F-.12,1]]){
  for(const m of [-1,1])for(let i=0;i<filas;i++){const y=A+1+i*alto/filas,a=O+.35,z=w-.2;caja('#c3c9c8',t-.03,t+.03,y,y+(n===2?.24:.5),m>0?a:-z,m>0?z:-a)}
  for(const d of [-w+.1,-O-.3,O+.3,w-.1])caja(OSCURO,t-.12,t+.12,A+(s<0?.85:-.35),H-.6,d-.12,d+.12)
  caja(OSCURO,t-.14,t+.14,H-1.55,H-.6,-w,w);yield
 }
 // Cubierta. La del Mirador es facetada, con la cumbrera en diagonal.
 if(e.id==='paraiso'){
  const L=[[-1.2,-w-1],[F+1.2,-w-1],[F+1.2,w+1],[-1.2,w+1]],c=[[9,2.4],[F-8,-2.4]],y=H-.55,Y=H+2.1,q=([t,d],h)=>W(t,h,d),tri=(co,a,b,g)=>{const p=signoCara(e,[a,b,g]);k.b.face('solid',p,co,uv(p))}
  caja(techo,-1.2,F+1.2,H-.65,H-.5,-w-1,w+1)
  tri('#33454e',q(L[0],y),q(c[0],Y),q(L[3],y));tri('#465d67',q(L[3],y),q(c[0],Y),q(c[1],Y));tri('#3b4f58',q(L[3],y),q(c[1],Y),q(L[2],y));tri('#2f4049',q(L[2],y),q(c[1],Y),q(L[1],y));tri('#435862',q(L[1],y),q(c[1],Y),q(c[0],Y));tri('#384b54',q(L[1],y),q(c[0],Y),q(L[0],y))
 }else{caja(techo,-.9,F+.9,H-.6,H,-w-.7,w+.7);if(n===2)for(let t=2;t<F;t+=4)caja('#3d807a',t-.05,t+.05,H,H+.09,-w-.7,w+.7)}
 yield
 // Máquina: carcasa roja sobre los cables, y la boca que sale de la nave hacia la línea, sobre su columna.
 const m0=terminal?e.t(e.vuelta)-CARRIL-1.6:.2
 caja(ROJO,m0,F-.2,e.cable+.35,e.cable+1.65,-O+.6,O-.6)
 yield
 for(const d of [-3.1,3.1])caja(ACERO,m0,F-.2,e.cable+.05,e.cable+.35,d-.35,d+.35)
 for(let t=m0+2;t<F-1;t+=7)caja(OSCURO,t-.12,t+.12,e.cable+1.6,H-.6,-.5,.5)
 for(const [t0,t1] of e.bocas){
  yield
  caja(ROJO,t0,t1,A-.62,A-.4,-O,O);caja(ROJO,t0,t1,e.cable+.4,e.cable+1.8,-O,O)
  for(const m of [-1,1]){caja(ROJO,t0,t1,A-.62,A+.75,m>0?O-.12:-O,m>0?O:-O+.12);for(const t of [t0+.1,(t0+t1)/2,t1-.1])caja(OSCURO,t-.07,t+.07,A+.7,e.cable+.45,m>0?O-.12:-O,m>0?O:-O+.12)}
 }
 for(const q of e.columnas){const [t,d,r]=q,[x,z]=e.L.xz(e.s(t),d),y=k.altura(x,z);k.b.rod('solid','#9b978d',[x,-.6,z],[x,A-.55-y,z],r,r*1.25,8)}
 yield
 yield
 // Taquillas, bancas y mapa de la línea.
 for(const m of [-1,1]){const a=m>0?g0:-g1,b=m>0?g1:-g0;caja('#8d2a2c',.35,2,G,G+1.05,a,b);caja(VIDRIO,.4,1.95,G+1.05,min(G+2.1,A-.6),a+.06,b-.06)}
 if(n===2){
  for(const m of [-1,1])for(let t=V+e.rampa+2;t<F-3;t+=6){const d=m*(w-.75);caja('#7b8488',t,t+2.2,A+.42,A+.5,d-.24,d+.24);for(const q of [t+.2,t+2])caja(ACERO,q-.04,q+.04,A,A+.42,d-.2,d+.2)}
  yield
  const marco={tramo:(c,x,y,z,X,Y,Z,r,s,l)=>k.b.rod('solid',c,W(z,y,x*signo2(e)),W(Z,Y,X*signo2(e)),r,s,l)}
  texto(marco,e.nombre.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase(),H-1.36,-.2,.62,2*w-2,1,'#f1efe9')
 }
 yield
}
const signo2=e=>e.entra,signoCara=(e,p)=>e.entra>0?p:p.reverse()
// Media boca: hasta dónde llega el foso a cada lado.
export const BOCA=CARRIL+1.01
// Bocas rojas [t0,t1] y columnas [t,d,radio] que chocan afuera de la nave.
for(const e of estaciones){
 const dentro=e.vuelta===undefined;e.bocas=[[e.fondo-.3,e.fondo+6]];e.columnas=[[e.fondo+3.2,0,.75]]
 if(dentro){e.bocas.push([-3.6,.3])}
}
export function murosEstacion(e,rect){
 const r=(t0,t1,d0,d1)=>{const L=Math.abs(t1-t0),n=e.id==='manitas'&&L>4?18:1;for(let i=0;i<n;i++){const a=e.s(t0+(t1-t0)*i/n),b=e.s(t0+(t1-t0)*(i+1)/n),[x,z]=e.L.xz(a,(d0+d1)/2),[X,Z]=e.L.xz(b,(d0+d1)/2);rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),abs(d1-d0),atan2(Z-z,X-x),0,false)}}
 r(0,e.fondo,e.W-.3,e.W);r(0,e.fondo,-e.W,-e.W+.3);r(e.fondo-.3,e.fondo,-e.W,e.W);r(0,.3,-e.W,e.puerta-e.vano);r(0,.3,e.puerta+e.vano,e.W)
 for(const [t,d,q] of e.columnas)r(t-q,t+q,d-q,d+q)
}
export const enPlanta=(e,x,z,m=0)=>{const [s,d]=e.L.sd(x,z);return s>e.s0-m&&s<e.s1+m&&abs(d)<e.W+m}

// ---------- Escalinata pintada del Mirador ----------
const PINTURA=['#3f6f92','#4c8f80','#b0607a','#705a8a','#c08850','#5a96a6','#83a062','#a04f60']
// El rellano queda hasta 3 m sobre la ladera: murete a cada lado, de la última grada al muro de la estación. [z, hacia afuera, x final]
const MURETES=[[ESCALINATA[2],-1,-4042.9],[ESCALINATA[3],1,-4039.4]]
export function* escalinata(k,n){
 const [x0,x1,z0,z1]=ESCALINATA,A=k.altura,lados=n===2?8:4,q=(z1-z0)/lados,c=(co,p,m='solid')=>{const r=p.map(([x,y,z])=>[x,y-A(x,z),z]);k.b.face(m,r,co,uv(p))}
 const Y=(x,z)=>cotaEscalinata(x,z,A)
 for(let i=0;i<17;i++)for(let j=0;j<lados;j++){
  const a=x0+i*HUELLA,b=a+HUELLA,p=z0+j*q,r=p+q,y=[p,r].map(z=>Y(a+.01,z)),f=[p,r].map(z=>i?Y(a-.01,z):A(a,z)-.3)
  // Bandas diagonales: el color corre un puesto por grada.
  c((i+j)%3?'#b9a79c':'#a98274',[[a,y[0],p],[a,y[1],r],[b,y[1],r],[b,y[0],p]],'pavers')
  if(y[0]-f[0]>.02||y[1]-f[1]>.02)c(PINTURA[(i+j*2+(j>>1))%PINTURA.length],[[a,f[0],p],[a,f[1],r],[a,y[1],r],[a,y[0],p]])
  if(i%3===2&&j===lados-1)yield
 }
 const y=ESCALINATA[5]-.006;for(let j=0;j<4;j++){const p=z0+j*(z1-z0)/4,r=p+(z1-z0)/4;c('#b3796a',[[x1,y,p],[x1,y,r],[RELLANO-2.5,y,r],[RELLANO-2.5,y,p]],'pavers')}
 for(const [z,s,xf] of MURETES){
  const h=ESCALINATA[5]+.45,m=ceil((xf-x1)/3),o=z+s*.22;for(let i=0;i<m;i++){const a=x1+(xf-x1)*i/m,b=x1+(xf-x1)*(i+1)/m;for(const [e,f] of [[o,s],[z,-s]]){const p=[[a,min(A(a,e),y)-.4,e],[b,min(A(b,e),y)-.4,e],[b,h,e],[a,h,e]];c('#b9a88f',f>0?p:p.reverse())}const w=[[a,h,max(z,o)],[b,h,max(z,o)],[b,h,min(z,o)],[a,h,min(z,o)]];c('#cbbfae',w)}
 }
 yield
 // Costados: muro bajo hacia el museo y mural de casitas hacia la calle de arriba.
 for(const [z,s] of [[z0,-1],[z1,1]])for(let i=0;i<8;i++){
  if(i%4===0)yield
  const a=x0+i*2,b=a+2,f=x=>max(Y(x,z-s*.05),A(x,z)),g=s>0?1.5:.45,h=[f(a),f(b)]
  const lo=[A(a,z)-.4,A(b,z)-.4];for(const [e,m] of [[z+s*.22,s],[z,-s]]){const p=[[a,lo[0],e],[b,lo[1],e],[b,h[1]+g,e],[a,h[0]+g,e]];c(s>0&&m<0?'#d9c9a8':'#b9a88f',m>0?p:p.reverse())}
  c('#cbbfae',s>0?[[a,h[0]+g,z+.22],[b,h[1]+g,z+.22],[b,h[1]+g,z],[a,h[0]+g,z]]:[[a,h[0]+g,z],[b,h[1]+g,z],[b,h[1]+g,z-.22],[a,h[0]+g,z-.22]])
  // Casas del barrio en el mural, que mira a la escalinata.
  if(s>0&&n)for(let j=0;j<3;j++){const u=a+.08+j*.64,l=(h[0]+h[1])/2+.12,t=.5+((i*3+j*5)%4)*.2,e=z-.012-j*.002,co=PINTURA[(i*3+j)%8];c(co,[[u+.56,l,e],[u,l,e],[u,l+t,e],[u+.56,l+t,e]]);c('#f0e4c8',[[u+.36,l+t*.5,e-.006],[u+.2,l+t*.5,e-.006],[u+.2,l+t*.8,e-.006],[u+.36,l+t*.8,e-.006]])}
 }
 yield
}
export function murosEscalinata(rect){const [x0]=ESCALINATA;for(const [z,s,xf] of MURETES)rect((x0+xf)/2,z+s*.11,xf-x0,.22,0,0,false)}

// ---------- Línea ----------
const celda=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
const sectores=new Map(),en=(x,z)=>{const id=celda(x,z);if(!sectores.has(id))sectores.set(id,{cables:[],pilas:[]});return sectores.get(id)}
for(const t of tramos){
 const q=ceil(t.l/13);for(let j=0;j<q;j++){const [x,,z]=colgado(t,(j+.5)/q,0);en(x,z).cables.push([t,j/q,(j+1)/q])}
 if(!estaciones.some(e=>enPlanta(e,t.a[0],t.a[1],1)))en(t.a[0],t.a[1]).pilas.push(t)
}
export const celdasLinea=[...sectores.keys()]
export const pilonas=[...sectores.values()].flatMap(s=>s.pilas.map(t=>[t.a[0],t.a[1]]))
export function* linea(k,id,n){
 const q=sectores.get(id);if(!q)return
 const v=([x,y,z])=>[x,y-k.altura(x,z),z];let i=0
 for(const [t,a,b] of q.cables){
  for(const s of [-CARRIL,CARRIL])k.b.rod('solid',OSCURO,v(colgado(t,a,s)),v(colgado(t,b,s)),n?.036:.055,n?.036:.055,4)
  if(++i%9===0)yield
 }
 yield
 for(const t of q.pilas){pilona(k,t,n);yield}
}
// Base de la pilona: la de la Calle 67C Bis cabe apenas entre la calzada y la plaza.
const zapata=([x,z])=>abs(x+3201.7)<1&&abs(z-16846.3)<1?[1.5,1.5]:[3.5,3]
export function murosPilonas(id,rect){for(const {a,b} of sectores.get(id)?.pilas??[]){const [l,w]=zapata(a);rect(a[0],a[1],l,w,atan2(b[1]-a[1],b[0]-a[0]),0,false)}}
function pilona(k,{a,b},n){
 const [x,z,h]=a,m=k.marco(x,z,atan2(b[1]-z,b[0]-x)),y=k.altura(x,z)
 {const [l,w]=zapata(a);m.caja(GRIS,0,y-.5,0,l,1.44,w)}
 m.tramo(GRIS,0,y-.12,0,0,h-.35,0,.8,.325,8)
 m.caja(ACERO,0,h-1.1,0,1.68,.54,5.5)
 if(!n)return
 m.tramo(ACERO,0,h-4.6,0,0,h-1.1,2.5,.12)
 m.tramo(ACERO,0,h-4.6,0,0,h-1.1,-2.5,.12)
 for(const s of [-1,1]){
  // Balancín con sus poleas, por dentro del cable: las cabinas pasan por fuera.
  m.caja(ACERO,0,h-.5,s*(CARRIL-.28),6.3,.24,.2)
  for(let u=-2.65;u<2.7;u+=.87)m.tramo(OSCURO,u,h-.24,s*(CARRIL-.2),u,h-.24,s*(CARRIL-.02),.2,.2,8)
 }
 if(n===2)for(let j=y+.45;j<h-1.6;j+=.38)m.tramo(CLARO,-.18,j,.87,.24,j,.87,.027)
}

// ---------- Cabina ----------
// Origen en el centro del piso; x hacia adelante y la puerta a la derecha (z positivo).
export function cabina(b,n){
 const c=(co,p)=>b.face('solid',p,co,uv(p)),v=[[-1.02,-.74],[-.74,-1.02],[.74,-1.02],[1.02,-.74],[1.02,.74],[.74,1.02],[-.74,1.02],[-1.02,.74]]
 const aro=(j,y,r)=>{const [x,z]=v[(j+8)%8];return [x*r,y,z*r]},faja=(co,y0,r0,y1,r1,saltar)=>{for(let j=0;j<8;j++)if(j!==saltar){const p=[aro(j,y0,r0),aro(j+1,y0,r0),aro(j+1,y1,r1),aro(j,y1,r1)];c(co,p.reverse())}}
 faja('#8f2426',-.22,.86,0,1);faja(ROJO,0,1,.78,1.02,n?5:-1);faja(ROJO,1.98,1.02,2.32,.74)
 const tapa=(co,y,r,arriba)=>{const p=Array.from({length:8},(_,j)=>aro(j,y,r));for(let j=1;j<7;j++){const t=[p[0],p[j],p[j+1]];c(co,arriba?t.reverse():t)}}
 tapa('#a83034',2.32,.74,true);tapa('#5d2022',-.22,.86,false)
 if(!n){faja('#33434a',.78,1.02,1.98,1.02)}
 else{
  // Se ve de lado a lado: parales, piso, cielo y dos bancas.
  tapa('#6d7274',.004,.99,true);tapa('#d9d5cc',1.97,1,false)
  for(let j=0;j<8;j++)b.rod('solid',OSCURO,aro(j,.76,1.02),aro(j,2,1.02),.035,.035,4)
  for(const s of [-1,1]){b.box('solid','#3d4b57',s*.72,.36,-.12,.36,.1,1.2);b.box('solid','#3d4b57',s*.72,.18,-.12,.3,.32,1.1)}
  for(let j=0;j<8;j++)if(j!==5){const p=[aro(j,.05,.985),aro(j,.78,1),aro(j+1,.78,1),aro(j+1,.05,.985)];c('#c9c4ba',p.reverse())}
 }
 b.rod('solid',ACERO,[0,2.3,0],[0,3.15,0],.055,.055,5);b.box('solid',ACERO,0,3.32,0,.9,.36,.2)
}
// Una hoja de la puerta: corre hacia atrás o hacia adelante.
export function hoja(b){
 const L=.74,z=1.045,c=(co,p)=>{b.face('solid',p,co,uv(p));b.face('solid',[...p].reverse(),co,uv(p))}
 c(ROJO,[[-L/2,.02,z],[L/2,.02,z],[L/2,.78,z],[-L/2,.78,z]])
 for(const x of [-L/2+.03,L/2-.03])b.box('solid',OSCURO,x,1.38,z,.06,1.2,.05)
}
