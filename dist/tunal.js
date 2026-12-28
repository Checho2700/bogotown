// TransMiCable, del Portal Tunal al Mirador. El parque está en parqueTunal.js. Ejes OSM proyectados en metros del mapa.
const celda=(x,z)=>Math.round(x/256)+'_'+Math.round((z+115)/256)
const {atan2,cos,sin, hypot,ceil,max,min}=Math
const gris='#a4a6a3', acero='#585e62', oscuro='#353b40', vidrio='#40535b'
const rojo='#b82e30', ladrillo='#a8553d', arena='#ac9782', claro='#d1ccc4'
const bordes=[['#43648d',.23],['#ddb631',.4],['#608065',.57],['#645487',.74]]

// Cota absoluta relativa al origen de relieve.js. Mantiene la continuidad aunque
// la siguiente página MDT todavía no esté activa. La quinta entrada marca pilonas.
export const linea=[
 [-3113.9,15038.9,11.2,22.3],[-3115.8,15069.7,11.4,23.7,1],
 [-3118,15140.3,11.5,32,1],[-3120.5,15190.8,9.8,35.2,1],
 [-3125.8,15297.9,8.3,37.2,1],[-3133.5,15456.3,8.8,42,1],
 [-3144.3,15675.9,19.1,50.8,1],[-3154.1,15876.5,19.4,51,1],
 [-3163.6,16069.6,21.9,53.3,1],[-3172.2,16244.6,26.2,59.8,1],
 [-3180.3,16409.8,44.4,76,1],[-3188.2,16571.7,75.3,113,1],
 [-3197.9,16758,117.3,125.7],[-3201.7,16846.3,123.5,142,1],
 [-3202.3,16917.3,120.3,146,1],[-3211.1,17112.1,116.5,148.2,1],
 [-3217.3,17242,109.4,148.9,1],[-3227.1,17454.1,137.3,146.6],
 [-3235.1,17458.4,138.2,146.6],[-3270.9,17477.8,142.4,155.5,1],
 [-3408.7,17552.4,176.9,195.4,1],[-3534.1,17620.2,200.7,226,1],
 [-3630.2,17672.1,210.2,242,1],[-3806.2,17767.3,229.9,256,1],
 [-3996.4,17870.3,262.3,277,1],[-4035.4,17891,270.6,278.5],
]
const estaciones=[
 {nombre:'PORTAL TUNAL',x:-3113.9,z:15038.9,a:1.632,largo:43,ancho:30,y:11.2,cable:22.3,tipo:0},
 {nombre:'JUAN PABLO II',x:-3198.8,z:16756.9,a:1.627,largo:34,ancho:24,y:117.3,cable:125.7,tipo:1},
 {nombre:'MANITAS',x:-3228.1,z:17446,a:1.944,largo:40,ancho:25,y:137.5,cable:146.6,tipo:2},
 {nombre:'MIRADOR DEL PARAISO',x:-4028.2,z:17888.3,a:2.653,largo:39,ancho:18,y:270.1,cable:278.5,tipo:3},
]
const reemplazos={
 '-13_69':new Set([2213824058,2213824059,2213824060,2213824061,2213824067,2213824069,2213824370,2213824371,2213824372,2213824373]),
 '-16_70':new Set([2212443967,2212443988,2212443989,2212443990,2212443991,2212443994,2212443995,2212443996,2212443997,2212443998,2212443999,2212444000,2212444001,2212444002,2212444003,2212444004])
}
export function sustituye(id,sector){return reemplazos[sector]?.has(id)??false}

