// Calles comerciales del occidente de Suba: la Carrera 126A y la Calle 139 en La Gaitana, la Carrera 93 y la Avenida Carrera 91 en
// Suba Rincón, la Carrera 102A en Aures, la Carrera 114 en Las Flores y la Calle 143A en Bilbao. casasPopulares.js arma el cuerpo de las casas; aquí van los frentes que dan a estas
// calles: puerta, locales con una vitrina que corresponde al aviso, tableros con letras en trazos, pisos de arriba y andén.
// Los tableros dicen el oficio, no negocios de verdad. Ejes: OpenStreetMap (ODbL). Colores y oficios, mirando cada calle.
import {porNegocio,popular} from './casasBase.js'
const {min,max,floor,round,hypot,abs,sin,cos}=Math
const ejes={"cr126":[[[-8865.4,-3877.9],[-8836.8,-3613]]],"cl139":[[[-8935.5,-3882.9],[-8958,-3879.7],[-9008.8,-3868.3]],[[-8692.1,-3906.5],[-8747.4,-3902.5],[-8854.9,-3890.5],[-8935.5,-3882.9]]],"cr93":[[[-6198.7,-2825],[-6201.9,-2708.5],[-6192.3,-2615.8],[-6197.7,-2569.1],[-6217.2,-2429.9],[-6226.3,-2379.8],[-6236,-2337.6],[-6245.5,-2301.7]],[[-6227.1,-3077.8],[-6228,-3069.1],[-6215.5,-2953.7],[-6209.4,-2824.4]]],"cr91":[[[-6123.5,-3271.8],[-6122.2,-3322.3],[-6110.8,-3431.4],[-6105.1,-3535.6],[-6109.2,-3635],[-6119.3,-3731.2]],[[-6110.8,-3431.4],[-6134.2,-3384.6],[-6141,-3373.1],[-6134.4,-3349.4],[-6133.5,-3340.4],[-6134.3,-3271.4]]],"cr102":[[[-7379,-3666],[-7356.9,-3383.5],[-7334.7,-3121],[-7327.4,-3052.4],[-7305.5,-2810.6]]],"cr114":[[[-8620.8,-4802.5],[-8620.8,-4827.5],[-8590.4,-5091.8],[-8578.9,-5207.9],[-8572.1,-5316.9],[-8561.9,-5432.5],[-8547.9,-5616.7]]],"cl143":[[[-9701.3,-4176.9],[-9723.9,-4165.3],[-9750.4,-4153.9],[-10296.2,-4006.6]]]}

