// Patio de la carrilera entre el convento de Sanfaçon y la Estación de la Sabana, según la aérea: la vía principal que llega a los andenes,
// el apartadero con vagones viejos, la trocha de tierra, el prado con su bosque, las dos carpas blancas, las bodegas de techo verde y, tras
// la tapia, el patio de asfalto del colegio con su jardín, su cancha, su cobertizo y sus carros. Llega hasta x=640: de ahí hacia el oriente
// (la cancha de fútbol y el triángulo de vuelta) es la celda 3_32. Las piezas de dibujo son las de centroHitos.js y parquesSalitre.js.
import {tools} from './parquesSalitre.js'
import {cancha,explanada} from './predioPolicia.js'
import {dibujarRieles} from './crucesEspeciales.js'
import {herramientas} from './nacional.js'
import {lote,dibujarLote} from './almacenesMarcas.js'
import {taller,fachada,P} from './centroHitos.js'
import {orienta} from './martiresSitios.js'
const {hypot,atan2,PI,max,min,round,floor,cos,sin}=Math
const PATIO='2_32',SUR='2_33'
export const celdasPatio=[PATIO,SUR]
// Un lote de dos pisos que el catastro pone sobre la cancha del colegio: en la aérea no hay nada.
const sobra=2219238925
export const sustituye=(id,celda)=>celda===PATIO&&id===sobra
export const huellasCentro=id=>id===sobra?[]:undefined
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)s=!s}return s}
const azar=(a,b=0)=>{const h=sin(a*12.9898+b*78.233)*43758.5453;return h-floor(h)}
const aTramo=(x,z,[a,b],[c,d])=>{const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return hypot(x-a-t*u,z-b-t*v)}
const aLinea=(x,z,l)=>l.slice(1).reduce((m,q,i)=>min(m,aTramo(x,z,l[i],q)),1e9)