function taller(b,altura){
 const v=([x,y,z])=>[x,y-altura(x,z),z]
 function cara(color,pts,material='solid'){
  b.face(material,pts.map(v),color,pts.flatMap(([x,y,z])=>[x*.25+z*.16,z*.25+y*.23]))
 }
 const tubo=(color,p,q,r,r2=r,lados=5)=>b.rod('solid',color,v(p),v(q),r,r2,lados)
 function marco(x,z,a){
  const c=cos(a),s=sin(a),p=(u,y,w)=>[x+c*u-s*w,y,z+s*u+c*w]
  const tramo=(color,u,h,w,v,k,t,r,r2=r,lados=5)=>tubo(color,p(u,h,w),p(v,k,t),r,r2,lados)
  const caraLocal=(col,pts,m)=>cara(col,pts.map(q=>p(...q)),m)
  function caja(col,u,y,w,l,h,d,m){
   const X=l*.5,Z=d*.5,Y=y+h
   const A=[u-X,y,w+Z],B=[u+X,y,w+Z],C=[u+X,Y,w+Z],D=[u-X,Y,w+Z]
   const E=[u-X,y,w-Z],F=[u+X,y,w-Z],G=[u+X,Y,w-Z],H=[u-X,Y,w-Z]
   for(const pts of [[A,B,C,D],[F,E,H,G],[B,F,G,C],[E,A,D,H],[D,C,G,H],[E,F,B,A]])caraLocal(col,pts,m)
  }
  return {p,tramo,cara:caraLocal,caja}
 }
 return {cara,tubo,marco,altura}
}
function suelo(k,col,pts,extra=.21,m='pavers'){
 const p=pts.map(([x,z])=>[x,k.altura(x,z)+extra,z])
 const [a,b,c]=p
 if((b[2]-a[2])*(c[0]-a[0])<(b[0]-a[0])*(c[2]-a[2]))p.reverse()
 k.cara(col,p,m)
}
function franja(k,p,q,w,col,h=.21,m='pavers'){
 const dx=q[0]-p[0],dz=q[1]-p[1],l=hypot(dx,dz),a=-dz/l*w*.5,b=dx/l*w*.5
 suelo(k,col,[[p[0]+a,p[1]+b],[q[0]+a,q[1]+b],[q[0]-a,q[1]-b],[p[0]-a,p[1]-b]],h,m)
}

// Letras vectoriales en la cenefa, presentes solo en primer plano.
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
function texto(m,nombre,y,z,t,ancho,signo=1){
 const inicio=min(ancho,nombre.length*.61*t)*.5
 for(const [i,letra] of [...nombre].entries()){
  const x=signo*(inicio-i*t*.61)
  for(const q of new Set(glifos[letra]??[])){
   const [ax,ay,bx,by]=trazos[q]
   m.tramo(claro,x-signo*ax*t*.42,y+ay*t,z,x-signo*bx*t*.42,y+by*t,z,t*.031,t*.031,4)
  }
 }
}

