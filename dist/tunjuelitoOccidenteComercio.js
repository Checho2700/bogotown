// Calles comerciales de Venecia, Fátima, Isla del Sol, La Coruña, Candelaria La Nueva, Arborizadora Alta y Jerusalén: acabados,
// locales, vitrinas, tableros y andenes de cada una. Complementa las recetas de sus casas (casasBarrios.js): casasPopulares.js arma
// la casa y aquí se compone el primer piso de las que dan a estas calles. La vitrina muestra lo que dice el tablero. Los letreros
// son trazos con nombres de oficio, no de negocios de verdad. El motor es el de tunjuelitoComercio.js, con más oficios y lo que se
// saca al andén. Los ejes salen de source/tunjuelitoOccidente/comercio.mjs. © colaboradores de OpenStreetMap (ODbL).
import {porNegocio} from './casasBase.js'
import {palabra} from './tunjuelitoLetras.js'
import {piezas} from './casasPiezas.js'
import {ejes} from './tunjuelitoOccidenteCalles.js'
const {min,max,floor,round,hypot,abs,cos,sin,PI}=Math
const N='#ece9e0'
// alto: acabado y color de los pisos de arriba. tableros: fondo y letra. moderno: parte de locales con frente negro entero.
// casa: parte de casas sin negocio. saca: qué tanto se saca mercancía al andén.
const calles={
 // Diagonales 46A y 47 Sur en Venecia: ropa, zapatos y lencería de punta a punta, fachadas terracota y amarillas.
 dg47:{alto:[['panete','#c07a58'],['panete','#d8b357'],['graniplast','#c9ccca'],['tolete','#ffffff'],['panete','#8f3b38'],['graniplast','#5b5e61'],['tableta','#fff1e4']],recercos:['#4f8a4a','#ece8dc','#3c3e44'],tableros:[['#5b2f7a',N],['#1f2124',N],['#e0c23c','#27508c'],['#b52f2c',N],['#ece9e0','#b5305f'],['#2f6b4a',N],['#c2447a',N]],anden:'cemento',moderno:.3,casa:.05,saca:.6,rubros:'moda calzado moda natural moda celulares calzado comida moda drogueria optica moda miscelanea panaderia moda peluqueria papeleria'},
 // Carrera 54: la avenida de Venecia, con separador. Crema con filo café y tablilla roja; muebles, comida y oficinas.
 cr54:{alto:[['panete','#dcc78f'],['tolete','#ffffff'],['graniplast','#d6d2c8'],['tableta','#e9c9bd'],['panete','#d6d2c8'],['tolete','#f2e6dc']],recercos:['#6a3f34','#ece8dc'],tableros:[['#27508c',N],['#d8b24a','#2b2b2b'],['#b52f2c',N],['#ece9e0','#6a3f34'],['#1f2124','#dcb53c']],anden:'cemento',moderno:.12,casa:.12,saca:.35,rubros:'muebles comida drogueria tienda bicicletas panaderia muebles papeleria comida peluqueria optica taller'},
 // Avenida Carrera 33 en Fátima: verde oliva, ladrillo y ribetes; bicicletas, comida y servicios.
 cr33f:{alto:[['graniplast','#6f7355'],['tolete','#ffffff'],['panete','#c98c70'],['panete','#8f9aa3'],['graniplast','#d6d2c8'],['tolete','#e6dcd4']],recercos:['#c9a24a','#ece8dc'],tableros:[['#d8b24a','#2b2b2b'],['#b52f2c',N],['#7ab23c','#1f2124'],['#27508c',N],['#1f2124',N]],anden:'tablon',moderno:.12,casa:.08,saca:.4,rubros:'bicicletas comida panaderia tienda drogueria taller celulares ferreteria peluqueria salsamentaria miscelanea'},
 // Calle 67B Sur: la calle de Isla del Sol. Terracota y ladrillo crudo, zócalos azules.
 cl67b:{alto:[['panete','#c67a4c'],['bloque','#ffffff'],['tolete','#ffffff'],['panete','#d6cfba'],['tolete','#f2e6dc'],['graniplast','#b9b4a8']],recercos:['#ece8dc','#6a3f34'],tableros:[['#2f6fbf',N],['#b52f2c',N],['#ece9e0','#27508c'],['#d8b24a','#b52f2c'],['#2f6b4a',N]],anden:'tablon',moderno:.05,casa:.07,saca:.45,rubros:'drogueria tienda comida panaderia fruver peluqueria carnes miscelanea ferreteria papeleria celulares moda'},
 // Calle 59C Sur en La Coruña: ladrillo pintado de rojo, grises, cortinas verdes y andén ancho de cemento.
 cl59c:{alto:[['pintado','#b0382f'],['graniplast','#a8aba6'],['tolete','#ffffff'],['panete','#d6d2c8'],['panete','#8a8f93'],['tableta','#ffffff']],recercos:['#ece8dc','#3c3e44'],tableros:[['#d8b24a','#27508c'],['#b52f2c',N],['#8a2030',N],['#1f2124','#e6d24a'],['#ece9e0','#2f6b4a'],['#27508c',N]],anden:'cemento',moderno:.08,casa:.12,saca:.5,rubros:'miscelanea papeleria tienda comida panaderia carnes peluqueria moda drogueria celulares fruver ferreteria'},
 // Calle 64 Sur, la más movida de Candelaria La Nueva: crema con filos naranjas y azules, andén de damero.
 cl64:{alto:[['panete','#e0d3ae'],['tolete','#ffffff'],['panete','#d9d5c8'],['panete','#4f7d5f'],['tolete','#f2e6dc'],['graniplast','#c9ccca']],recercos:['#d0702c','#2f5f9f','#ece8dc'],tableros:[['#d8502a',N],['#5fa3b8',N],['#2f6b4a','#e6d24a'],['#b52f2c',N],['#27508c',N],['#ece9e0','#d8502a']],anden:'damero',moderno:.1,casa:.02,saca:.6,rubros:'drogueria moda comida panaderia fruver celulares carnes calzado tienda miscelanea optica peluqueria salsamentaria papeleria moda'},
 // Carrera 42 en Arborizadora Alta: tres y cuatro pisos con balcón, enchape crema y rosado.
 cr42:{alto:[['panete','#dcd3c0'],['tableta','#fff1e4'],['panete','#c98a84'],['tolete','#ffffff'],['panete','#6f8fb4'],['graniplast','#d6d2c8']],recercos:['#ece8dc','#6a3f34'],tableros:[['#5b3f8f',N],['#27508c',N],['#c2447a',N],['#b52f2c',N],['#d8b24a','#2b2b2b']],anden:'cemento',moderno:.06,casa:.12,saca:.45,rubros:'peluqueria miscelanea comida panaderia tienda drogueria carnes papeleria moda fruver celulares'},
 // Calle 76A Sur y Transversal 49C, en Jerusalén y Potosí: ocre con zócalo azul, bloque a la vista, toldos vinotinto y la ropa afuera.
 cl76:{alto:[['panete','#cf9d62'],['bloque','#ffffff'],['bloque','#ffffff'],['panete','#8fb27a'],['panete','#d6cfba'],['tolete','#f2e6dc'],['panete','#5f8cae']],recercos:['#5f9a4a','#ece8dc'],tableros:[['#8a2a34',N],['#b52f2c',N],['#ece9e0','#27508c'],['#2f6b4a',N],['#d8b24a','#2b2b2b'],['#27508c',N]],anden:'cemento',moderno:0,casa:.15,saca:.75,rubros:'moda tienda fruver comida panaderia ferreteria drogueria carnes peluqueria miscelanea celulares calzado'}
}
// Base de la lámina que queda detrás, rubro para la mercancía del andén y palabras del tablero.
const oficios={
 tienda:['t0','tienda','AUTOSERVICIO','VÍVERES','CIGARRERÍA','LA ESQUINA','GRANOS Y ASEO'],panaderia:['c0','panaderia','PANADERÍA','PAN CALIENTE','PASTELERÍA','PAN Y CAFÉ'],peluqueria:['c0','peluqueria','PELUQUERÍA','BARBERÍA','SALA DE BELLEZA','UÑAS'],
 ferreteria:['ca_ferreteria','ferreteria','FERRETERÍA','ELÉCTRICOS','TORNILLOS','PINTURAS'],papeleria:['c0','papeleria','PAPELERÍA','FOTOCOPIAS','ÚTILES'],comida:['ca_asadero','comida','ASADERO','POLLO BROASTER','POLLO ASADO'],
 miscelanea:['c0','miscelanea','VARIEDADES','PIÑATERÍA','TODO A MIL','JUGUETES'],carnes:['ca_carnes','carnes','CARNES','CARNES FINAS','RES Y CERDO'],drogueria:['c0','drogueria','DROGUERÍA','DROGAS','FARMACIA'],fruver:['c0','fruver','FRUVER','FRUTAS Y VERDURAS','LA COSECHA'],
 moda:['c0','moda','MODA','JEANS','ROPA INTERIOR','CAMISAS','DAMA Y CABALLERO','UNIFORMES'],calzado:['c0','moda','CALZADO','ZAPATOS','TENIS','BOTAS'],celulares:['c0','celulares','CELULARES','ACCESORIOS','SERVICIO TÉCNICO'],optica:['c0','celulares','ÓPTICA','LENTES'],
 natural:['c0','drogueria','TIENDA NATURISTA','VIDA SANA','MIEL Y HIERBAS'],muebles:['c0','ferreteria','MUEBLES','COLCHONES','SALAS Y COMEDORES'],bicicletas:['c0','llantas','BICICLETAS','TALLER DE BICIS','CICLAS Y CASCOS'],
 salsamentaria:['c0','carnes','SALSAMENTARIA','QUESOS Y JAMÓN','LÁCTEOS'],cueros:['c0','ferreteria','CUEROS','MARROQUINERÍA','SUELAS','PIELES'],taller:['ca_taller','llantas','MONTALLANTAS','REPUESTOS','TALLER DE MOTOS','LUBRICANTES']
}
// Pieza sin dibujo: un rincón transparente de la lámina, para callar lo que pondría la casa común.
piezas.nada??=[.976,.92,.994,.99,.95,.1]
export {palabra}
export const ejesComercio=ejes,callesComercio=calles,oficiosComercio=oficios
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map()
for(const k in ejes)for(const [e,p] of ejes[k].entries())for(let i=1,largo=0;i<p.length;i++){
 const t=[k,...p[i-1],...p[i],largo,e],n=tramos.push(t)-1;largo+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
 for(let a=floor((min(t[1],t[3])-14)/M);a<=floor((max(t[1],t[3])+14)/M);a++)for(let b=floor((min(t[2],t[4])-14)/M);b<=floor((max(t[2],t[4])+14)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
}
// Sitio en la calle: su clave, los metros recorridos y el lado.
function sitioEn(x,z,lejos){
 let m=lejos,cual=null
 for(const n of malla.get(floor(x/M)+'_'+floor(z/M))??[]){const [k,a,b,c,d,s,e]=tramos[n],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),h=hypot(x-a-u*t,z-b-v*t);if(h<m){m=h;cual=[k,s+t*hypot(u,v),u*(z-b)-v*(x-a)>0?1:0,e]}}
 return cual
}
export const calleEn=(x,z,lejos=11)=>sitioEn(x,z,lejos)?.[0]??null
const azar=(a,k)=>{const h=Math.imul(a^k*7919,0x9e3779b1)>>>0;return ((Math.imul(h^h>>>15,0x85ebca6b)^h>>>13)>>>0)/4294967296}
// ---------- Ganchos de la receta ----------
export function vestirComercio(q,{r,predio}){
 const ring=predio[3];let sitio=null
 for(let i=0;i<ring.length&&!sitio;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length];if(hypot(X-x,Z-z)>2.2)sitio=sitioEn((x+X)/2,(z+Z)/2,9.5)}
 if(!sitio)return
 const [calle,metros,lado,eje]=sitio,C=calles[calle],id=predio[0],l=C.rubros.split(' ')
 // El oficio rota con los metros de calle, con otro paso en cada acera: dos vecinos no venden lo mismo.
 q.calle_venecia=calle;q.puesto_venecia=[metros,lado,eje];q.turno_venecia=floor(metros/4.6)+lado*4+eje*3;q.oficio_venecia=l[(q.turno_venecia+lado*5)%l.length]
 q.comercio=azar(id,5)<(C.casa??.12)?0:1
 q.moderno=q.comercio&&azar(id,9)<C.moderno
 if(q.tipo==='bodega'||q.tipo==='bloque')return
 if(r()<.76){const [m,c]=C.alto[floor(r()*C.alto.length)];q.alto=[m,c];if(q.tipo==='obra')q.tipo=m;if(r()<.4)q.bajo=['tolete','tableta','bloque'].includes(m)?['panete',q.abajo]:[m,c]}
 if(r()<.34)q.recerco=C.recercos[floor(r()*C.recercos.length)]
 if(q.moderno){q.bajo=['panete','#4b4e52'];q.zocalo=null}
}
export const andenComercio=(x,z)=>{const c=calleEn(x,z,10.5);return c?calles[c].anden:undefined}
const tono=c=>parseInt(c.slice(1),16)
// Taller de dibujo de un frente: rectángulos y polígonos en metros de fachada, con o hacia la calle.
const taller=(c,o)=>{
 const {b,P,cara}=c,k={o,r:(s0,s1,y0,y1,col,d=0)=>cara('solid',c.col(col),s0,s1,y0,y1,o+d),
  p:(q,col,d=0)=>{const a=q.reduce((s,[x,y],i)=>{const [X,Y]=q[(i+1)%q.length];return s+x*Y-X*y},0);b.face('solid',(a>0?[...q].reverse():q).map(([s,y])=>P(s,y,o+d)),c.col(col))}}
 // Óvalo de ocho lados en tres paños.
 k.ovalo=(s,y,a,e,col,d=0)=>{const v=t=>[s+a*cos(t*PI/4+PI/8),y+e*sin(t*PI/4+PI/8)];k.p([v(0),v(1),v(2),v(3)],col,d);k.p([v(3),v(4),v(7),v(0)],col,d);k.p([v(4),v(5),v(6),v(7)],col,d)}
 k.rueda=(s,y,a,col,d=0)=>{const v=t=>[s+a*cos(t*PI/6+PI/12),y+a*sin(t*PI/6+PI/12)];for(let t=0;t<5;t++)k.p([v(t),v(t+1),v(10-t),v(11-t)],col,d)}
 return k
}
// Lo que se ve adentro. s0..s1 es el vano, y0 su piso; mide dos metros veinte de alto.
const PAN=['#c98a3e','#b9742f','#d9a35a','#a8662c'],CAJAS=['#ffffff','#dfe8ea','#3f9a6a','#2f6fae','#ffffff','#d85a4a','#e8c94a'],PIEL=['#7a4a28','#4a2e1e','#a8703c','#c79a62','#2f2420','#8f3a26'],UTIL=['#d8443c','#2f6fae','#e8c23c','#3f9a6a','#8a4fa0','#f0efe8']
const estante=(k,s0,s1,ys,col)=>{for(const y of ys)k.r(s0,s1,y-.04,y,col,.004)}
const vitrinas={
 panaderia(k,s0,s1,y,c,g){const w=s1-s0
  k.r(s0,s1,y,y+2.2,'#4a3524');k.r(s0+.1,s1-.1,y+2.06,y+2.13,'#fff2c8',.004);estante(k,s0+.08,s1-.08,[y+1.06,y+1.42,y+1.78],'#a67a48')
  for(let j=0;j<3;j++)for(let i=0,n=floor(w/.3);i<n;i++)k.ovalo(s0+.24+i*(w-.48)/max(1,n-1),y+1.14+j*.36,.12,.075,PAN[(i+j*2+g)%4],.008)
  k.r(s0,s1,y,y+.42,'#e9e2d2',.01);c.poner('ca_empanadas',(s0+s1)/2,y+.4,k.o+.016,w-.12,.58)},
 drogueria(k,s0,s1,y,c,g){const w=s1-s0
  k.r(s0,s1,y,y+2.2,'#e8eeec');estante(k,s0+.06,s1-.06,[y+.98,y+1.27,y+1.56,y+1.85],'#b9c4c2')
  for(let j=0;j<4;j++)for(let i=0,n=floor((w-.7)/.2);i<n;i++){const h=.12+((i*7+j*5+g)%4)*.025;k.r(s0+.1+i*.2,s0+.26+i*.2,y+.98+j*.29,y+.98+j*.29+h,CAJAS[(i*3+j*2+g)%7],.008)}
  k.r(s0,s1,y,y+.86,'#f4f6f4',.01);k.r(s0,s1,y+.62,y+.72,'#2f9a62',.014)
  const s=s1-.34,h=y+1.55;k.r(s-.075,s+.075,h-.22,h+.22,'#1f8a4c',.014);k.r(s-.22,s+.22,h-.075,h+.075,'#1f8a4c',.016)},
 celulares(k,s0,s1,y,c,g){const w=s1-s0
  k.r(s0,s1,y,y+2.2,'#20262c');k.r(s0+.08,s1-.08,y+2.05,y+2.12,'#eaf6ff',.004);c.poner('ca_colgados',s0+w*.32,y+.95,k.o+.008,w*.56,1.05)
  for(let i=0;i<6;i++){const s=s1-w*.34+(i%3)*w*.11,h=y+1.1+floor(i/3)*.42;k.r(s,s+.13,h,h+.28,'#0f1113',.008);k.r(s+.015,s+.115,h+.03,h+.25,['#5fa8d8','#d87a9a','#7ac8a0'][(i+g)%3],.012)}
  k.r(s0+.04,s1-.04,y,y+.4,'#d7dbdc',.01);k.r(s0+.04,s1-.04,y+.4,y+.86,'#9cc0cc',.01);for(let i=0,n=floor(w/.24);i<n;i++)k.r(s0+.16+i*.24,s0+.28+i*.24,y+.5,y+.72,i%2?'#1a1d20':'#e9e9e6',.014)},
 optica(k,s0,s1,y,c){const w=s1-s0
  k.r(s0,s1,y,y+2.2,'#eef1f2');for(let j=0;j<3;j++){const h=y+1+j*.36;k.r(s0+.1,s1-.1,h-.09,h-.07,'#aeb8bc',.004);for(let i=0,n=floor(w/.46);i<n;i++){const s=s0+.27+i*(w-.54)/max(1,n-1),t=['#23262a','#7a3a2c','#2f4f7a'][(i+j)%3];for(const e of [-.085,.085])k.r(s+e-.07,s+e+.07,h-.045,h+.045,t,.008);k.r(s-.03,s+.03,h+.01,h+.028,t,.01)}}
  k.r(s0,s1,y,y+.8,'#27508c',.01)},
 peluqueria(k,s0,s1,y,c,g){const w=s1-s0,n=max(1,floor(w/.95))
  k.r(s0,s1,y,y+2.2,g%2?'#3a3c40':'#eadfe2');for(let i=0;i<n;i++){const s=s0+w*(i+.5)/n
   k.r(s-.34,s+.34,y+1.02,y+1.98,'#c79a4a',.004);k.r(s-.3,s+.3,y+1.06,y+1.94,'#b9d2da',.008);k.r(s-.4,s+.4,y+.92,y+.97,'#8a6a4a',.01)
   k.r(s-.22,s+.22,y+.42,y+.95,'#1f2124',.014);k.r(s-.28,s+.28,y+.38,y+.5,g%2?'#b52f2c':'#2b2d30',.018);k.r(s-.04,s+.04,y+.08,y+.38,'#b9bcbd',.014);k.r(s-.18,s+.18,y+.03,y+.09,'#b9bcbd',.016)}},
 papeleria(k,s0,s1,y,c,g){const w=s1-s0
  k.r(s0,s1,y,y+2.2,'#f0ead8');estante(k,s0+.06,s1-.06,[y+1,y+1.36,y+1.72],'#9a7a52')
  for(let j=0;j<3;j++)for(let i=0,n=floor((w-.2)/.13);i<n;i++)k.r(s0+.1+i*.13,s0+.2+i*.13,y+1+j*.36,y+1.2+j*.36+((i*5+j+g)%3)*.03,UTIL[(i*5+floor(i/4)+j*2+g)%6],.008)
  k.r(s0,s1,y,y+.88,'#d9d2bd',.01);k.r(s0+.2,s0+w*.42,y+.88,y+1.16,'#c9ccce',.014);k.r(s0+.26,s0+w*.4,y+1.08,y+1.13,'#4a4e52',.018)},
 miscelanea(k,s0,s1,y,c){const w=s1-s0;k.r(s0,s1,y,y+2.2,'#34302c');for(const e of [.27,.73])c.poner('ca_colgados',s0+w*e,y+.72,k.o+.008,w*.44,1.4);k.r(s0,s1,y,y+.66,'#d8c79a',.01);for(let i=0,n=floor(w/.3);i<n;i++)k.r(s0+.1+i*.3,s0+.32+i*.3,y+.66,y+.82,UTIL[i%6],.014)},
 fruver(k,s0,s1,y,c,g){const w=s1-s0,F=['ca_naranja','ca_tomate','ca_banano','ca_verdura','ca_aguacate','ca_mango','ca_papa'],n=max(2,round(w/.62)),e=w/n
  k.r(s0,s1,y,y+2.2,'#2f3a30');for(let j=0;j<3;j++)for(let i=0;i<n;i++){c.poner(F[(i+j*3+g)%7],s0+(i+.5)*e,y+.34+j*.5,k.o+.01+(2-j)*.012,e-.04,.4);k.r(s0+i*e+.02,s0+(i+1)*e-.02,y+.24+j*.5,y+.35+j*.5,'#8a6844',.014+(2-j)*.012)}
  k.r(s0+.1,s1-.1,y+2.03,y+2.1,'#fff2c8',.004)},
 moda(k,s0,s1,y,c,g){const w=s1-s0
  k.r(s0,s1,y,y+2.2,g%3?'#e6dfd2':'#2a2c30');k.r(s0+.08,s1-.08,y+2.07,y+2.13,'#fff6e0',.004)
  if(g%3===2){c.poner('bca_jeans',s0+w*.5,y+.72,k.o+.008,w-.3,1.25)}
  else{c.poner('bca_ropa',s0+w*.62,y+.86,k.o+.008,w*.68,1.12)
   // Dos maniquíes al frente.
   for(const [i,s] of [s0+.36,s0+.92].entries())if(s<s1-.4){const t=['#b52f4a','#2f5f8f','#e0b84a','#3a3c40','#7aa08a'][(g+i*2)%5],p=['#2f3f5c','#3a3c40','#8a6a4a'][(g+i)%3];k.ovalo(s,y+1.72,.085,.12,'#d9c4ac',.014);k.p([[s-.2,y+1.52],[s+.2,y+1.52],[s+.15,y+.98],[s-.15,y+.98]],t,.014);k.p([[s-.15,y+.98],[s+.15,y+.98],[s+.13,y+.2],[s-.13,y+.2]],p,.014)}}
  k.r(s0,s1,y,y+.16,'#8a8478',.012)},
 calzado(k,s0,s1,y,c){const w=s1-s0;k.r(s0,s1,y,y+2.2,'#26282b');c.poner('ca_zapatos',(s0+s1)/2,y+.22,k.o+.008,w-.16,1.8);k.r(s0+.08,s1-.08,y+2.08,y+2.14,'#fff6e0',.006)},
 natural(k,s0,s1,y,c,g){const w=s1-s0
  k.r(s0,s1,y,y+2.2,'#e9efdf');estante(k,s0+.06,s1-.06,[y+.98,y+1.34,y+1.7],'#8a6a44')
  for(let j=0;j<3;j++)for(let i=0,n=floor((w-.2)/.19);i<n;i++){const h=.14+((i*5+j*3+g)%3)*.04,s=s0+.12+i*.19;k.r(s,s+.13,y+.98+j*.36,y+.98+j*.36+h,['#c98a2e','#4f8a4a','#ece6d2','#7a5a34','#8fb27a'][(i*2+j+g)%5],.008);k.r(s+.03,s+.1,y+.98+j*.36+h,y+1.01+j*.36+h,'#2f4a34',.01)}
  k.r(s0,s1,y,y+.86,'#5f9a4a',.01);k.r(s0,s1,y+.8,y+.88,'#c9b98a',.014)},
 muebles(k,s0,s1,y,c,g){const w=s1-s0,t=['#7a3f38','#4f6a7a','#b99a5a','#5a5f52'][g%4],m=(s0+s1)/2,a=min(1.05,w*.44)
  k.r(s0,s1,y,y+2.2,'#d9cfbd');k.r(s0,s1,y,y+.12,'#7a5c40',.004);k.r(m-.34,m+.34,y+1.3,y+1.85,'#6a4a30',.006);k.r(m-.29,m+.29,y+1.35,y+1.8,'#9fb8b0',.01)
  // Sofá: brazos, espaldar, dos cojines y patas; una lámpara de pie al lado.
  k.r(m-a,m+a,y+.42,y+.98,t,.012);k.r(m-a,m+a,y+.16,y+.46,t,.02);for(const e of [-1,1]){k.r(m+e*a-.1,m+e*a+.1,y+.16,y+.72,t,.024);k.r(m+e*a*.45-.24,m+e*a*.45+.24,y+.5,y+.86,'#e6dcc6',.026);k.r(m+e*a*.86-.03,m+e*a*.86+.03,y+.06,y+.16,'#3a2a1e',.02)}
  if(w>2.1){const s=s1-.26;k.r(s-.015,s+.015,y+.1,y+1.45,'#3a3c40',.03);k.p([[s-.17,y+1.45],[s+.17,y+1.45],[s+.1,y+1.78],[s-.1,y+1.78]],'#f2e2b0',.032)}},
 bicicletas(k,s0,s1,y,c,g){const w=s1-s0,n=max(1,floor(w/1.25))
  k.r(s0,s1,y,y+2.2,'#e6e7e2');k.r(s0+.05,s1-.05,y+1.98,y+2.03,'#8d9092',.004)
  for(let j=0;j<2;j++)for(let i=0;i<n;i++){const m=s0+w*(i+.5)/n,h=y+.36+j*.98,t=['#c9302c','#2f6fae','#e0b83a','#3f8f5a','#1f2124'][(i+j*2+g)%5]
   for(const e of [-.33,.33]){k.rueda(m+e,h,.26,'#1b1c1d',.008);k.rueda(m+e,h,.232,'#e6e7e2',.011);k.r(m+e-.01,m+e+.01,h-.22,h+.22,'#9a9d9e',.014);k.r(m+e-.22,m+e+.22,h-.01,h+.01,'#9a9d9e',.014)}
   const b=(p,q)=>{const l=hypot(q[0]-p[0],q[1]-p[1]),a=-(q[1]-p[1])/l*.02,d=(q[0]-p[0])/l*.02;k.p([[p[0]+a,p[1]+d],[q[0]+a,q[1]+d],[q[0]-a,q[1]-d],[p[0]-a,p[1]-d]],t,.018)}
   b([m-.33,h],[m-.02,h-.03]);b([m-.33,h],[m-.12,h+.34]);b([m-.12,h+.34],[m-.02,h-.03]);b([m-.12,h+.3],[m+.24,h+.36]);b([m-.02,h-.03],[m+.24,h+.36]);b([m+.33,h],[m+.22,h+.46]);k.r(m-.2,m-.04,h+.38,h+.43,'#1b1c1d',.02);k.r(m+.16,m+.3,h+.46,h+.5,'#1b1c1d',.02)}},
 salsamentaria(k,s0,s1,y,c,g){const w=s1-s0
  k.r(s0,s1,y,y+2.2,'#efe9dc');k.r(s0+.06,s1-.06,y+1.98,y+2.02,'#9a9c9e',.004);for(let i=0,n=floor(w/.24);i<n;i++){const s=s0+.2+i*.24,h=.34+((i*3+g)%3)*.09;k.ovalo(s,y+1.96-h/2,.055,h/2,['#8f3a30','#b0563c','#c98a5a'][(i+g)%3],.008)}
  k.r(s0,s1,y,y+.5,'#f2f3f0',.01);k.r(s0,s1,y+.5,y+1.12,'#bcd6dc',.01);for(let i=0,n=floor(w/.34);i<n;i++)k.r(s0+.1+i*.34,s0+.36+i*.34,y+.58,y+.84,['#f0d47a','#d98a86','#f3ead0','#c0564c'][(i+g)%4],.014);k.r(s0,s1,y+1.1,y+1.16,'#c9ccce',.016)},
 cueros(k,s0,s1,y,c,g){const w=s1-s0,n=max(2,round(w/.62)),e=w/n
  k.r(s0,s1,y,y+2.2,'#3b332c');k.r(s0+.06,s1-.06,y+2,y+2.05,'#8d9092',.004)
  // Pieles colgadas, con su contorno irregular, y rollos abajo.
  for(let i=0;i<n;i++){const s=s0+(i+.5)*e,a=e*.42,t=PIEL[(i*2+g)%6];k.p([[s-a,y+1.98],[s+a,y+1.98],[s+a*.8,y+1.6],[s-a*.8,y+1.6]],t,.008);k.p([[s-a*.8,y+1.6],[s+a*.8,y+1.6],[s+a,y+1.12],[s-a*.9,y+1.05]],t,.008);k.p([[s-a*.9,y+1.05],[s+a,y+1.12],[s+a*.45,y+.82],[s-a*.3,y+.76]],t,.008)}
  for(let i=0,m=floor(w/.3);i<m;i++)for(let j=0;j<2;j++)k.ovalo(s0+.18+i*.3+(j?.14:0),y+.15+j*.25,.13,.13,PIEL[(i+j*3+g+1)%6],.014)}
}
// Símbolo pequeño del oficio, a la punta del tablero.
const simbolos={
 natural:(k,s,y,h,c)=>{k.p([[s-h*.3,y-h*.3],[s+h*.02,y-h*.26],[s+h*.32,y+h*.32],[s-h*.18,y+h*.16]],c,.13)},
 bicicletas:(k,s,y,h,c)=>{for(const e of [-.24,.24])k.ovalo(s+h*e,y-h*.08,h*.2,h*.2,c,.13);k.r(s-h*.2,s+h*.22,y+h*.1,y+h*.17,c,.132)},
 drogueria:(k,s,y,h,c)=>{k.r(s-h*.12,s+h*.12,y-h*.36,y+h*.36,c,.13);k.r(s-h*.36,s+h*.36,y-h*.12,y+h*.12,c,.132)},
 panaderia:(k,s,y,h,c)=>{k.ovalo(s,y,h*.42,h*.24,c,.13)},
 cueros:(k,s,y,h,c)=>{k.p([[s-h*.38,y+h*.32],[s+h*.38,y+h*.32],[s+h*.22,y],[s-h*.22,y]],c,.13);k.p([[s-h*.22,y],[s+h*.22,y],[s+h*.34,y-h*.34],[s-h*.34,y-h*.34]],c,.13)},
 optica:(k,s,y,h,c)=>{for(const e of [-.2,.2])k.ovalo(s+h*e,y,h*.18,h*.16,c,.13)}
}
/** Tablero: caja con canto y, de cerca, la palabra en trazos con su propio grueso e inclinación. */
export function tablero(c,s0,s1,y,h,o,[fondo,letra],texto,oficio,estilo){
 const {b,n,P,cara}=c,D=.12;cara('solid',c.col(fondo),s0,s1,y,y+h,o+D);if(n<2)return
 const F=tono(fondo);for(const q of [[P(s0,y,o),P(s0,y,o+D),P(s1,y,o+D),P(s1,y,o)],[P(s0,y+h,o+D),P(s0,y+h,o),P(s1,y+h,o),P(s1,y+h,o+D)],[P(s0,y,o),P(s0,y+h,o),P(s0,y+h,o+D),P(s0,y,o+D)],[P(s1,y,o+D),P(s1,y+h,o+D),P(s1,y+h,o),P(s1,y,o)]])b.face('solid',q,F)
 const k=taller(c,o),icono=simbolos[oficio]&&s1-s0>2.6&&estilo%2===0,sub=estilo===3
 if(estilo===1){k.r(s0+.05,s1-.05,y+.05,y+.09,letra,D+.006);k.r(s0+.05,s1-.05,y+h-.09,y+h-.05,letra,D+.006)}
 if(sub)k.r(s0,s1,y,y+h*.2,letra,D+.005)
 const g=[.2,.17,.25,.22][estilo],cursiva=[0,0,0,.22][estilo],{ancho,trazos}=palabra(texto,g),W=s1-s0-.36-(icono?h:0),H=min(h*(sub?.5:.56),W/ancho*1.15),a=min(H*[1.05,.92,1.12,1][estilo],W/ancho)
 if(H<.1)return
 // La fachada crece hacia la izquierda de quien mira: el símbolo va del lado donde empieza la palabra.
 const m=(s0+s1)/2-(icono?h*.42:0),y0=y+h*(sub?.62:.48)-H/2,co=tono(letra)
 for(const q of trazos)b.face('solid',q.map(([u,e])=>P(m-(u+e*cursiva)*a,y0+e*H,o+D+.012)),co)
 if(icono)simbolos[oficio](k,min(s1-h*.5,m+ancho*a/2+h*.55),y+h*.5,h,letra)
}
// Compone el primer piso de la casa: puerta, locales con su vitrina y tableros. Lo que casasPopulares.js pondría después
// en ese piso queda sin pieza («nada»), y los pisos de arriba siguen siendo los suyos.
export function frenteComercio(c){
 const {q,n,L,vuelo,principal,pisos,x,z,u,v,id,poner,lejos,andenEn,losa,col}=c
 if(q.previo_venecia){Object.assign(q,q.previo_venecia);q.previo_venecia=null}
 if(!n||!q.calle_venecia||!q.comercio||L<2.6||q.tipo==='bodega'&&L>16)return false
 if(calleEn(x+u*L/2,z+v*L/2,10.5)!==q.calle_venecia)return false
 // En las esquinas el frente más largo suele dar a la otra calle: el costado que da a ésta también tiene su local.
 if(!principal){const f=c.P(L/2,0,.4);if(c.vecino?.(f[0],f[2],id))return false}
 // En cuesta fuerte manda el frente de ladera, que baja cada puerta a su andén.
 if(abs(andenEn(L-.3)-andenEn(.3))>.42||andenEn(L/2)<-.9)return false
 const C=calles[q.calle_venecia],l=C.rubros.split(' '),yL=.16+andenEn(L/2),grande=q.tipo==='bloque'||q.tipo==='bodega'
 const puerta=principal&&pisos>1&&L>3.7&&!grande,libre=L-.24-(puerta?1.08:0),m=max(1,round(libre/3.1)),w=libre/m,lado=azar(id,3)<.5,s00=.12+(puerta&&lado?1.08:0)
 if(puerta){const s=lado?.62:L-.62;const y=.16+andenEn(s);poner(q.puerta,s,y,lejos,.95,2.12);if(n===2)losa(s-.55,s+.55,y-.02,.1,.24,col('#ffffff'),'cemento')}
 // Una casa es casi siempre un solo negocio; de nueve metros en adelante, dos o más.
 const uno=L<9&&!grande,cierra=azar(id,21)
 // El segundo negocio en adelante: el que sigue en la lista de la calle, sin repetir los de esta fachada ni los de los vecinos.
 const ya=new Set(uno?[]:[-4,-3,-2,-1,1,2,3,4].map(k=>l[(q.turno_venecia+k+(q.puesto_venecia?.[1]??0)*5+l.length)%l.length])),varios=[q.oficio_venecia];if(!uno){ya.add(q.oficio_venecia);for(let i=1;i<m;i++){let e=l[(q.turno_venecia+i*2+3)%l.length];for(let k=0;k<l.length&&(ya.has(e)||e===varios[i-1]);k++)e=l[(q.turno_venecia+i*2+3+k)%l.length];if(e===varios[i-1])e=l.find(o=>o!==e);ya.add(e);varios.push(e)}}
 for(let i=0;i<m;i++){
  const s0=s00+i*w+.09,s1=s00+(i+1)*w-.09,s=(s0+s1)/2,e=uno?q.oficio_venecia:varios[i],O=oficios[e],W=s1-s0,y=.16+min(.2,andenEn(s))
  // Una de cada siete cortinas está abajo, pero nunca la única.
  if(m>1&&i&&azar(id,31+i)<.24||m===1&&cierra<.07){poner(azar(id,33+i)<.6?'c0':'c2',s,y,lejos,W,2.3);continue}
  poner(O[0],s,y,lejos,W,2.3)
  const dibujo=vitrinas[e]
  if(n===2&&dibujo){dibujo(taller(c,lejos+.014),s0+.05,s1-.05,y+.03,c,(q.turno_venecia+i*3+(id&3))%12)
   const k=taller(c,lejos+.09),t=q.moderno?'#1f2124':'#c9ccca';k.r(s0,s0+.07,y,y+2.3,t);k.r(s1-.07,s1,y,y+2.3,t);k.r(s0,s1,y+2.2,y+2.34,t)}
 }
 // Tablero sobre los locales: uno corrido, o uno por local si venden cosas distintas.
 const Y=pisos>1?vuelo?2.5:2.58:2.46,h=q.moderno?1.02:pisos>1?.62+azar(id,51)*.24:.6,o=(pisos>1?vuelo:0)+.05,k=uno?1:m
 const comun=porNegocio[oficios[q.oficio_venecia][1]]?.[0];if(n===2&&comun)poner(comun,L/2,Y+.12,o+.02,1.1,.24)
 for(let i=0;i<k;i++){
  const a=(uno?s00:s00+i*w)+.05,b=(uno?s00+libre:s00+(i+1)*w)-.05,e=uno?q.oficio_venecia:varios[i],t=oficios[e],par=q.moderno?C.tableros.find(p=>p[0]==='#1f2124')??['#1f2124',N]:C.tableros[(q.turno_venecia+i)%C.tableros.length]
  tablero(c,a,b,Y,h,o,par,t[2+(floor((q.turno_venecia+i)/3)+(id&3))%(t.length-2)],e,floor(azar(id,61+i)*4))
 }
 if(n===2&&!q.moderno&&azar(id,71)<.42){// Toldo corrido bajo el tablero.
  const t=azar(id,73)<.5?q.toldo:C.tableros[(q.turno_venecia+1)%C.tableros.length][0],a=s00+.04,b=s00+libre-.04,D=(pisos>1?vuelo:0)+.95,Q=[c.P(a,2.44+yL-.16,.04),c.P(b,2.44+yL-.16,.04),c.P(b,2.2+yL-.16,D),c.P(a,2.2+yL-.16,D)];c.b.face('solid',Q,col(t));c.b.face('solid',[...Q].reverse(),col(t).multiplyScalar(.6))
  const fr=taller(c,D);for(let i=0,N=max(4,round(libre/.5)),g=(b-a)/N;i<N;i++)fr.r(a+i*g,a+(i+1)*g,2.02+yL-.16,2.2+yL-.16,i%2?'#ece9e0':t)
 }
 // Aviso de lado, perpendicular a la fachada: caja delgada de dos caras.
 if(n===2&&principal&&pisos>1&&azar(id,81)<.2){const par=C.tableros[(q.turno_venecia+2)%C.tableros.length],s=azar(id,83)<.5?.3:L-.3,a=vuelo+.08,F=col(par[0]),y0=3.35
  for(const d of [-.05,.05]){const Q=[c.P(s+d,y0,a),c.P(s+d,y0,a+.75),c.P(s+d,y0+.75,a+.75),c.P(s+d,y0+.75,a)];c.b.face('solid',d<0?Q:[...Q].reverse(),F)}
  taller(c,a+.75).r(s-.05,s+.05,y0,y0+.75,par[0])}
 // Lo que se saca al andén, contra la fachada: maniquíes, canastas de fruta, un caballete con precios, bicicletas o bultos.
 if(n===2&&principal&&azar(id,91)<C.saca){
  const e=q.oficio_venecia,s=s00+w*(.2+azar(id,93)*.25),f=c.lejos,K=(a,y0,y1,l,p,o,t)=>{const y=.16+andenEn(a),A=a-l/2,B=a+l/2,Q=(d,h,g)=>c.P(d,y+h,g),co=col(t),lat=co.clone?.().multiplyScalar(.72)??co,F=l=>c.b.face('solid',l,co),G=l=>c.b.face('solid',l,lat)
   F([Q(A,y0,o+p),Q(A,y1,o+p),Q(B,y1,o+p),Q(B,y0,o+p)]);F([Q(A,y1,o+p),Q(A,y1,o),Q(B,y1,o),Q(B,y1,o+p)]);G([Q(A,y0,o),Q(A,y1,o),Q(A,y1,o+p),Q(A,y0,o+p)]);G([Q(B,y0,o+p),Q(B,y1,o+p),Q(B,y1,o),Q(B,y0,o)])}
  if(e==='moda'||e==='calzado'){for(const [i,a] of [s,s+.55].entries()){if(a>L-.5)break;const t=['#b52f4a','#2f5f8f','#e0b84a','#ece6da','#7aa08a','#8a4fa0'][(q.turno_venecia+i*2)%6];K(a,0,.06,.3,.3,f+.12,'#8a8478');K(a,.06,.82,.26,.16,f+.2,['#2f3f5c','#3a3c40','#8a6a4a'][(q.turno_venecia+i)%3]);K(a,.82,1.42,.38,.2,f+.18,t);K(a,1.46,1.68,.15,.16,f+.2,'#d9c4ac')}c.choca?.(s-.2,min(L-.3,s+.75),.05,.5)}
  else if(['fruver','tienda','carnes'].includes(e)){for(let i=0;i<3;i++){const a=s+i*.5;if(a>L-.4)break;K(a,0,.42+i%2*.14,.44,.36,f+.06,'#8a6844');K(a,.42+i%2*.14,.52+i%2*.14,.38,.3,f+.09,['#e08a2c','#c9302c','#e6c93a','#5f9a4a','#8a5a34'][(q.turno_venecia+i)%5])}c.choca?.(s-.22,min(L-.2,s+1.22),.02,.44)}
  else if(['ferreteria','taller','muebles'].includes(e)){K(s,0,.5,.62,.4,f+.06,e==='muebles'?'#6a4a30':'#4a4d50');K(s,.5,.62,.5,.34,f+.09,e==='muebles'?'#b99a5a':'#c9302c');c.choca?.(s-.32,s+.32,.02,.48)}
  else{// Caballete de dos tablas con renglones de precios.
   const a=s+.25,y=.16+andenEn(a),t=['#1f2124','#27508c','#8a2030'][q.turno_venecia%3],o=f+.42,Q=(d,h,g)=>c.P(a+d,y+h,g)
   for(const [g,G,k] of [[o+.3,o+.12,1],[o-.06,o+.12,-1]]){const l=[Q(-.27,0,g),Q(-.27,.92,G),Q(.27,.92,G),Q(.27,0,g)];c.b.face('solid',k>0?l:l.reverse(),col(t));if(k>0)for(let i=0;i<4;i++){const h=.74-i*.16,z=T=>g+(G-g)*T/.92+.012;c.b.face('solid',[Q(-.2,h,z(h)),Q(-.2,h+.07,z(h+.07)),Q(.2-(i*7%3)*.06,h+.07,z(h+.07)),Q(.2-(i*7%3)*.06,h,z(h))],col(i?'#ece9e0':'#e6c93a'))}}
   c.choca?.(a-.27,a+.27,.34,.76)}
 }
 // Se apaga lo que casasPopulares.js pondría en este piso, sólo para este lado.
 q.previo_venecia={comercio:q.comercio,puerta:q.puerta,garaje:q.garaje,reja:q.reja}
 if(!grande)Object.assign(q,{comercio:0,puerta:'nada',garaje:'nada',reja:'nada'})
 return true
}

/** La receta del barrio con estas calles encima. El frente de comercio reemplaza el propio de la receta; lo demás sigue igual. */
export const conComercio=B=>({...B,vestir:(q,o)=>{B.vestir?.(q,o);vestirComercio(q,o)},frente:c=>!frenteComercio(c)&&B.frente?.(c)===true,andenFijo:(x,z)=>andenComercio(x,z)??B.andenFijo?.(x,z)})