// ---------- Trazo ----------
// Vías: la principal empata con la que baja de la Calle 19 (calle19.js) y se abre en dos hacia los andenes de la estación (patrimonioCentro.js).
const cruceV=[576.4,8052]
export const vias=[
 [[588.4,7979.1],[588.6,7990],[587.4,8004],[584.4,8020],[580.6,8036],cruceV,[572.6,8072],[569.6,8092],[565.6,8122],[560.4,8160],[554.2,8201],[546.6,8252.2]],
 [cruceV,[574.6,8072],[573.2,8092],[570.8,8122],[567.6,8160],[563.4,8203],[556.2,8253.6]],
 [[569.6,8092],[566.4,8098],[562.6,8106],[560,8116],[557.2,8130],[553.4,8152],[551.6,8162],[548.4,8173],[543.4,8185],[536,8197],[527,8208]],
 [[546,8179.4],[538,8186.6],[528,8193],[519,8199.6],[511,8208]]
]
const tapia=[[572,7975],[573.6,7992],[573.6,8010],[572.4,8028],[569.4,8046],[563.8,8066],[556,8082.6],[549.4,8093.4],[520,8091.4],[492.6,8089.6]]
// El borde oriental va ondulado y sembrado: la celda acaba ahí, pero no el prado.
const prado=[[572.4,7976.4],[598,7976.4],[613,7981],[626,7983.6],[634.6,7986],[638.4,7996],[635.4,8009],[638.6,8022],[634.6,8036],[638.2,8050],[635.8,8064],[638.4,8078],[633.8,8092],[628.6,8106],[621.4,8118],[617.4,8128],[616.4,8140.8],[606.8,8140.2],[606,8158],[578.8,8156.6],[575.2,8183],[568.8,8196.4],[567.8,8205],[482,8205],[474.6,8184],[470.8,8160],[473,8130],[478.4,8108],[484,8094],[492.6,8090.2],[520,8092],[549.8,8094],[556.6,8083],[564.4,8066.2],[570,8046],[573,8028],[574.2,8010],[574.2,7992]]
const pradoSur=[[482,8205],[567.8,8205],[561.4,8250],[559,8253.6],[543.6,8252.4],[536,8234.4],[528.4,8234.4],[525.6,8254.4],[516.8,8254],[529,8206],[503,8206],[498.6,8246],[489.6,8246]]
const trocha=[[554.6,8186],[555.4,8172],[557,8154],[566,8145],[582,8139.6],[596,8129],[608,8114],[622.4,8103.6],[633.4,8092]]
const asfalto=[[525,8036.6],[536,8033.6],[548,8035.4],[562,8042],[568.4,8046.4],[562.8,8065.6],[555,8082],[548.6,8092.6],[520,8090.6],[493,8088.8],[491,8076],[490.4,8060],[491.8,8037]]
const jardin=[[536,7996.4],[550.6,7995.4],[566,8000],[570.6,8008],[570,8026],[567,8038],[561,8040.4],[548,8033.6],[536.4,8031.6],[533.4,8022],[535,8008]]
const atrio=[[544,7961],[552.6,7962.6],[551.6,7994],[540.6,7992.6],[545,7985]],entrada=[[552.8,7962.6],[566.4,7964],[571.4,7980],[571.6,7998],[556,7996.6],[551.8,7994]]
const cobertizo=[[552.8,8044.6],[565.6,8049.4],[546.8,8089.6],[534.8,8084]]
const bodegas=[[[[579,8157.4],[598.6,8160],[596.2,8184.6],[575.6,8182]],6.4,'#5f8a6e','#b9b7a6'],[[[600.2,8160.4],[610.6,8162],[606.2,8188.6],[597.4,8187.2]],5.2,'#7d9468','#b9b7a6'],[[[608,8141.8],[615.6,8142.6],[613.8,8159.4],[606.8,8158.6]],3.8,'#8fa3ad','#9a8f7c']]
const carpa={c:[496.7,8148.8],a:28.6,b:19,g:.33,picos:[[481.8,8143.2],[502.8,8150.6]]},carpita=[[477.4,8168.4],[499.2,8176],[495.6,8184],[473.6,8176.6]]
const parqueo=lote({id:'Patio de Sanfaçon',pisos:[],suelo:.2,filas:[[[570.4,7981],[570.6,7996],1,.8]]}),parqueoVia=lote({id:'Patio de la carrilera',pisos:[],suelo:.16,filas:[[[531.6,8182],[533.4,8161],1,.75]]})
export const parqueaderos=[parqueo,parqueoVia]
// Vagones del apartadero: [vía, metros desde el arranque, largo, tipo]. 0 furgón, 1 góndola, 2 plataforma.
const vagones=[[2,18,11.4,0],[2,30.4,11.4,1],[2,42.8,12.6,0],[2,56,9.6,2]]
const enVia=(l,s)=>{for(let i=1;i<l.length;i++){const [a,b]=[l[i-1],l[i]],h=hypot(b[0]-a[0],b[1]-a[1]);if(s<=h||i===l.length-1)return [[a[0]+(b[0]-a[0])*s/h,a[1]+(b[1]-a[1])*s/h],[(b[0]-a[0])/h,(b[1]-a[1])/h]];s-=h}}
const rumbo=([v,s,l])=>{const [a]=enVia(vias[v],s),[b]=enVia(vias[v],s+l);return [a,b]}
const planta=q=>{const F=orienta(q[0],q[1]),w=hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),d=hypot(q[3][0]-q[0][0],q[3][1]-q[0][1]);return {F,u:w/2,v:d/2,w,d}}
const caja=(F,u,v,w,d)=>[P(F,u-w/2,v-d/2),P(F,u+w/2,v-d/2),P(F,u+w/2,v+d/2),P(F,u-w/2,v+d/2)]