function* estacion(k,e,n){
 const {x,z,a,largo:l,ancho:w,y,cable,tipo}=e,m=k.marco(x,z,a)
 const entre=cable-3.9,h=cable+3.5,muros=tipo===3?arena:gris
 m.caja(muros,0,y-4,0,l-2,entre-y+4,w-2)
 m.caja(claro,0,entre-.32,0,l+.8,.34,w+.55)
 m.caja(oscuro,0,h-.65,0,l+1,.72,w+1.2)
 m.caja(acero,0,h-.17,0,l+.4,.24,w+.7)
 for(const lado of [-1,1]){
  const f=w*.5*lado
  m.caja(vidrio,0,entre+.04,f-.29*lado,l, h-entre-.85,.16)
  m.caja(oscuro,0,h-1.1,f,l,.56,.46)
  if(n){
   for(let u=-l*.47;u<l*.49;u+=n===2?2.1:4.2)m.caja(gris,u,entre,f,.072,h-entre-.78,.2)
   for(let j=1;j<(n===2?7:4);j++){
    const cota=entre+j*(h-entre-.9)/(n===2?7:4)
    m.caja(gris,0,cota,f+.09*lado,l+.3,.068,.26)
   }
  }
  yield
 }
 // Cabezal rojo suspendido y bocas abiertas a ambos carriles en el nivel de embarque.
 m.caja(tipo===3?oscuro:rojo,0,cable-1.15,0,l-4,2.35,7.6)
 for(const lado of [-1,1]){
  const u=l*.5*lado
  m.caja(oscuro,u-lado*.18,cable-1.32,0,.26,2.7,8.05)
  if(tipo!==3)m.caja(rojo,u,cable+1.4,0,.6,.48,8.75)
  for(const s of [-1,1]){
   m.caja(acero,u,cable-1.45,s*4.05,.55,2.95,.39)
   m.caja(vidrio,u-lado*.13,entre,s*w*.34,.2,h-entre-1.02,w*.28)
  }
  if(tipo===3){
   // Testero inclinado y retícula visible desde los escalones.
   const H=h-.68,P=entre+.15,F=w*.5+.58
   for(const s of [-1,1]){
    const proa=u+lado*.62,arriba=u+lado*2.22
    const orilla=s*F,jamba=s*4.45
    const panel=[[proa,P,jamba],[proa,P,orilla],[arriba,H,orilla],[arriba,H,jamba]]
    if(s===lado)panel.reverse()
    m.cara(vidrio,panel)
    for(let j=0;j<6;j++){
     const q=j/5,Y=P+(H-P)*q,U=proa+(arriba-proa)*q+lado*.045
     m.tramo(gris,U,Y,jamba,U,Y,orilla,.055,.055,4)
    }
    for(let j=0;j<5;j++){
     const Z=jamba+(orilla-jamba)*j/4
     m.tramo(gris,proa+lado*.04,P,Z,arriba+lado*.04,H,Z,.055,.055,4)
    }
    m.tramo(oscuro,proa,P,orilla,arriba,H,orilla,.19,.19,4)
   }
   m.caja(oscuro,u+lado*.95,H,0,2.7,.22,w+.98)
  }
  yield
 }
 if(n){
  const lado=tipo===1?1:-1, f=w*.5*lado
  const puerta=tipo===3?7:4.3
  m.caja(tipo===3?'#b89252':oscuro,-l*.22,y-.15,f,puerta+.75,3.4,.48)
  m.caja(vidrio,-l*.22,y,f+lado*.26,puerta,2.85,.15)
  for(const s of [-1,0,1])m.caja(gris,-l*.22+s*puerta*.47,y,f+lado*.36,.065,2.85,.17)
  const baseAdenda=m.p(-l*.22,y,f+lado*1.9)
  if(tipo!==0)for(let j=0;j<4;j++){
   const [c,r]=bordes[j],wPaso=f+lado*(2.6-j*.57)
   m.caja(tipo===2?c:arena,-l*.22,y-.45,wPaso,tipo===2?15:9,.45+r,.58)
  }
  if(tipo===2){
   k.tubo(acero,[baseAdenda[0]-3.6,y+.22,baseAdenda[2]],[baseAdenda[0]-3.6,y+1.22,baseAdenda[2]],.048)
  }
  if(n===2)texto(m,e.nombre,h-.98,-w*.5-.245,.49,l-4)
  yield
 }
 if(tipo===0){
  // Galería de transferencia sobre el eje de las dársenas del portal.
  const g=k.marco(-3096.7,15101.7,1.394)
  g.caja(oscuro,0,y+7.9,0,102,.29,17.45)
  g.caja(claro,0,y+3.95,0,102,.42,18.1)
  for(const s of [-1,1])g.caja(vidrio,0,y+4.34,s*8.53,101,3.53,.17)
  yield
  if(n)for(let u=-47;u<=47;u+=7.8){
   for(const s of [-1,1]){
    g.caja(gris,u,y-.3,s*6.9,.41,4.25,.46)
    g.caja(claro,u,y+4.4,s*8.65,.096,3.45,.16)
   }
   yield
  }
 }
}

const entre=(a,b,t)=>a+(b-a)*t
const sectores=new Map()
const normales=new Map(linea.map((p,i)=>{
 const a=linea[max(0,i-1)],b=linea[min(linea.length-1,i+1)]
 const dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz)
 return [p,[-dz/l,dx/l]]
}))
function guardar(x,z,coleccion,elemento){
 const id=celda(x,z)
 if(!sectores.has(id))sectores.set(id,{cables:[],cabinas:[],pilas:[]})
 sectores.get(id)[coleccion].push(elemento)
}
function perfil(a,b,t,s){
 const l=hypot(b[0]-a[0],b[1]-a[1])
 const flecha=min(5.1,l*l*.000108)
 const [ax,az]=normales.get(a),[bx,bz]=normales.get(b)
 return [entre(a[0]+ax*s,b[0]+bx*s,t),entre(a[3],b[3],t)-4*flecha*t*(1-t),entre(a[1]+az*s,b[1]+bz*s,t)]
}
let recorrido=0
for(let i=1;i<linea.length;i++){
 const a=linea[i-1],b=linea[i],l=hypot(b[0]-a[0],b[1]-a[1]),q=ceil(l/13)
 if(a[4])guardar(a[0],a[1],'pilas',[a,b])
 for(let j=0;j<q;j++){
  const [x,,z]=perfil(a,b,(j+.5)/q,0)
  guardar(x,z,'cables',[a,b,j/q,(j+1)/q])
 }
 for(const lado of [-1,1])for(let c=Math.ceil((recorrido+(lado>0?19:4))/42)*42-(lado>0?19:4);c<recorrido+l;c+=42){
  const t=(c-recorrido)/l
  if(t*l<4||(1-t)*l<4)continue
  const p=perfil(a,b,t,lado*3.1)
  guardar(p[0],p[2],'cabinas',[p,atan2(b[1]-a[1],b[0]-a[0])])
 }
 recorrido+=l
}