// ancho: del eje a la fachada; alto: acabado y color de los pisos de arriba; tableros: fondo y letra; vidriera: parte de las casas
// con ventanal corrido en el segundo piso.
const N='#ece9e0',K='#26282b'
const calles={
 // La Gaitana, Carrera 126A: ropa y zapatos puerta a puerta, enchape verde menta, blanco y ladrillo, ventanal de lado a lado.
 cr126:{ancho:9.5,alto:[['baldosa','#a9d3c6'],['graniplast','#d9dad4'],['tolete','#ffffff'],['panete','#4f8a66'],['panete','#b5644f'],['graniplast','#c3c8c6'],['pintado','#c98a5a'],['tableta','#ffffff']],
  tableros:[[K,'#e8dfc8'],['#a8323a',N],['#6d9a34',N],['#e4e2da','#a8323a'],['#7a3f78',N],['#27508c',N],['#d8a13a','#2b2b2b']],anden:'cemento',vidriera:.6,rubros:'moda calzado moda celulares moda comida calzado moda variedades moda optica peluqueria moda papeleria calzado drogueria'},
 // Calle 139, frente al paradero: rojos y cremas, supermercados y comidas.
 cl139:{ancho:13,alto:[['panete','#a9483f'],['panete','#d9cfb4'],['tolete','#ffffff'],['graniplast','#b9bcb8'],['tableta','#f2e6dc']],
  tableros:[['#b32d2a',N],['#d8b24a','#8f2a26'],['#e4e2da','#27508c'],['#2f6f4a',N]],anden:'anden',vidriera:.3,rubros:'tienda comida panaderia drogueria carnes fruver celulares calzado papeleria'},
 // Suba Rincón, Carrera 93: lila, verde, rojo con negro, turquesa y ladrillo; sardinel amarillo.
 cr93:{ancho:9.5,alto:[['panete','#ab98c6'],['tolete','#ffffff'],['panete','#74a877'],['panete','#93c6c6'],['graniplast','#c9c6ba'],['pintado','#b04f45'],['tableta','#fff1e4'],['panete','#d8b866']],
  tableros:[['#a8323a',N],[K,'#d9b24a'],['#e8c43c','#27408c'],['#3f7d4f',N],['#e4e2da','#a8323a'],['#3f5fa0',N]],anden:'anden',vidriera:.25,rubros:'comida moda drogueria calzado tienda peluqueria panaderia moda celulares carnes fruver ferreteria papeleria optica'},
 // Avenida Carrera 91: bloques de cuatro pisos ocres, verdes y azules frente a los conjuntos arborizados.
 cr91:{ancho:12,alto:[['panete','#c9a94f'],['panete','#93b070'],['panete','#7f9fc6'],['graniplast','#c4c6c4'],['tolete','#ffffff'],['panete','#d6c9a6']],
  tableros:[['#8f2f2c',N],['#e4e2da','#2f6f4a'],['#27508c',N],['#d8b24a','#2b2b2b']],anden:'cemento',vidriera:.12,rubros:'tienda comida papeleria ferreteria panaderia peluqueria drogueria fruver celulares variedades'},
 // Aures, Carrera 102A: cuatro pisos, fachada forrada de negro o de naranja, andén de ladrillo.
 cr102:{ancho:10.5,alto:[['tolete','#ffffff'],['graniplast','#4a5056'],['panete','#cf8455'],['panete','#a9cba0'],['graniplast','#cfcabd'],['tableta','#ffffff'],['juntaBlanca','#ffffff'],['panete','#b9bfc4']],
  tableros:[['#e8c43c',K],[K,'#e06a4a'],['#e4e2da','#2f6f4a'],['#5a2f6a',N],['#27508c',N],['#a8323a',N]],anden:'tablon',vidriera:.35,rubros:'comida moda celulares tienda panaderia drogueria ferreteria peluqueria papeleria carnes optica variedades calzado fruver'},
 // Las Flores y Compartir, Carrera 114: hileras de ladrillo; una de cada dos casas abrió local y pintó el primer piso.
 cr114:{ancho:9.5,parte:.5,alto:[['tolete','#ffffff'],['tolete','#f2e6dc'],['tableta','#fff1e4'],['tolete','#fff1e4']],
  tableros:[['#27508c',N],['#e4e2da','#a8323a'],['#3f7d4f',N],['#d8b24a','#2b2b2b']],anden:'cemento',vidriera:0,rubros:'papeleria peluqueria comida tienda panaderia drogueria celulares ferreteria variedades fruver'},
 // Bilbao y Lisboa, Calle 143A: ladrillo con placa azul o verde.
 cl143:{ancho:10,parte:.62,alto:[['tolete','#ffffff'],['tolete','#f2e6dc'],['panete','#5f86b8'],['tableta','#ffffff'],['panete','#7f9a72'],['graniplast','#c9c6ba']],
  tableros:[['#e8c43c','#27408c'],['#27508c',N],['#e4e2da','#2f6f4a'],['#a8323a',N]],anden:'cemento',vidriera:.08,rubros:'tienda papeleria carnes panaderia ferreteria peluqueria comida drogueria fruver variedades'}
}
// Oficio: pieza de fondo que reconoce casasCalle.js, negocio con que saca mercancía al andén, y lo que dice el tablero.
const oficios={
 moda:['t1','moda','ROPA','MODA','JEANS','BOUTIQUE','UNIFORMES','PIJAMAS','ROPA INFANTIL'],calzado:['t1','moda','CALZADO','ZAPATERÍA','TENIS','BOTAS'],celulares:['t1','celulares','CELULARES','ACCESORIOS','TECNOLOGÍA'],
 optica:['t1','celulares','ÓPTICA'],drogueria:['ca_estantes','drogueria','DROGUERÍA','DROGAS'],papeleria:['ca_estantes','papeleria','PAPELERÍA','FOTOCOPIAS','ÚTILES'],peluqueria:['c0','peluqueria','PELUQUERÍA','BARBERÍA','UÑAS Y CEJAS'],
 panaderia:['t0','panaderia','PANADERÍA','PAN CALIENTE','PASTELERÍA'],fruver:['t0','fruver','FRUVER','FRUTAS Y VERDURAS'],tienda:['t0','tienda','SUPERMERCADO','VÍVERES','AUTOSERVICIO','MINIMERCADO'],
 comida:['t0','comida','RESTAURANTE','ALMUERZOS','COMIDAS RÁPIDAS','CAFETERÍA'],asadero:['ca_asadero','comida','ASADERO','POLLO ASADO'],carnes:['ca_carnes','carnes','CARNES','FAMA','POLLO Y CARNES'],ferreteria:['ca_ferreteria','ferreteria','FERRETERÍA','ELÉCTRICOS','CERRAJERÍA'],
 variedades:['ca_estantes','miscelanea','VARIEDADES','REMATES','TODO HOGAR','PIÑATERÍA']
}
export const ejesSuba=ejes,callesSuba=calles,oficiosSuba=oficios
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map()
for(const k in ejes)for(const p of ejes[k])for(let i=1,largo=0;i<p.length;i++){
 const t=[k,...p[i-1],...p[i],largo],n=tramos.push(t)-1;largo+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
 for(let a=floor((min(t[1],t[3])-14)/M);a<=floor((max(t[1],t[3])+14)/M);a++)for(let b=floor((min(t[2],t[4])-14)/M);b<=floor((max(t[2],t[4])+14)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
}
// Calle, metros recorridos y lado de un punto; con (du,dv), sólo si el frente corre a lo largo de la calle.
function sitioEn(x,z,du,dv){
 const l=malla.get(floor(x/M)+'_'+floor(z/M));if(!l)return null
 let m=1e9,cual=null
 for(const n of l){const [k,a,b,c,d,s]=tramos[n],u=c-a,v=d-b,U=hypot(u,v),t=max(0,min(1,((x-a)*u+(z-b)*v)/(U*U||1))),h=hypot(x-a-u*t,z-b-v*t);if(h<m&&h<calles[k].ancho&&(du===undefined||abs(du*u+dv*v)>.8*U)){m=h;cual=[k,s+t*U,u*(z-b)-v*(x-a)>0?1:0]}}
 return cual
}
export const calleSuba=(x,z)=>sitioEn(x,z)?.[0]??null
const frenteEn=(r,i)=>{const [x,z]=r[i],[X,Z]=r[(i+1)%r.length],L=hypot(X-x,Z-z);return L<2.4?null:sitioEn((x+X)/2,(z+Z)/2,(X-x)/L,(Z-z)/L)}
// ---------- Letra de tablero: pocos trazos por letra ----------
const O=[[.2,0],[0,.24],[0,.76],[.2,1],[.52,1],[.72,.76],[.72,.24],[.52,0]],letras={
 A:[.8,[[0,0],[.4,1],[.8,0]],[[.16,.32],[.64,.32]]],B:[.7,[[.45,.53],[0,.53],[0,1],[.42,1],[.62,.86],[.62,.66],[.45,.53],[.7,.36],[.7,.14],[.48,0],[0,0],[0,.53]]],C:[.7,[[.7,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.7,.2]]],D:[.72,[[0,0],[0,1],[.45,1],[.72,.74],[.72,.26],[.45,0],[0,0]]],
 E:[.6,[[.6,1],[0,1],[0,0],[.6,0]],[[0,.52],[.5,.52]]],F:[.58,[[.58,1],[0,1],[0,0]],[[0,.5],[.48,.5]]],G:[.74,[[.72,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.74,.2],[.74,.46],[.42,.46]]],H:[.7,[[0,0],[0,1]],[[.7,0],[.7,1]],[[0,.5],[.7,.5]]],I:[0,[[0,0],[0,1]]],J:[.5,[[.5,1],[.5,.2],[.34,0],[.14,0],[0,.18]]],
 L:[.56,[[0,1],[0,0],[.56,0]]],M:[.92,[[0,0],[0,1],[.46,.3],[.92,1],[.92,0]]],N:[.72,[[0,0],[0,1],[.72,0],[.72,1]]],O:[.72,O],P:[.64,[[0,0],[0,1],[.44,1],[.64,.84],[.64,.6],[.44,.44],[0,.44]]],Q:[.72,O,[[.44,.26],[.76,-.06]]],R:[.68,[[0,0],[0,1],[.44,1],[.64,.84],[.64,.6],[.44,.46],[0,.46]],[[.36,.46],[.68,0]]],
 S:[.66,[[.64,.82],[.48,1],[.18,1],[0,.86],[0,.66],[.16,.54],[.5,.46],[.66,.34],[.66,.14],[.48,0],[.16,0],[0,.18]]],T:[.72,[[0,1],[.72,1]],[[.36,1],[.36,0]]],U:[.7,[[0,1],[0,.22],[.18,0],[.52,0],[.7,.22],[.7,1]]],V:[.78,[[0,1],[.39,0],[.78,1]]],X:[.72,[[0,0],[.72,1]],[[0,1],[.72,0]]],Y:[.74,[[0,1],[.37,.46],[.74,1]],[[.37,.46],[.37,0]]],Z:[.68,[[0,1],[.68,1],[0,0],[.68,0]]]}
const hechas=new Map()
// Un trazo recto por tramo, con las puntas un poco pasadas para que cierren las esquinas.
const cinta=(p,g,cerrada)=>(cerrada?[...p,p[0]]:p).slice(1).map((b,i)=>{const a=p[i],l=hypot(b[0]-a[0],b[1]-a[1])||1,u=(b[0]-a[0])/l*g/2,v=(b[1]-a[1])/l*g/2,e=.42;return [[a[0]-u*e-v,a[1]-v*e+u],[a[0]-u*e+v,a[1]-v*e-u],[b[0]+u*e+v,b[1]+v*e-u],[b[0]+u*e-v,b[1]+v*e+u]]})
// Trazos de una palabra centrada en x=0, de alto 1, y su ancho. g: grueso.
export function palabra(t,g=.17){
 const k=t+g;if(hechas.has(k))return hechas.get(k)
 const l=[];let u=0
 for(const c of t.normalize('NFD')){
  if(c===' '){u+=.42;continue}
  const [w,...z]=letras[c]??[0]
  if(c==='\u0301'){l.push([[u-.46,1.14],[u-.32,1.14],[u-.18,1.36],[u-.36,1.36]]);continue}
  if(c==='\u0303'){l.push([[u-.86,1.12],[u-.42,1.18],[u-.42,1.32],[u-.86,1.26]]);continue}
  if(!letras[c])continue
  for(const p of z)l.push(...cinta(p,g,p===O).map(q=>q.map(([x,y])=>[x+u,y])))
  u+=w+g+.13
 }
 const W=u-.13,o={ancho:W,trazos:l.map(q=>{const p=q.map(([x,y])=>[x-W/2+g/2,y]);return p.reduce((s,[a,b],i)=>{const [c,d]=p[(i+1)%p.length];return s+a*d-b*c},0)<0?p.reverse():p})}
 hechas.set(k,o);return o
}

// ---------- Ganchos de la receta ----------
const azar=(a,k)=>{const h=Math.imul(a^k*7919,0x9e3779b1)>>>0;return ((Math.imul(h^h>>>15,0x85ebca6b)^h>>>13)>>>0)/4294967296}
const toma=(r,l)=>l[floor(r()*l.length)],tono=c=>typeof c==='number'?c:parseInt(c.slice(1),16)
const receta={...popular,frente:frenteSuba,vestir:null,casa:null,grafiti:.1,volado:{parte:.5,min:.3,max:.5}}
const pasos=new Set(['terraza','eternit','zinc','teja'])
// Se pinta de nuevo entera, con acabados comunes a todos los barrios: así da igual la receta de la celda.
function vestirSuba(q,{r,pisos,lote,predio}){
 const ring=predio[3];if(lote>1500)return
 let sitio=null;for(let i=0;i<ring.length&&!sitio;i++)sitio=frenteEn(ring,i)
 if(!sitio)return
 const [calle,metros,lado]=sitio,C=calles[calle],id=predio[0];if(azar(id,5)>(C.parte??1))return
 const l=C.rubros.split(' ')
 q.calle_suba=calle;q.turno_suba=floor(metros/PASO)+lado*3;q.puesto_suba=[metros,lado];q.oficio_suba=oficioDe(l,q.turno_suba,lado)
 q.B=receta;q.semilla=id;q.comercio=1
 const alto=toma(r,C.alto),grande=lote>420
 Object.assign(q,{tipo:grande?(pisos>3?'bloque':'bodega'):alto[0],alto,abajo:alto[1],bajo:r()<.55?['panete',alto[0]==='tolete'||alto[0]==='tableta'?toma(r,['#c9bfa6','#8f8f88','#d8d3c4']):alto[1]]:r()<.5?['baldosa','#e6e2d8']:alto,
  muro:grande?alto:[toma(r,['bloque','cemento','tolete']),'#e9e4dc'],zocalo:null,vuelo:grande||pisos<2?0:r()<.55?.3+r()*.25:0,placa:toma(r,['blanca','gris','canto']),recerco:r()<.4?toma(r,['#3f7d58','#e6e0d2','#3a3d42','#a8483e']):null,
  ventanal:toma(r,['u0','u1','u2','u3']),ventana:toma(r,['s0','s1','s2']),puerta:toma(r,['p0','p1','p2','p4','p5']),alerito:r()<.35,cobertizo:r()<.2,techo:pisos>2?'terraza':pasos.has(q.techo)?q.techo:'terraza',lona:'#ffffff',vidriera:r()<C.vidriera,letra:floor(r()*4)})
}
const PASO=3.3
// El oficio rota con los metros de calle, con otro paso en cada acera: dos vecinos no venden lo mismo.
const oficioDe=(l,t,lado)=>{const o=l[(t*3+lado*2+floor(t/l.length))%l.length];return o==='comida'&&t%2?'asadero':o}
/** Suma a una receta los frentes de estas calles. Lejos de ellas, la receta queda igual. */
export const conComercio=B=>({...B,
 vestir(q,a){B.vestir?.(q,a);vestirSuba(q,a)},
 andenFijo:(x,z)=>{const c=sitioEn(x,z);return c?calles[c[0]].anden:B.andenFijo?.(x,z)}})
// ---------- Vitrinas ----------
// Un dibujante por local: a crece hacia la derecha de quien mira, y hacia arriba, en metros desde el centro del vano.
const PIEL=[0xc9946c,0xa8744e,0xe0b690],TELAS=[0xc4454f,0x2f4f7f,0xe6e2d8,0x3f7a5c,0xd9a441,0x7f5a9a,0x2b2d32,0xd98aa0,0x6fa3c4,0x8a5a3c]
function pintor(b,P,s,y,o){
 const q=(l,c,d=0)=>b.face('solid',l.map(([a,h])=>P(s-a,y+h,o+d)),c),r=(a,h,w,k,c,d)=>q([[a,h],[a+w,h],[a+w,h+k],[a,h+k]],c,d)
 return {q,r}
}
const camisa=({q,r},a,h,e,c)=>{r(a-.13*e,h,.26*e,.5*e,c,.012);q([[a-.25*e,h+.3*e],[a-.13*e,h+.24*e],[a+.13*e,h+.24*e],[a+.25*e,h+.3*e]],c,.011);q([[a-.25*e,h+.3*e],[a+.25*e,h+.3*e],[a+.11*e,h+.5*e],[a-.11*e,h+.5*e]],c,.011)}
const pantalon=({q},a,h,c)=>{q([[a-.13,h],[a-.02,h],[a,h+.42],[a-.13,h+.62]],c,.012);q([[a+.02,h],[a+.13,h],[a+.13,h+.62],[a,h+.42]],c,.012);q([[a-.13,h+.6],[a,h+.4],[a+.13,h+.6],[a+.12,h+.7]],c,.013)}
const maniqui=(k,a,z)=>{const p=PIEL[floor(z*3)],c=TELAS[floor(z*97)%10],e=TELAS[floor(z*53)%10];pantalon(k,a,.12,e);camisa(k,a,.78,1.05,c);k.r(a-.035,1.28,.07,.1,p,.013);k.q([[a-.08,1.37],[a+.08,1.37],[a+.07,1.55],[a-.07,1.55]],p,.014)}
const zapato=({q},a,h,e,c)=>{q([[a-.13*e,h],[a+.13*e,h],[a+.12*e,h+.06*e],[a-.13*e,h+.12*e]],c,.014);q([[a-.13*e,h],[a+.13*e,h],[a+.13*e,h+.025*e],[a-.13*e,h+.025*e]],0xe9e6dc,.016)}
const cruzVerde=({r},a,h,e)=>{r(a-.05*e,h-.15*e,.1*e,.3*e,0x2f8f55,.02);r(a-.15*e,h-.05*e,.3*e,.1*e,0x2f8f55,.021)}
const pan=({q},a,h,w,c)=>q([[a-w/2,h],[a+w/2,h],[a+w*.36,h+w*.42],[a-w*.36,h+w*.42]],c,.016)
const PANES=[0xc98a45,0xb87434,0xdaa861,0xa8642c]
// Interior: fondo que se oscurece hacia arriba, piso y dos bombillos. Lo que llena cada oficio va delante.
const interior=(k,w,h,c,d=.4)=>{const m=f=>[16,8,0].reduce((s,e)=>s|round((c>>e&255)*f)<<e,0);k.q([[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]],[m(.72),m(.72),m(d*.72),m(d*.72)],0);k.r(-w/2,0,w,.09,m(.6),.004)}
const vitrinas={
 moda(k,w,h,z){
  interior(k,w,h,0x8d8478);k.r(-w/2+.1,1.98,w-.2,.03,0xb9bcbe,.01)
  const n=max(3,floor((w-.5)/.36));for(let i=0;i<n;i++){const a=-w/2+.35+i*(w-.7)/(n-1);if(i&&i<n-1||w<1.8)camisa(k,a,1.42,1.05,TELAS[floor(z*31+i*3)%10])}
  for(let i=1;i<n-1;i++)if((i+floor(z*9))%3)pantalon(k,-w/2+.35+i*(w-.7)/(n-1),.62,[0x3a5478,0x26344c,0x5b7a9c,0x2b2d32][(i+floor(z*5))%4])
  k.r(-w/2+.55,.1,w-1.1,.42,0xb59a76,.012);maniqui(k,-w/2+.28,z);maniqui(k,w/2-.28,(z*7)%1)
 },
 calzado(k,w,h,z){
  interior(k,w,h,0xd9d2c2,.6);const n=max(3,floor(w/.36))
  for(let f=0;f<4;f++){const y=.32+f*.42;k.r(-w/2+.08,y-.04,w-.16,.04,0x8a6a48,.01);for(let i=0;i<n;i++){if((i*7+f*3+floor(z*11))%9===0)continue;zapato(k,-w/2+.24+i*(w-.48)/(n-1),y,1.05,[0x26282c,0x8a4a2c,0xc4454f,0xe9e6dc,0x2f4f7f,0xb98a5a][(i*2+f*3+floor(z*13))%6])}}
 },
 celulares(k,w,h,z){
  interior(k,w,h,0xc4d2dc,.62);const n=max(4,floor(w/.3))
  for(let f=0;f<3;f++)for(let i=0;i<n;i++){const a=-w/2+.2+i*(w-.4)/(n-1);k.r(a-.055,1.12+f*.3,.11,.2,f===2?TELAS[(i*3+floor(z*7))%10]:0x1f2226,.012)}
  k.r(-w/2+.06,.08,w-.12,.74,0x2b4a7c,.02);k.r(-w/2+.1,.5,w-.2,.3,0xa9c4d4,.026);for(let i=0;i<n;i++)k.r(-w/2+.2+i*(w-.4)/(n-1)-.05,.56,.1,.17,0x1f2226,.03)
 },
 optica(k,w,h,z){
  interior(k,w,h,0xe6ebec,.75);const n=max(3,floor(w/.38))
  for(let f=0;f<4;f++){k.r(-w/2+.1,.86+f*.3,w-.2,.02,0x9fb4bc,.01);for(let i=0;i<n;i++){const a=-w/2+.28+i*(w-.56)/(n-1),c=[0x26282c,0x7a3f2c,0x2f4f7f][(i+f)%3];k.r(a-.11,.91+f*.3,.09,.07,c,.014);k.r(a+.02,.91+f*.3,.09,.07,c,.014);k.r(a-.02,.95+f*.3,.04,.014,c,.015)}}
  k.r(-w/2+.06,.08,w-.12,.66,0x4f8fa0,.02)
 },
 drogueria(k,w,h,z){
  interior(k,w,h,0xe9ebe6,.72);const cajas=[0xffffff,0x7fb0cf,0x5fa585,0xe6c860,0xd77f7a,0xb8c9d8]
  for(let f=0;f<4;f++){k.r(-w/2+.08,.94+f*.29,w-.16,.025,0xc2c8c4,.01);let a=-w/2+.13;for(let i=0;a<w/2-.25;i++){const v=azar(floor(z*9999)+i,f+3),l=.09+v*.13;k.r(a,.965+f*.29,l,.12+.11*((v*17)%1),cajas[floor(v*37)%6],.013);a+=l+.025}}
  k.r(-w/2+.06,.08,w-.12,.76,0xf0f1ec,.022);k.r(-w/2+.06,.76,w-.12,.08,0x2f8f55,.026);cruzVerde(k,0,.42,1.3)
 },
 papeleria(k,w,h,z){
  interior(k,w,h,0xcfc6b2,.55)
  for(let f=0;f<3;f++){k.r(-w/2+.08,.92+f*.42,w-.16,.03,0x9a7a54,.01);let a=-w/2+.13;for(let i=0;a<w/2-.18;i++){const v=azar(floor(z*9999)+i,f+11),l=.05+v*.08;k.r(a,.95+f*.42,l,.22+.11*((v*23)%1),TELAS[floor(v*83)%10],.013);a+=l+.02}}
  k.r(-w/2+.06,.08,w*.55,.72,0x8a6a48,.02);k.r(w/2-.85,.08,.72,.85,0xd8d9d4,.024);k.r(w/2-.8,.72,.62,.12,0x3a3d42,.028);k.r(-w/2+.2,.8,.32,.05,0xffffff,.024)
 },
 peluqueria(k,w,h,z){
  interior(k,w,h,0xcfc3b4,.55);const n=w>2.5?3:2,c=[0x2b2d32,0x8f2f35][floor(z*2)];k.r(-w/2,.09,w,.72,0x7d5f4a,.006);k.r(-w/2+.08,2.02,w-.16,.05,0xf3efdf,.01)
  for(let i=0;i<n;i++){
   const a=-w/2+(i+.5)*w/n;k.r(a-.33,1,.66,.95,0x4a3b30,.01);k.r(a-.28,1.05,.56,.85,0x9fb4bd,.013);k.q([[a-.28,1.4],[a+.1,1.9],[a-.08,1.9],[a-.28,1.64]],0xc9d8de,.015)
   k.r(a-.38,.92,.76,.05,0xe6e2d8,.02);for(let e=0;e<4;e++)k.r(a-.32+e*.075,.97,.045,.1+.05*((z*(e+3)*7)%1),TELAS[(e*3+i+floor(z*9))%10],.022)
   // Silla: espaldar, cojín, brazos, columna y base.
   k.q([[a-.2,.5],[a+.2,.5],[a+.16,1.12],[a-.16,1.12]],c,.03);k.r(a-.09,1.12,.18,.12,c,.031);k.r(a-.24,.44,.48,.12,c,.034);for(const e of [-.29,.23])k.r(a+e,.5,.06,.2,0x9a9da0,.036);k.r(a-.035,.16,.07,.28,0xa9acae,.032);k.q([[a-.2,.09],[a+.2,.09],[a+.09,.17],[a-.09,.17]],0x8a8d90,.033)
  }
 },
 panaderia(k,w,h,z){
  interior(k,w,h,0xe2c795,.6);const n=max(4,floor(w/.27))
  for(let f=0;f<2;f++){k.r(-w/2+.1,1.18+f*.4,w-.2,.035,0x8a5f38,.01);for(let i=0;i<n;i++)pan(k,-w/2+.25+i*(w-.5)/(n-1),1.215+f*.4,.24,PANES[(i+f*2+floor(z*7))%4])}
  k.r(-w/2+.06,.08,w-.12,.3,0x8f3f2c,.02);k.r(-w/2+.06,.38,w-.12,.58,0xf2e6c8,.021);k.r(-w/2+.04,.95,w-.08,.05,0xb9bcbe,.03)
  for(let f=0;f<2;f++)for(let i=0;i<n;i++)pan(k,-w/2+.25+i*(w-.5)/(n-1)+f*.06,.42+f*.26,.2,PANES[(i*3+f+floor(z*5))%4])
 },
 comida(k,w,h,z){
  interior(k,w,h,0xc99d6c,.5);const n=w>2.3?2:1;k.r(-w/2,.09,w,.8,0x8a5236,.006)
  k.r(-w/2+.22,1.2,min(1.1,w*.4),.78,0x4a3426,.012);k.r(-w/2+.26,1.24,min(1.02,w*.4-.08),.7,0x25332d,.014);for(let i=0;i<5;i++)k.r(-w/2+.34,1.82-i*.13,min(.9,w*.32)*(.6+.4*((z*(i+3)*7)%1)),.035,0xe9e4d2,.016)
  // Vitrina caliente con su mostrador.
  k.r(w/2-1.2,.09,1.02,.82,0xa9adb0,.016);k.r(w/2-1.16,.95,.94,.5,0xf2dca8,.018);k.r(w/2-1.2,1.45,1.02,.06,0xb0332c,.024);for(let i=0;i<4;i++){pan(k,w/2-1.02+i*.22,1,.17,PANES[(i+floor(z*5))%4]);pan(k,w/2-1.02+i*.22,1.22,.17,PANES[(i+2)%4])}
  for(let i=0;i<n;i++){
   const a=-w/2+.62+i*.98;if(a>w/2-1.3)break
   k.q([[a-.34,.56],[a+.34,.56],[a+.3,.72],[a-.3,.72]],0xb0332c,.034);k.r(a-.035,.12,.07,.46,0x4a4d50,.03);k.r(a-.18,.09,.36,.04,0x4a4d50,.03);k.r(a-.06,.72,.05,.14,0xd9b24a,.036);k.r(a+.03,.72,.05,.12,0xc4454f,.036)
   for(const e of [-1,1]){k.r(a+e*.42-.1,.4,.2,.05,0x5b4030,.032);k.r(a+e*.5-.02,.1,.04,.86,0x5b4030,.031);k.r(a+e*.34-.02,.1,.04,.3,0x5b4030,.031)}
  }
 },
 fruver(k,w,h,z,c,s,y,o){
  interior(k,w,h,0x7f9a6a,.45);const F=['ca_naranja','ca_tomate','ca_banano','ca_verdura','ca_papa','ca_mango','ca_aguacate'],n=max(2,round(w/.75)),g=(w-.16)/n
  for(let f=0;f<3;f++)for(let i=0;i<n;i++){const a=-w/2+.08+(i+.5)*g;c.poner(F[(i*3+f*2+floor(z*7))%7],s-a,y+.24+f*.5,o+.016-.002*f,g-.05,.32);k.r(a-g/2+.02,.1+f*.5,g-.04,.15,0x9a7348,.02)}
  k.r(-w/2+.08,1.72,w-.16,.05,0xe9e4d2,.01)
 }
}
export const vitrinasSuba=vitrinas
// ---------- Tableros ----------
// Señal pequeña del oficio en la punta del aviso.
const senales={moda:(k,a,h,e,c)=>camisa(k,a,h-.25*e,e,c),calzado:(k,a,h,e,c)=>zapato(k,a,h-.09*e,1.7*e,c),drogueria:(k,a,h,e)=>{k.r(a-.22*e,h-.22*e,.44*e,.44*e,0xf0f1ec,.018);cruzVerde(k,a,h,1.15*e)},panaderia:(k,a,h,e,c)=>pan(k,a,h-.12*e,.5*e,c),
 celulares:(k,a,h,e)=>{k.r(a-.12*e,h-.21*e,.24*e,.42*e,0x1f2226,.018);k.r(a-.09*e,h-.15*e,.18*e,.31*e,0x9fc4d8,.02)},optica:(k,a,h,e)=>{for(const d of [-.24,.04])k.r(a+d*e,h-.07*e,.2*e,.15*e,0x4f8fa0,.018);k.r(a-.05*e,h+.02*e,.1*e,.03*e,0x4f8fa0,.019)}}
// estilo: 0 caja con marco, 1 lona lisa con renglón, 2 letra inclinada, 3 franja de color al pie.
function tablero(c,s0,s1,y,h,o,[fondo,letra],texto,estilo,oficio){
 const {b,n,P,cara}=c,D=estilo===1?.05:.12;cara('solid',c.col(fondo),s0,s1,y,y+h,o+D);if(n<2)return
 const F=tono(fondo),L=tono(letra),W=s1-s0,m=(s0+s1)/2
 for(const q of [[P(s0,y,o),P(s0,y,o+D),P(s1,y,o+D),P(s1,y,o)],[P(s0,y+h,o+D),P(s0,y+h,o),P(s1,y+h,o),P(s1,y+h,o+D)],[P(s0,y,o),P(s0,y+h,o),P(s0,y+h,o+D),P(s0,y,o+D)],[P(s1,y,o+D),P(s1,y+h,o+D),P(s1,y+h,o),P(s1,y,o)]])b.face('solid',q,F)
 const k=pintor(b,P,m,y,o+D)
 if(estilo===0)for(const e of [.045,h-.075])k.r(-W/2+.05,e,W-.1,.03,L,.006)
 if(estilo===3)k.r(-W/2,0,W,h*.17,L,.006)
 const sena=W>2.7&&senales[oficio],hueco=sena?.62:0,pie=estilo===1?.2:estilo===3?.17:0
 const {ancho,trazos}=palabra(texto,[.18,.24,.2,.27][estilo]),util=W-.36-hueco,H=min(h*(estilo===1?.46:.56),util/ancho*1.15),e=min(H*[1,.92,1.04,1.1][estilo],util/ancho),mx=hueco/2,y0=h*(.5+pie/2)-H/2
 if(H>.09)for(const q of trazos)k.q(q.map(([a,g])=>[mx+a*e+(estilo===2?g*H*.18-H*.09:0),y0+g*H]),L,.012)
 // Renglón pequeño: dos trazos, como teléfono o dirección que de lejos no se lee.
 if(estilo===1)for(const [a,w] of [[-.55,.6],[.12,.42]])k.r(mx+a*min(1,util/1.6),h*.1,w*min(1,util/1.6),h*.07,L,.01)
 if(sena)sena(k,-W/2+.42,h*(.5+pie/2),min(.9,h*.95),L)
}
const BANDERAS={moda:'ROPA',calzado:'TENIS',celulares:'CELUS',optica:'LENTES',drogueria:'DROGAS',papeleria:'COPIAS',peluqueria:'CORTES',panaderia:'PAN',fruver:'FRUTAS',tienda:'VÍVERES',comida:'MENÚ',asadero:'POLLO',carnes:'CARNES',ferreteria:'LLAVES',variedades:'REGALOS'}
// ---------- Frente completo ----------
export function frenteSuba(c){
 const {b,n,q,r,i,L,A,E,u,v,x,z,P,vuelo,pisos,techo,antepecho,principal,cara,poner,losa,col,lejos,andenEn,id,cotas:{ANDEN,PISO1,PISO}}=c
 const C=calles[q.calle_suba],da=sitioEn(x+u*L/2,z+v*L/2,u,v)?.[0]===q.calle_suba,w=E-A,y1=ANDEN+PISO1
 // Pisos de arriba: ventanal corrido en el segundo o ventanas por crujía.
 for(let k=1;k<pisos;k++){
  const y=y1+(k-1)*PISO,corrido=da&&q.vidriera&&k===1&&w>2.6,o=vuelo+lejos
  if(corrido){
   const a=A+.18,e=E-.18,m=max(2,round((e-a)/1.25)),marco=col(q.recerco??'#c9a24a')
   if(n)cara('solid',marco,a-.06,e+.06,y+.34,y+2.2,o-(n===2?.01:.03))
   b.face('glass',[P(a,y+.4,o),P(a,y+2.14,o),P(e,y+2.14,o),P(e,y+.4,o)],col('#5f7884'),[0,0,0,1,1,1,1,0])
   if(n===2){for(let j=1;j<m;j++)cara('solid',marco,a+(e-a)*j/m-.025,a+(e-a)*j/m+.025,y+.4,y+2.14,o+.02);cara('solid',marco,a,e,y+1.62,y+1.66,o+.021)}
   continue
  }
  const vanos=n?max(1,round(w/3.3)):1,g=w/vanos
  for(let j=0;j<vanos;j++){
   const s=A+(j+.5)*g,W=n?min(2.7,g-.7):g-.9,h=1.45,Y=y+.75;if(W<.6)continue
   if(q.recerco&&n)cara('solid',col(q.recerco),s-W/2-.1,s+W/2+.1,Y-.1,Y+h+.1,o-(n===2?.009:.03))
   poner(W<1.5?q.ventana:q.ventanal,s,Y,o,W,h);if(n===2)losa(s-W/2-.06,s+W/2+.06,Y-.09,.08,vuelo+.09,col('#e4e0d8'),'cemento')
  }
 }
 if(n===2&&pisos>1){// Cables grapados a la placa.
  const Y=y1-.2,O=vuelo+.1;for(let j=0;j<4;j++){const f=t=>Y+.02-.5*t*(1-t),t0=j/4,t1=(j+1)/4;b.face('solid',[P(A+w*t0,f(t0),O),P(A+w*t0,f(t0)+.025,O),P(A+w*t1,f(t1)+.025,O),P(A+w*t1,f(t1),O)],0x1c1d1f)}
  if(q.techo==='terraza'){const m=max(1,round(w/2.6)),g=w/m;for(let j=0;j<m;j++)poner(id&1?'b0':'b1',A+(j+.5)*g,techo+antepecho+.05,vuelo-.03,g,.82)}
 }
 // Costado que no da a la calle: ventana con reja y ya.
 if(!da){if(n&&L>3)for(let j=0,m=max(1,round(L/4.5));j<m;j++){const s=(j+.5)*L/m;poner(j%2?'v1':'v0',s,ANDEN+andenEn(s)+.8,lejos,min(1.6,L/m-.7),1.3)}return true}
 // Primer piso: la puerta de la casa a un lado y el resto en locales.
 const puerta=L>4.3&&pisos>1?1.25:0,izq=q.turno_suba%2,l=C.rubros.split(' '),m=max(1,round((L-puerta)/(L>14?3.9:3.3))),g=(L-puerta)/m
 if(puerta){const s=izq?.62:L-.62,y=ANDEN+andenEn(s);poner(q.puerta,s,y,lejos,.95,2.2);if(n===2)losa(s-.55,s+.55,y-.02,.1,.24,col('#ffffff'),'cemento')}
 const largo=pisos>1?.74:.62,Y=pisos>1?y1-.12:2.62,O=(pisos>1?vuelo:0)+.05
 for(let j=0;j<m;j++){
  const s0=(izq?puerta:0)+j*g,s=s0+g/2,[,metros,lado]=sitioEn(x+u*s,z+v*s)??[0,j*g,0],t=floor(metros/PASO)+lado*3,oficio=oficioDe(l,t,lado),e=oficios[oficio],y=ANDEN+andenEn(s),W=min(g-.34,3.9),h=2.26,z0=azar(id,17+j),cerrado=z0<.1
  // La pieza de fondo le dice a casasCalle.js que hay un local abierto; la vitrina la cubre.
  poner(cerrado?(z0<.05?'c0':'c2'):e[0],s,y,lejos,W,h)
  if(!cerrado&&vitrinas[oficio]){
   const k=pintor(b,P,s,y,lejos+.02)
   if(n===2)vitrinas[oficio](k,W,h,azar(id,29+j),c,s,y,lejos+.02);else if(n)interior(k,W,h,{moda:0x7f7068,calzado:0x9a8a74,drogueria:0xd9dcd6,panaderia:0xc9a468,celulares:0x9fb0bc,optica:0xd0dadc,papeleria:0x9a8f84,peluqueria:0xb3a8ae,comida:0xb08a64,fruver:0x9a8a4a}[oficio])
  }
  if(n===2){const M=col(q.recerco??'#5c6064');for(const e of [s-W/2-.06,s+W/2])cara('solid',M,e,e+.06,y,y+h,lejos+.05);cara('solid',M,s-W/2-.06,s+W/2+.06,y+h,y+h+.07,lejos+.05)
   // Cortina recogida.
   if(!cerrado)losa(s-W/2,s+W/2,y+h+.07,.2,.16,col('#a9adb0'))}
  if(!n)continue
  const comun=porNegocio[e[1]]?.[0];if(n===2&&comun&&!j)poner(comun,s,Y+.1,O+.02,1.2,.3)
  const par=C.tableros[t%C.tableros.length],textos=e.slice(2)
  tablero(c,s0+.08,s0+g-.08,Y,largo,O,par,textos[(floor(t/3)+(id&3))%textos.length],(q.letra+j)%4,oficio)
  // Toldo sobre la entrada, por debajo del tablero.
  if(n===2&&azar(id,51+j)<.3){const T=col(toma(r,popular.toldos)),a=s0+.12,e=s0+g-.12,h1=Y-.02,h0=Y-.38,o1=O+.95,p=[P(a,h1,O),P(a,h0,o1),P(e,h0,o1),P(e,h1,O)];b.face('solid',[p[1],p[0],p[3],p[2]],T);b.face('solid',p,T.clone().multiplyScalar(.55));cara('solid',T.clone().multiplyScalar(.85),a,e,h0-.16,h0,o1)}
 }
 // Lona grande en el segundo piso, de los negocios que ocupan la casa entera.
 if(n&&pisos>2&&w>4.5&&w<9.5&&!q.vidriera&&azar(id,41)<.12){const t=oficios[q.oficio_suba];tablero(c,A+.3,E-.3,y1+.7,1.45,vuelo+.03,C.tableros[(q.turno_suba+2)%C.tableros.length],t[2],1,q.oficio_suba)}
 // Aviso en bandera, a dos caras, con el oficio en letras una debajo de otra.
 if(n===2&&pisos>1&&azar(id,43)<.26){
  const t=BANDERAS[q.oficio_suba]??'AQUÍ',f=izq?L-.4:.4,[fo,le]=C.tableros[(q.turno_suba+1)%C.tableros.length],o0=vuelo+.1,o1=o0+.46,H=.24*t.length+.16,a=y1+.72,g=.05
  for(const [e,O1,O2] of [[f-g,o1,o0],[f+g,o0,o1]]){
   b.face('solid',[P(e,a,O1),P(e,a+H,O1),P(e,a+H,O2),P(e,a,O2)],tono(fo));const d=e<f?-.008:.008,S=O2>O1?1:-1,m=(O1+O2)/2
   for(const [i,l] of [...t].entries())for(const z of palabra(l,.22).trazos)b.face('solid',z.map(([x,y])=>P(e+d,a+H-.08-(i+1)*.24+.04+y*.17,m+S*x*.17)).reverse(),tono(le))
  }
  cara('solid',col(fo),f-g,f+g,a,a+H,o1)
 }
 return true
}