// ---------- Árboles ----------
// Bosque del centro, hilera de la tapia, jardín del colegio y árboles sueltos del potrero de las carpas.
const macizos=[[[[588,8010],[601,8004],[612,8026],[634,8046],[635,8064],[629,8078],[612,8098],[598,8116],[584,8126],[582,8100],[587,8070],[590,8040]],34,4.6],[[[598,7980],[634,7988],[635,8006],[612,8002],[600,7996]],7,6],[jardin,8,5],[[[494,8093],[548,8096],[546,8112],[500,8110]],9,5.4],[[[512,8112],[546,8114],[541,8150],[530,8176],[516,8182],[528,8150]],12,6],[[[632,8000],[638,8004],[637,8074],[632,8086]],9,6.4],[[[500,8186],[540,8190],[536,8203],[498,8203]],6,7]]
const estorba=(x,z)=>vias.some(l=>aLinea(x,z,l)<3.4)||aLinea(x,z,trocha)<3.6||aLinea(x,z,tapia)<1.6||dentro(cobertizo,x,z)||bodegas.some(b=>aLinea(x,z,[...b[0],b[0][0]])<2.4||dentro(b[0],x,z))||[[619,8079],[617,8092]].some(q=>hypot(x-q[0],z-q[1])<11)||hypot((x-carpa.c[0])/31,(z-carpa.c[1])/23)<1
export const arboles=[]
for(const [k,[r,cuantos,lejos]] of macizos.entries()){
 const x0=min(...r.map(q=>q[0])),x1=max(...r.map(q=>q[0])),z0=min(...r.map(q=>q[1])),z1=max(...r.map(q=>q[1]));let n=0
 for(let i=0;i<900&&n<cuantos;i++){const x=round((x0+(x1-x0)*azar(i+k*31,1))*10)/10,z=round((z0+(z1-z0)*azar(i+k*17,2))*10)/10;if(!dentro(r,x,z)||estorba(x,z)||arboles.some(q=>hypot(q[0]-x,q[1]-z)<lejos))continue;arboles.push([x,z,k===2?6+floor(azar(i,3)*3):7+floor(azar(i,3)*6),[0,3,5,1][floor(azar(i,4)*4)]]);n++}
}
export function arboladoOnce(id,d){
 if(!celdasPatio.includes(id))return
 const lisos=[prado,pradoSur,asfalto,entrada]
 d[3]=d[3].filter(([x,z])=>!lisos.some(r=>dentro(r,x,z)))
 for(const q of arboles)if(celdaDe(q)===id)d[3].push([...q])
}