function pilona(k,a,b,n){
 const [x,z,y,h]=a,m=k.marco(x,z,atan2(b[1]-z,b[0]-x))
 m.caja(gris,0,y-.5,0,3.5,1.44,3)
 m.tramo(gris,0,y-.12,0,0,h+.04,0,.8,.325,8)
 m.caja(acero,0,h-.62,0,1.68,.54,9.3)
 if(!n)return
 m.tramo(acero,0,h-3.9,0,0,h-.61,4.2,.12)
 m.tramo(acero,0,h-3.9,0,0,h-.61,-4.2,.12)
 m.tramo(claro,0,y,.88,0,h-.4,.48,.048)
 for(const s of [-1,1]){
  m.caja(acero,0,h-.36,s*3.1,6.3,.24,.72)
  for(let u=-2.65;u<2.7;u+=.87)
   m.tramo(oscuro,u,h-.24,s*3.1-.27,u,h-.24,s*3.1+.27,.24,.24,8)
 }
 if(n===2)for(let j=y+.45;j<h-1;j+=.38)m.tramo(claro,-.18,j,.87,.24,j,.87,.027)
}
function cabina(k,p,a,n){
 const [x,h,z]=p,m=k.marco(x,z,a)
 m.tramo(acero,0,h,0,0,h-.8,0,.065)
 m.tramo(acero,0,h-.77,0,-.53,h-1.34,0,.075)
 const planta=[[-.75,-1.03],[.75,-1.03],[1.13,-.62],[1.13,.62],[.75,1.03],[-.75,1.03],[-1.13,.62],[-1.13,-.62]]
 const aro=(j,y,r)=>[planta[j][0]*r,h+y,planta[j][1]*r]
 for(let j=0;j<8;j++){
  const s=(j+1)%8
  m.cara(rojo,[aro(j,-3.55,.78),aro(s,-3.55,.78),aro(s,-3,1),aro(j,-3,1)].reverse())
  m.cara(vidrio,[aro(j,-3,1),aro(s,-3,1),aro(s,-1.87,1),aro(j,-1.87,1)].reverse())
  m.cara(rojo,[aro(j,-1.87,1),aro(s,-1.87,1),aro(s,-1.43,.72),aro(j,-1.43,.72)].reverse())
  if(n)m.tramo(oscuro,...aro(j,-3,1.013),...aro(j,-1.87,1.013),.032)
 }
 m.caja(rojo,0,h-1.5,0,1.47,.145,1.4)
 if(n)m.caja('#344457',0,h-1.35,0,.88,.045,.61)
}

function* teleferico(k,id,n){
 const ruta=sectores.get(id)
 if(!ruta)return
 for(let i=0;i<ruta.cables.length;i++){
  const [a,b,t,v]=ruta.cables[i]
  for(const s of [-3.1,3.1])k.tubo(oscuro,perfil(a,b,t,s),perfil(a,b,v,s),n?.036:.055,n?.036:.055,4)
  if(i%9===8)yield
 }
 for(const [a,b] of ruta.pilas){
  pilona(k,a,b,n)
  yield
 }
 for(const [i,[p,a]] of ruta.cabinas.entries()){
  if(n||!(i%2))cabina(k,p,a,n)
  if(i%4===3||i===ruta.cabinas.length-1)yield
 }
}