// ---------- Dibujo ----------
const partir=(l,paso)=>l.slice(1).reduce((o,b,i)=>{const a=l[i],n=max(1,Math.ceil(hypot(b[0]-a[0],b[1]-a[1])/paso));for(let j=1;j<=n;j++)o.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n]);return o},[l[0]])
// Lo que cae en cada celda: el punto medio de cada tramo manda.
const deCelda=(l,id)=>{const o=[];let q=[];for(let i=1;i<l.length;i++){if(celdaDe([(l[i][0]+l[i-1][0])/2,(l[i][1]+l[i-1][1])/2])===id){if(!q.length)q.push(l[i-1]);q.push(l[i])}else if(q.length){o.push(q);q=[]}}if(q.length)o.push(q);return o}
function* cinta(s,l,ancho,h,c,m){for(let i=1;i<l.length;i++){const [a,b]=[l[i-1],l[i]],u=b[0]-a[0],v=b[1]-a[1],n=hypot(u,v),p=-v/n*ancho/2,q=u/n*ancho/2;yield* explanada(s,[[a[0]+p,a[1]+q],[b[0]+p,b[1]+q],[b[0]-p,b[1]-q],[a[0]-p,a[1]-q]],h,c,m)}}
// De lejos el prado va en triángulos grandes, un poco más altos para que el terreno no los corte.
function* pasto(s,q,c){
 if(s.n===2){yield* explanada(s,q,.12,c,'grass');return}
 const tope=s.n?34:58,cola=s.T.ShapeUtils.triangulateShape(q.map(p=>new s.T.Vector2(...p)),[]).map(t=>t.map(i=>q[i]))
 while(cola.length){const t=cola.pop(),l=t.map((p,i)=>hypot(p[0]-t[(i+1)%3][0],p[1]-t[(i+1)%3][1])),j=l.indexOf(max(...l));if(l[j]>tope){const a=t[j],b=t[(j+1)%3],e=t[(j+2)%3],o=[(a[0]+b[0])/2,(a[1]+b[1])/2];cola.push([a,o,e],[o,b,e]);continue}s.ground(t,s.n?.13:.16,c,'grass')}
 yield
}
function vagon(k,q){
 const [a,b]=rumbo(q),F=orienta(a,b),L=q[2]-.5,y=max(k.altura(...a),k.altura(...b))+.24,c=['#6b4030','#7a4a36','#5a4a40'][q[1]%3|0],n=k.n
 k.caja(F,L/2,0,L,2.5,y+.62,y+.95,'solid','#2c2a28');if(n===2)k.losa(k.rect(F,L/2,0,L,2.5),y+.62,'solid','#201f1e',false)
 if(q[3]===0){k.caja(F,L/2,0,L-.3,2.5,y+.95,y+3.3,'solid',c,null);k.aguas(F,L/2,0,L-.3,2.5,y+3.3,.35,true,'#4d3a30',c,.06,'solid')}
 else if(q[3]===1){for(const s of [-1,1]){k.caja(F,L/2,s*1.2,L-.3,.12,y+.95,y+2.1,'solid',c);k.caja(F,L/2+s*(L/2-.2),0,.12,2.5,y+.95,y+2.1,'solid',c)}k.caja(F,L/2,0,L-.5,2.3,y+.9,y+1.5,'solid','#4a4038')}
 else if(n)for(const u of [.24,.5,.72])k.caja(F,L*u,.1,1.7,1.9,y+.95,y+1.6+u,'solid',['#5d5a56','#7a4a36','#66605a'][round(u*4)%3])
 if(!n)return
 for(const s of [-1,1]){const f=fachada(P(F,0,s*1.25),F.ax,[F.ay[0]*s,F.ay[1]*s])
  if(q[3]===0){k.panel(f,L/2-1.1,L/2+1.1,y+1.05,y+3.05,.05,'solid','#54342a');if(n===2){for(let u=.8;u<L-.5;u+=1.25)if(Math.abs(u-L/2)>1.3)k.panel(f,u-.05,u+.05,y+.98,y+3.25,.04,'solid','#50342a');k.plano(f,[[1.2,y+1.2],[3.4,y+1.1],[3,y+2.1],[1.5,y+2.2]],.045,'solid','#8a5a40')}}
  if(n===2)for(const u of [1.5,2.9,L-2.9,L-1.5]){k.disco(f,u,y+.42,.42,-.12,'solid','#3a302b',14);k.disco(f,u,y+.42,.12,-.1,'solid','#7a6a5c',6)}}
}
function toldo(k){
 // Carpa ovalada de dos mástiles: del borde sube tensa hasta la línea entre los picos.
 const {c,a,b,g,picos:[p,q]}=carpa,n=k.n,N=n===2?32:n?18:10,y=k.altura(...c)+.1,E=[q[0]-p[0],q[1]-p[1]],l2=E[0]**2+E[1]**2
 const borde=i=>{const t=i*2*PI/N,u=cos(t)*a,v=sin(t)*b;return [c[0]+cos(g)*u-sin(g)*v,c[1]+sin(g)*u+cos(g)*v]},cima=m=>{const t=max(0,min(1,((m[0]-p[0])*E[0]+(m[1]-p[1])*E[1])/l2));return [p[0]+E[0]*t,p[1]+E[1]*t,y+8.6+3.6*Math.abs(2*t-1)**1.5]}
 const punto=(m,s)=>{const [X,Z,H]=cima(m),h=y+3.8+(H-y-3.8)*s**1.55;return [m[0]+(X-m[0])*s,h,m[1]+(Z-m[1])*s]},ref=[c[0],y-6,c[1]],cortes=n===2?[0,.45,.78,1]:n?[0,.6,1]:[0,1]
 for(let i=0;i<N;i++){
  const A=borde(i),B=borde(i+1);k.muro(A,B,y-.5,y+3.8,c,'solid',i%2?'#dedfda':'#d3d5d0')
  for(let j=1;j<cortes.length;j++){const w=[punto(A,cortes[j-1]),punto(B,cortes[j-1]),punto(B,cortes[j]),punto(A,cortes[j])],f=hypot(w[2][0]-w[3][0],w[2][2]-w[3][2])<.02?w.slice(0,3):w;k.poli('solid',i%2?'#eceee9':'#e2e5e0',f,ref)}
 }
 if(n)for(const m of [p,q]){k.tubo(m[0],m[1],[[y+11.9,1.5],[y+12.9,1.5],[y+14,.01]],n===2?8:6,'solid','#f0f1ec',PI/8);if(n===2)k.vara(m,y+13.8,y+15.4,.05,'#8d9392')}
 const r=planta(carpita),h=k.altura(...carpita[0])+.1;k.aguas(r.F,r.u,r.v,r.w,r.d,h+2.9,1.9,true,'#eceee9','#dfe1dc',.3,'solid');if(n)for(const [u,v] of [[.3,.3],[r.w-.3,.3],[r.w-.3,r.d-.3],[.3,r.d-.3],[r.w/2,.3],[r.w/2,r.d-.3]])k.vara(P(r.F,u,v),h-.2,h+3,.07,'#c9ccc8')
}
function* colegio(k,s){
 const n=k.n
 if(!n){for(const q of [entrada,asfalto])s.ground(q,.2,'#a9a9ac','road');s.ground(jardin,.18,'#c9a57c','paving')}
 else{yield* explanada(s,entrada,.2,'#a9a9ac','road');yield* explanada(s,asfalto,.2,'#a9a9ac','road');yield* explanada(s,atrio,.205,'#d9cfbd','paving');yield* explanada(s,jardin,.18,'#c9a57c','paving')}
 if(n){yield* explanada(s,[[550.6,7996],[554.4,7996],[553.6,8016],[549.4,8033.6],[546,8032.6],[550,8014]],.2,'#b9745c','pavers')
  const F=orienta([497,8033.4],[521,8036.6]);yield* cancha({...s,n:n===2?2:0,ground:(a,h,...r)=>s.ground(a,h+.05,...r),strip:(a,e,w,h,...r)=>s.strip(a,e,w,h+.05,...r)},['asfalto',caja(F,12.6,12.6,23.4,14.4)])}
 yield
 // Cobertizo gris contra la tapia.
 {const r=planta(cobertizo),e=caja(r.F,r.u,r.v,r.w,r.d).map(q=>k.altura(...q)),y=max(...e)+.1;k.caja(r.F,r.u,r.v,r.w,r.d,min(...e)-.4,y+3.6,'solid','#c9c2b0',null);k.aguas(r.F,r.u,r.v,r.w,r.d,y+3.6,1.3,false,'#878b8c','#c9c2b0',.5,'solid')
  if(n){const f=fachada(P(r.F,0,0),r.F.ay,[-r.F.ax[0],-r.F.ax[1]]),m=round(r.d/5.4);for(let i=0;i<m;i++){const t=r.d*(i+.5)/m;k.vano(f,t,y+(i%3?.9:0),i%3?2.6:1.6,i%3?1.5:2.5,.05,i%3?'#46535a':'#4a3a30','#e6dfcd','recto',i%3?'glass':'solid')}}}
}
function muro(k,id){
 const l=partir(tapia,8);for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i];if(celdaDe([(a[0]+b[0])/2,(a[1]+b[1])/2])!==id)continue
  const F=orienta(a,b),L=hypot(b[0]-a[0],b[1]-a[1]),y=max(k.altura(...a),k.altura(...b)),z=min(k.altura(...a),k.altura(...b))-.5;k.caja(F,L/2,0,L+.04,.3,z,y+2.8,'solid','#ddd3bb')
  if(k.n===2){k.caja(F,L/2,0,L+.04,.46,y+2.8,y+2.95,'cement','#b9ae98');k.caja(F,.2,0,.42,.44,z,y+2.95,'solid','#d2c7ad')}}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id;if(!celdasPatio.includes(id))return
 const s=tools(b,altura,T,n),k=taller(b,altura,T,n)
 // Los rieles suben lo mismo que la malla gruesa del suelo; si no, el prado los tapa donde el terreno ondula.
 const alSuelo={face:(m,p,...r)=>b.face(m,p.map(([x,y,z])=>[x,y+s.cota([x,z]),z]),...r)}
 yield* pasto(s,id===PATIO?prado:pradoSur,'#93ac70');yield
 // Balasto y tierra apisonada bajo las vías, y la trocha que cruza hacia las bodegas.
 if(n){for(const q of deCelda(partir(trocha,7),id))yield* cinta(s,q,3.8,.15,'#a08a6c','paving')
  if(id===PATIO)yield* explanada(s,[[576,8184],[579.4,8157],[606,8158.6],[607,8141],[616,8141.4],[612,8126],[598,8133],[584,8142],[572,8150],[569,8180]],.14,'#8c7a62','paving')}
 for(const l of vias)for(const q of deCelda(partir(l,n===2?4:n?14:40),id)){if(n)yield* cinta(s,q,3.4,.15,'#8d7d69','paving');if(n)yield* dibujarRieles(alSuelo,q,n===2?1:0);else for(let i=1;i<q.length;i++)s.strip(q[i-1],q[i],2.7,.2,'#776d60','road');yield}
 if(id===PATIO){
  for(const v of vagones)vagon(k,v);yield
  toldo(k);yield
  yield* colegio(k,s);muro(k,id);yield
  for(const [q,h,techo,color] of bodegas){const r=planta(q),e=q.map(p=>altura(...p)),y=max(...e)+.1;k.caja(r.F,r.u,r.v,r.w,r.d,min(...e)-.5,y+h,'solid',color,null);k.aguas(r.F,r.u,r.v,r.w,r.d,y+h,r.w>14?2.6:1.5,false,techo,color,.4,'solid')
   if(n){const f=fachada(P(r.F,r.w,0),r.F.ax,[-r.F.ay[0],-r.F.ay[1]]),g=fachada(P(r.F,0,0),r.F.ay,[-r.F.ax[0],-r.F.ax[1]]);k.vano(fachada(P(r.F,0,0),r.F.ax,[-r.F.ay[0],-r.F.ay[1]]),r.w/2,y,min(4.4,r.w*.5),min(4.2,h-.8),.06,'#4d5a52','#8d8a7c');for(let u=4;u<r.d-2;u+=5.6)k.vano(g,u,y+h-1.8,2.4,.9,.05,'#46535a','#8d8a7c','recto','glass')}
   yield}
 }
 const h={...herramientas(b,altura,T),T,n};if(n)for(const L of parqueaderos)yield* dibujarLote(h,s,L,id,mats)
}
// ---------- Lo que choca ----------
const ovalo=Array.from({length:20},(_,i)=>{const t=i*2*PI/20,u=cos(t)*carpa.a,v=sin(t)*carpa.b;return [carpa.c[0]+cos(carpa.g)*u-sin(carpa.g)*v,carpa.c[1]+sin(carpa.g)*u+cos(carpa.g)*v]})
export function murosInstitucionales(id,rect){
 const tramo=(a,b,w)=>{const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;if(celdaDe([x,z])===id)rect(x,z,hypot(b[0]-a[0],b[1]-a[1]),w,atan2(b[1]-a[1],b[0]-a[0]))}
 const l=partir(tapia,8);for(let i=1;i<l.length;i++)tramo(l[i-1],l[i],.34)
 if(id!==PATIO)return
 for(const v of vagones){const [a,b]=rumbo(v);tramo(a,b,2.5)}
 for(let i=0;i<20;i++)tramo(ovalo[i],ovalo[(i+1)%20],.4)
 for(const q of [cobertizo,...bodegas.map(b=>b[0])]){const r=planta(q),[x,z]=P(r.F,r.u,r.v);rect(x,z,r.w,r.d,atan2(r.F.ax[1],r.F.ax[0]))}
}