const museo=[[-4043.2,17864.4],[-4069.3,17867.8],[-4068.7,17880.7],[-4061.2,17879.7],
 [-4051.2,17878.5],[-4041.9,17872.9]]
function tapa(k,T,pts,y,c,m){
 for(const grupo of T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(...p)),[])){
  const p=grupo.map(i=>pts[i]),[a,b,d]=p
  if((b[1]-a[1])*(d[0]-a[0])<(b[0]-a[0])*(d[1]-a[1]))p.reverse()
  k.cara(c,p.map(([x,z])=>[x,y(x,z),z]),m)
 }
}
function arista([x,z],[a,b]){
 const ang=atan2(b-z,a-x)
 return [x,z,ang,hypot(a-x,b-z)]
}
function* museoMirador(k,T,n){
 const y=k.altura(-4056,17874),techo=y+8.4
 tapa(k,T,museo,()=>techo,'#535659')
 for(let i=0;i<museo.length;i++){
  const [x,z,a,l]=arista(museo[i],museo[(i+1)%museo.length])
  const m=k.marco(x,z,a),f=l*.5
  m.caja(arena,f,y-4,0,l,8,.24)
  m.caja(i%2===0?oscuro:vidrio,f,y+4,0,l,4.5,.29)
  if(n){
   if(i===2||l>22){
    for(let u=.35,j=0;u<l;u+=.54,j++){
     m.caja('#485059',u,y+4.12,.19,.098,4.21,.16)
     if(j%20===19)yield
    }
   }else for(let h=y+4.2;h<techo;h+=.68)m.caja(gris,f,h,.2,l,.07,.47)
  }
  yield
 }
 const m=k.marco(-4057,17879,-.115)
 m.caja('#a98649',.5,y-.05,1.2,11.3,3.72,2.2)
 m.caja('#3e4548',.5,y+.12,2.34,9.55,3.1,.17)
 m.caja('#484f45',.5,y+2.37,2.45,9.5,.78,.16)
 for(let u=-4;u<5.5;u+=1.55){
  m.caja('#5e706d',u,y+.28,2.46,1.32,2.02,.12)
  m.caja('#a5a39a',u+.68,y+.23,2.53,.078,2.93,.16)
  m.caja('#b6b3a6',u+.28,y+1.24,2.57,.32,.06,.18)
 }
 m.caja('#81705c',.5,y+.09,2.98,11,.15,1.1)
 yield
 if(n===2)texto(m,'CIUDAD AUTOCONSTRUIDA',y+2.62,2.57,.39,10.4,-1)
 yield
 const galeria=k.marco(-4066.1,17877,.11)
 const motivos=['#446b8a','#bd7648','#725d8e','#879258','#d5a657']
 if(n)for(const [i,c] of motivos.entries()){
  const u=i*1.43-3.65
  galeria.caja(c,u,y+.52,.74,1.27,2.21,.12)
  galeria.cara('#cec0a3',[[u-.52,y+.63,.83],[u+.5,y+1.19,.83],[u+.46,y+1.75,.83],[u-.53,y+2.36,.83]])
 }
 yield
 const colores=['#29728a','#854f50','#bf7b49','#6d7862','#472e45']
 const mur=k.marco(-4050.5,17903.8,-.475)
 mur.caja(arena,0,y-5,.02,13,3.4,.28)
 if(n)for(const [i,c] of colores.entries()){
  mur.cara(c,[[-6.35+i*2.52,y-4.93,.2],[-3.79+i*2.52,y-4.93,.2],[-3.83+i*2.52,y-2.05-(i%2)*.64,.2],[-6.28+i*2.52,y-2.58+(i%2)*.58,.2]])
 }
 for(let row=0;row<3;row++){
  const from=[-4065+row*3.9,17889.2+row*3.1],to=[-4044.5+row*3.2,17891.8+row*2.7]
  franja(k,from,to,2.8,'#c1a69c',.235)
  if(n){
   const [x,z,a,l]=arista(from,to),m=k.marco(x,z,a)
   for(const side of [-1,1]){
    for(let j=.7;j<l;j+=2.05){
     const [X,,Z]=m.p(j,0,side*1.38)
     const p=k.altura(X,Z)
     m.tramo(gris,j,p+.21,side*1.38,j,p+1.15,side*1.38,.031)
     const [XX,,ZZ]=m.p(min(l,j+2.05),0,side*1.38)
     m.tramo(gris,j,p+1.12,side*1.38,min(l,j+2.05),k.altura(XX,ZZ)+1.12,side*1.38,.032)
    }
   }
  }
  yield
 }
 // Escalera corta y descansillo de la terraza exterior.
 const A=[-4049.2,17907.4],B=[-4051.4,17896.6]
 const [X,Z,a,l]=arista(A,B),mEsc=k.marco(X,Z,a)
 const inicio=k.altura(...A)+.22,fin=k.altura(...B)+.22
 const pasos=max(12,ceil(Math.abs(fin-inicio)/.17))
 for(let i=0;i<pasos;i++){
  const h=entre(inicio,fin,(i+.5)/pasos)
  mEsc.caja(i%5===0?'#bab3a9':'#aaa39a',(i+.5)*l/pasos,h-.18,0,l/pasos+.022,.199,3.15)
  if(i%18===17)yield
 }
 for(const s of [-1,1]){
  mEsc.tramo(acero,0,inicio+1.08,s*1.59,l,fin+1.08,s*1.59,.044)
  mEsc.tramo(gris,0,inicio+.53,s*1.59,l,fin+.53,s*1.59,.037)
  for(let x=.45;x<l;x+=1.7){
   const y=entre(inicio,fin,x/l)
   mEsc.tramo(gris,x,y,s*1.59,x,y+1.1,s*1.59,.04)
  }
 }
 yield

}
const frentesLucero=new Set([2215020101,2215020102,2215020103,2215020104,2215020105,2215020106,2215020107,2215020108,2215020109])
reemplazos['-10_66']=frentesLucero
function* lucero(k,T,n,d){
 const acabados=['#a96e55','#bf8f6b','#bb865c','#a5533a','#626e55','#9c775f','#c99776','#a3674a','#b27659']
 for(const [id,pisos,,huella] of d[1]){
  if(!frentesLucero.has(id))continue
  const alturas=huella.map(p=>k.altura(...p)),base=(min(...alturas)+max(...alturas))*.5
  const c=acabados[id%acabados.length],h=base+pisos*2.64
  tapa(k,T,huella,()=>h,pisos%2?'#777975':'#9b7460')
  for(let j=0;j<huella.length;j++){
   const [x,z,a,l]=arista(huella[j],huella[(j+1)%huella.length])
   if(l<.12)continue
   const m=k.marco(x,z,a),nivel=min(...alturas)-.56
   m.caja(c,l*.5,nivel,0,l,h-nivel,.13)
   m.caja(c,l*.5,h-.03,0,l,pisos>1?.69:.22,.19)
   if(n&&l>3.15){
    for(const s of [-1,1])for(let f=0;f<pisos;f++){
     m.caja('#423e38',l*.5,base+.78+f*2.63,s*.11,min(l-1.1,2.8),1.15,.08)
     m.caja('#bdb4a4',l*.5,base+.7+f*2.63,s*.16,min(l-.94,2.96),.115,.14)
     if(n===2)m.caja('#8f8c86',l*.5,base+.79+f*2.63,s*.16,.047,1.12,.07)
    }
   }
   yield
  }
  if(n&&pisos>1&&id%3===0){
   const x=huella.reduce((a,p)=>a+p[0],0)/huella.length,z=huella.reduce((a,p)=>a+p[1],0)/huella.length
   const m=k.marco(x,z,0)
   m.tramo(acero,.3,h,0,.3,h+.84,0,.46,.42,10)
   m.caja('#b8b0a2',-.91,h,0,1.1,.95,1.31)
  }
  yield
 }
}
export const sectoresTunal=new Set([...sectores.keys(),'-10_66','-16_70'])
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!sectoresTunal.has(t.id))return
 const k=taller(b,altura)
 for(const e of estaciones)if(celda(e.x,e.z)===t.id)yield* estacion(k,e,n)
 if(t.id==='-16_70')yield* museoMirador(k,T,n)
 if(t.id==='-10_66')yield* lucero(k,T,n,d)
 yield* teleferico(k,t.id,n)
}
