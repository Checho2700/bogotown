// Calles comerciales de Engativá occidental y del borde de Suba: la Carrera 121 del pueblo, la Calle 67 y la Transversal 113F entre Villa
// Gladys y Sabanas del Dorado, la Calle 70C y las Carreras 111C, 112 y 112A en Garcés Navas, la Calle 72F en Villas de Granada, las
// Calles 76 y 76A en Unir, la Calle 132D en Santa Cecilia y la Calle 138 en Lisboa. Envuelve las recetas de esos barrios: casasPopulares.js arma las casas y aquí se
// decide qué cambia en las que dan a estas calles; las demás quedan igual. Lo que se ve por la puerta es siempre lo que dice el
// tablero: el oficio del mapa donde lo hay y, si no, uno que rota con los metros de calle. Los letreros son oficios, no negocios de
// verdad. Letra, dibujos y tableros, los de bosaOccidenteComercio.js. Trazo de las calles y gente: source/engativa/comercio.mjs.
import {porNegocio} from './casasBase.js'
import {piezas} from './casasPiezas.js'
import {ejes,oficiosMapa,locales} from './engativaComercioDatos.js'
const {min,max,floor,round,hypot,abs,sin,cos,PI}=Math,N='#f1efe8'
// Cada calle: acabados de los pisos altos, del primero, tableros [fondo, letra, detalle], toldos, andén, parte de avisos grandes, parte
// con toldo y oficios en orden.
const calles={
 // Carrera 121, la principal del pueblo: tableta parda y ladrillo, primeros pisos rojos y blancos, asaderos, ferreterías y buses.
 cr121:{alto:[['tableta','#e2d3c6'],['tolete','#f2e6dc'],['panete','#ddd6c6'],['tolete','#ffffff'],['graniplast','#a9a49a'],['panete','#c9b58f']],bajo:['#a8322c','#dcd8cc','laja','#3f4a52'],tableros:[['#b32a25',N,'#e0b13a'],['#e4e2da','#b32a25','#27508c'],['#27508c',N,'#d8b24a'],['#d8b24a','#2b2b2b','#b8432f'],['#2f6b3e',N,'#d8b24a'],['#24262a','#e0b13a',N]],toldos:['#a8483e','#54739a','#5d8262'],anden:'cemento',valla:.08,toldo:.3,rubros:'comida ferreteria panaderia celulares tienda drogueria taller moda miscelanea peluqueria carnes papeleria'},
 // Calle 67, Villa Gladys: cuatro pisos con paños verdes y rojos entre marcos crema, toldos claros y mesas en el andén.
 cl67:{alto:[['panete','#7f9a5e'],['tolete','#ffffff'],['panete','#a8474a'],['tableta','#fff1e4'],['graniplast','#b9b4a6'],['panete','#d8cda9']],bajo:['laja','#d3cbb6','#6d4b38'],tableros:[['#2f6b3e',N,'#d8b24a'],['#27508c',N,'#b8432f'],['#e4e2da','#2f6b3e','#b8432f'],['#9c3a34',N,'#f3dc8a'],['#24262a',N,'#d8b24a']],toldos:['#d8d2c4','#5d8262','#a8483e'],anden:'anden',valla:.06,toldo:.42,rubros:'panaderia comida fruver tienda peluqueria drogueria moda papeleria celulares carnes miscelanea ferreteria'},
 // Transversal 113F, Sabanas del Dorado: ladrillo con franjas crema frente a la reja de los multifamiliares, primer piso ocre.
 tv113f:{alto:[['tolete','#ffffff'],['tolete','#f2e6dc'],['panete','#8fae88'],['graniplast','#c9c4b6'],['tableta','#ffffff'],['panete','#d5cdb8']],bajo:['#c08a4a','laja','tolete'],tableros:[['#c9603a',N,'#f3dc8a'],['#e4e2da','#9c3a34','#27508c'],['#27508c',N,'#d8b24a'],['#2f7a4a',N,'#d8b24a'],['#6b4f86',N,'#f3dc8a']],toldos:['#5d8262','#c99a52','#a8483e'],anden:'cemento',valla:.05,toldo:.36,rubros:'tienda miscelanea comida peluqueria panaderia taller papeleria drogueria ferreteria fruver moda celulares'},
 // Calle 70C, frente al parque La Riviera: ladrillo de tres y cuatro pisos con placas a la vista.
 cl70c:{alto:[['tolete','#ffffff'],['tolete','#efdccc'],['tableta','#ffffff'],['panete','#dcd8cc'],['graniplast','#8d9297'],['tolete','#f2e6dc']],bajo:['laja','#7b3b32','tableta'],tableros:[['#24262a','#e0b13a','#b8432f'],['#b8432f',N,'#f3dc8a'],['#2a6fb0',N,'#d8b24a'],['#e4e2da','#24262a','#b8432f'],['#2f6b3e',N,'#d8b24a']],toldos:['#54739a','#a8483e','#5d8262'],anden:'anden',valla:.09,toldo:.26,rubros:'comida drogueria panaderia peluqueria celulares tienda papeleria moda fruver miscelanea carnes ferreteria'},
 // Garcés Navas, Carreras 111C, 112 y 112A: ladrillo naranja y tableta crema con marcos negros, materas en el andén.
 garces:{alto:[['tolete','#ffffff'],['tableta','#fff1e4'],['tolete','#ffe9da'],['panete','#d9cba6'],['tableta','#ffffff'],['panete','#b9785c']],bajo:['laja','tableta','#d3c39a'],tableros:[['#2f7a4a',N,'#d8b24a'],['#d8b24a','#2b2b2b','#b8432f'],['#e4e2da','#27508c','#b8432f'],['#b03a6a',N,'#f3dc8a'],['#27408a',N,'#d8b24a'],['#9c3a34',N,'#d8b24a']],toldos:['#a8483e','#5d8262','#c99a52'],anden:'anden',valla:.06,toldo:.34,rubros:'panaderia tienda peluqueria drogueria fruver comida miscelanea celulares carnes papeleria moda ferreteria'},
 // Calle 72F, Villas de Granada: ladrillo con vivos verdes y amarillos y un andén de ladrillo de cinco metros.
 cl72f:{alto:[['tolete','#ffffff'],['tolete','#ffe9da'],['panete','#4f7f63'],['tolete','#f2e6dc'],['panete','#d8b45a'],['tableta','#ffffff']],bajo:['tolete','#41684f','laja'],tableros:[['#2f6b3e',N,'#f3dc8a'],['#24262a',N,'#d8b24a'],['#c9603a',N,'#f3dc8a'],['#e4e2da','#b8432f','#2f6b3e'],['#2a6fb0',N,'#d8b24a']],toldos:['#5d8262','#24483a','#a8483e'],anden:'tablon',valla:.07,toldo:.4,rubros:'comida peluqueria drogueria panaderia moda papeleria celulares comida miscelanea tienda fruver carnes'},
 // Calles 76 y 76A, Unir: calle destapada entre casas de ladrillo recién levantadas, ventanas de película azul y portones de lámina.
 unir:{alto:[['tolete','#ffffff'],['tolete','#f2e6dc'],['panete','#d6cfba'],['tableta','#ffffff'],['graniplast','#a9adae'],['quemado','#ffffff']],bajo:['#d3cbb6','laja','#6f7a80'],tableros:[['#d8b24a','#2b2b2b','#b8432f'],['#27508c',N,'#d8b24a'],['#e4e2da','#b8432f','#27508c'],['#2f7a4a',N,'#d8b24a'],['#c9603a',N,'#f3dc8a']],toldos:['#54739a','#5d8262'],anden:'cemento',valla:.03,toldo:.3,rubros:'tienda ferreteria comida panaderia taller fruver peluqueria carnes drogueria miscelanea papeleria celulares'},
 // Calle 132D, Santa Cecilia: naranjas y verdes entre muros de ladrillo, ventanales azules y andén rojizo.
 cl132d:{alto:[['panete','#d98a52'],['tolete','#f2e6dc'],['panete','#5f8a5a'],['tolete','#ffffff'],['graniplast','#a9adae'],['panete','#d5cdb8']],bajo:['#6b7a45','laja','#8a5a3c'],tableros:[['#2f7a4a',N,'#f3dc8a'],['#24262a','#e0b13a','#b8432f'],['#b2322c',N,'#d8b24a'],['#27508c',N,'#d8b24a'],['#e4e2da','#b2322c','#2f7a4a'],['#b03a6a',N,'#d8b24a']],toldos:['#5d8262','#a8483e','#54739a'],anden:'tablon',valla:.1,toldo:.34,rubros:'moda comida celulares panaderia fruver miscelanea drogueria carnes peluqueria ferreteria tienda papeleria'},
 // Calle 138, Lisboa: angosta, enchapes grises y negros, ladrillo con ventanas azules y mercancía en la puerta.
 cl138:{alto:[['graniplast','#5d6166'],['tolete','#ffffff'],['quemado','#ffffff'],['tolete','#f2e6dc'],['panete','#cdc8b8'],['graniplast','#8d9297']],bajo:['#dcd8cc','laja','#3f7a5c'],tableros:[['#e4e2da','#24262a','#b8432f'],['#d8b24a','#2b2b2b','#b8432f'],['#27508c',N,'#d8b24a'],['#b8432f','#f3dc8a',N],['#2f6b3e',N,'#d8b24a']],toldos:['#54739a','#a8483e'],anden:'cemento',valla:.05,toldo:.38,rubros:'tienda carnes ferreteria comida panaderia fruver taller peluqueria moda papeleria miscelanea drogueria'}
}
// Lo que se ve al entrar a cada oficio, el negocio de casasBase.js que saca su mercancía al andén, su dibujo y lo que dice el tablero.
const oficios={
 tienda:['t0','tienda','bolsa','CIGARRERÍA','VÍVERES','AUTOSERVICIO','MINIMERCADO','LICORES','LA ESQUINA'],panaderia:['t2','panaderia','pan','PANADERÍA','PASTELERÍA','PAN CALIENTE','CAFÉ Y PAN'],peluqueria:['t4','peluqueria','poste','PELUQUERÍA','BARBERÍA','UÑAS Y CEJAS','BELLEZA'],
 ferreteria:['ca_ferreteria','ferreteria','llave','FERRETERÍA','PINTURAS','HERRAJES','ELÉCTRICOS'],papeleria:['t5','papeleria','lapiz','PAPELERÍA','FOTOCOPIAS','ÚTILES'],comida:['t9','comida','olla','RESTAURANTE','ASADERO','ALMUERZOS','BROASTER','COMIDA CASERA','DESAYUNOS'],
 miscelanea:['t8','miscelanea','globo','VARIEDADES','PIÑATERÍA','REGALOS','TODO HOGAR'],carnes:['ca_carnes','carnes','res','CARNES','CARNES FINAS','FAMA'],drogueria:['t3','drogueria','cruz','DROGUERÍA','DROGAS','FARMACIA'],
 fruver:['t7','fruver','fruta','FRUVER','FRUTAS Y VERDURAS','LA COSECHA'],moda:['t1','moda','gancho','MODA','ROPA','JEANS','UNIFORMES'],celulares:['t6','celulares','celular','CELULARES','TECNOLOGÍA','ACCESORIOS'],taller:['ca_taller','llantas','rueda','BICICLETAS','TALLER','MONTALLANTAS','REPUESTOS']
}
export const ejesComercio=ejes,callesComercio=calles,oficiosComercio=oficios
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map(),FRENTE=13.4,PASO=4.6
for(const k in ejes)for(const [linea,p] of ejes[k].entries())for(let i=1,largo=linea*1e4;i<p.length;i++){
 const t=[k,...p[i-1],...p[i],largo],n=tramos.push(t)-1;largo+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
 for(let a=floor((min(t[1],t[3])-14)/M);a<=floor((max(t[1],t[3])+14)/M);a++)for(let b=floor((min(t[2],t[4])-14)/M);b<=floor((max(t[2],t[4])+14)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
}
// Sitio en la calle: su clave, los metros recorridos (cada tramo suelto arranca en otros diez mil) y el lado.
// Con la normal del frente (nx,nz) sólo cuenta la calle que ese lado mira.
function sitioEn(x,z,lejos=FRENTE,nx,nz){
 let m=lejos,cual=null
 for(const n of malla.get(floor(x/M)+'_'+floor(z/M))??[]){const [k,a,b,c,d,s]=tramos[n],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),X=a+u*t-x,Z=b+v*t-z,h=hypot(X,Z);if(h<m&&(nx===undefined||(X*nx+Z*nz)/(h||1)>.6)){m=h;cual=[k,s+t*hypot(u,v),u*(z-b)-v*(x-a)>0?1:0,h]}}
 return cual
}
export const calleEn=(x,z,lejos)=>sitioEn(x,z,lejos)?.[0]??null
// El oficio del mapa, si hay uno al frente mismo del local.
const delMapa=(x,z)=>{let m=7,o=null;for(const [a,b,t] of locales){const h=hypot(a-x,b-z);if(h<m){m=h;o=oficiosMapa[t]}}return oficios[o]?o:null}
// ---------- Letra de tablero: pocos trazos por letra; cada negocio la lleva más gruesa, más ancha o inclinada ----------
const O=[[.2,0],[0,.24],[0,.76],[.2,1],[.52,1],[.72,.76],[.72,.24],[.52,0]],letras={
 A:[.8,[[0,0],[.4,1],[.8,0]],[[.16,.32],[.64,.32]]],B:[.7,[[.45,.53],[0,.53],[0,1],[.42,1],[.62,.86],[.62,.66],[.45,.53],[.7,.36],[.7,.14],[.48,0],[0,0],[0,.53]]],C:[.7,[[.7,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.7,.2]]],D:[.72,[[0,0],[0,1],[.45,1],[.72,.74],[.72,.26],[.45,0],[0,0]]],
 E:[.6,[[.6,1],[0,1],[0,0],[.6,0]],[[0,.52],[.5,.52]]],F:[.58,[[.58,1],[0,1],[0,0]],[[0,.5],[.48,.5]]],G:[.74,[[.72,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.74,.2],[.74,.46],[.42,.46]]],H:[.7,[[0,0],[0,1]],[[.7,0],[.7,1]],[[0,.5],[.7,.5]]],I:[0,[[0,0],[0,1]]],J:[.5,[[.5,1],[.5,.2],[.34,0],[.14,0],[0,.18]]],
 L:[.56,[[0,1],[0,0],[.56,0]]],M:[.92,[[0,0],[0,1],[.46,.3],[.92,1],[.92,0]]],N:[.72,[[0,0],[0,1],[.72,0],[.72,1]]],O:[.72,O],P:[.64,[[0,0],[0,1],[.44,1],[.64,.84],[.64,.6],[.44,.44],[0,.44]]],Q:[.72,O,[[.44,.26],[.76,-.06]]],R:[.68,[[0,0],[0,1],[.44,1],[.64,.84],[.64,.6],[.44,.46],[0,.46]],[[.36,.46],[.68,0]]],
 S:[.66,[[.64,.82],[.48,1],[.18,1],[0,.86],[0,.66],[.16,.54],[.5,.46],[.66,.34],[.66,.14],[.48,0],[.16,0],[0,.18]]],T:[.72,[[0,1],[.72,1]],[[.36,1],[.36,0]]],U:[.7,[[0,1],[0,.22],[.18,0],[.52,0],[.7,.22],[.7,1]]],V:[.78,[[0,1],[.39,0],[.78,1]]],X:[.72,[[0,0],[.72,1]],[[0,1],[.72,0]]],Y:[.74,[[0,1],[.37,.46],[.74,1]],[[.37,.46],[.37,0]]],Z:[.68,[[0,1],[.68,1],[0,0],[.68,0]]]}
const hechas=new Map()
const derecho=p=>p.reduce((s,[a,b],i)=>{const [c,d]=p[(i+1)%p.length];return s+a*d-b*c},0)<0?p.slice().reverse():p
// Un trazo recto por tramo, con las puntas un poco pasadas para que cierren las esquinas.
const cinta=(p,g,cerrada)=>(cerrada?[...p,p[0]]:p).slice(1).map((b,i)=>{const a=p[i],l=hypot(b[0]-a[0],b[1]-a[1])||1,u=(b[0]-a[0])/l*g/2,v=(b[1]-a[1])/l*g/2,e=.42;return [[a[0]-u*e-v,a[1]-v*e+u],[a[0]-u*e+v,a[1]-v*e-u],[b[0]+u*e+v,b[1]+v*e-u],[b[0]+u*e-v,b[1]+v*e+u]]})
// Trazos de una palabra centrada en x=0, de alto 1, y su ancho. g: grueso; cae: inclinación.
export function palabra(t,g=.17,cae=0){
 const k=t+g+'/'+cae;if(hechas.has(k))return hechas.get(k)
 const l=[];let u=0
 for(const c of t.normalize('NFD')){
  if(c===' '){u+=.42;continue}
  if(c==='\u0301'){l.push([[u-.46-g,1.16],[u-.3-g,1.16],[u-.14-g,1.38],[u-.34-g,1.38]]);continue}
  if(c==='\u0303'){l.push([[u-.86,1.14],[u-.42,1.2],[u-.42,1.34],[u-.86,1.28]]);continue}
  const [w,...z]=letras[c]??[0];if(!z.length)continue
  for(const p of z)l.push(...cinta(p,g,p===O).map(q=>q.map(([x,y])=>[x+u,y])))
  u+=w+g+.13
 }
 const W=u-.13,o={ancho:W,trazos:l.map(q=>derecho(q.map(([x,y])=>[x-W/2+g/2+(y-.5)*cae,y])))}
 hechas.set(k,o);return o
}
// ---------- Dibujo de cada oficio, en un cuadro de 1 x 1; contorno y color: 1 el de la letra, 0 el del detalle, 2 el del fondo, 3 hueso, 4 carne ----------
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]],bola=(x,y,r,s=r,n=10)=>Array.from({length:n},(_,i)=>[x+cos(i/n*2*PI)*r,y+sin(i/n*2*PI)*s])
export const dibujos={
 cruz:[[rect(.36,.04,.64,.96),0],[rect(.04,.36,.96,.64),0]],
 pan:[[bola(.5,.44,.5,.3),0],...[.26,.48,.7].map(x=>[[[x-.09,.42],[x-.01,.42],[x+.09,.68],[x+.01,.68]],2])],
 poste:[[rect(.34,.1,.66,.9),1],...[.14,.36,.58].map(y=>[[[.34,y],[.66,y+.14],[.66,y+.26],[.34,y+.12]],0]),[rect(.26,.88,.74,1),1],[rect(.26,0,.74,.12),1]],
 llave:[[[[.1,.04],[.22,.0],[.72,.62],[.6,.72]],1],[bola(.76,.8,.24,.22,8),1],[[[.68,.8],[.86,.76],[1,1],[.8,1.02]],2]],
 lapiz:[[[[.08,.08],[.3,.14],[.94,.8],[.8,.94],[.14,.3]],0],[[[.04,.04],[.24,.1],[.1,.24]],1]],
 olla:[[rect(.12,.1,.88,.6),0],[rect(.02,.44,.98,.54),0],[rect(.08,.64,.92,.74),1],[rect(.42,.74,.58,.86),1]],
 globo:[[bola(.34,.62,.28,.34),0],[bola(.7,.7,.24,.3),1],[[[.32,.0],[.36,.0],[.36,.3],[.32,.3]],1],[[[.67,.1],[.71,.1],[.72,.42],[.68,.42]],1]],
 res:[[[[.06,.42],[.2,.12],[.6,.06],[.94,.3],[.96,.66],[.66,.94],[.26,.9],[.08,.7]],3],[[[.14,.44],[.25,.2],[.58,.15],[.86,.34],[.88,.62],[.63,.85],[.3,.81],[.16,.66]],4],[rect(.42,.3,.5,.8),3],[rect(.24,.64,.7,.72),3]],
 fruta:[[bola(.5,.42,.42,.4),0],[[[.46,.78],[.54,.78],[.58,1],[.5,1]],1],[[[.56,.86],[.76,.84],[.94,.98],[.7,1.02]],1]],
 gancho:[[[[.0,.3],[.5,.62],[1,.3],[1,.2],[.0,.2]],1],[[[.14,.27],[.5,.5],[.86,.27]],2],[rect(.46,.58,.54,.92),1]],
 celular:[[rect(.24,.0,.76,1),1],[rect(.3,.14,.7,.88),0]],
 rueda:[[bola(.5,.5,.48,.48,12),1],[bola(.5,.5,.32,.32,12),2],[bola(.5,.5,.1,.1,6),1],[rect(.47,.16,.53,.84),1],[rect(.16,.47,.84,.53),1]],
 bolsa:[[[[.12,.0],[.88,.0],[.8,.66],[.2,.66]],0],[[[.3,.62],[.38,.62],[.42,.9],[.34,.9]],1],[[[.62,.62],[.7,.62],[.66,.9],[.58,.9]],1],[rect(.34,.84,.66,.92),1]]
}
// Las caras son de tres o cuatro puntas: los redondos se parten en abanico.
for(const k in dibujos)dibujos[k]=dibujos[k].flatMap(([q,t],i)=>{const p=derecho(q),r=[];for(let j=1;j<p.length-1;j+=2)r.push([[p[0],p[j],p[j+1],...p[j+2]?[p[j+2]]:[]],t,i]);return r})
// ---------- Ganchos de la receta ----------
const azar=(a,k)=>{const h=Math.imul(a^k*7919,0x9e3779b1)>>>0;return ((Math.imul(h^h>>>15,0x85ebca6b)^h>>>13)>>>0)/4294967296}
const conPiel=['tolete','tableta','laja','quemado','juntaBlanca']
// El oficio rota con los metros de calle, con otro paso en cada acera: dos vecinos no venden lo mismo ni repiten tablero.
const oficioDe=(l,turno,lado,i=0)=>l[((turno+i)*3+lado*2+floor(turno/l.length))%l.length]
export function vestirComercio(q,{r,predio}){
 const ring=predio[3];let sitio=null
 for(let i=0;i<ring.length;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],L=hypot(X-x,Z-z);if(L>2)sitio=sitioEn((x+X)/2,(z+Z)/2,sitio?.[3],(Z-z)/L,(x-X)/L)??sitio}
 // Los bloques de conjunto conservan su portería y su reja: el comercio va en las casas de la cuadra.
 if(!sitio||q.co||q.calle_engativa)return
 const [calle,metros,lado]=sitio,C=calles[calle],id=predio[0],l=C.rubros.split(' ')
 // Lo que Catastro da como local lo es; de lo demás, la mitad tiene negocio en el primer piso.
 if(!q.comercio&&azar(id,5)<.45)return
 // La receta de obrero dibuja el frente entero: aquí se le quita para que el primer piso sea el de la calle.
 q.diseno=null;q.comercio=1;const turno=floor(metros/PASO)+lado*3;q.engativa={calle,lado,turno,oficio:oficioDe(l,turno,lado),toldo:C.toldos[floor(azar(id,7)*C.toldos.length)]}
 if(q.tipo==='bodega'||q.tipo==='bloque')return
 if(r()<.76){
  const [m,c]=C.alto[floor(r()*C.alto.length)];q.alto=[m,c];if(q.tipo==='obra')q.tipo=m
  const b=r()<.6?C.bajo[floor(r()*C.bajo.length)]:null
  if(b)q.bajo=b[0]==='#'?['panete',b]:[b,'#ffffff'];else if(r()<.5)q.bajo=conPiel.includes(m)?['panete',q.abajo]:[m,c]
 }
}
export const andenComercio=(x,z)=>{const c=calleEn(x,z);return c?calles[c].anden:undefined}
const tono=c=>parseInt(c.slice(1),16)
const caja=(c,s0,s1,y0,y1,o0,o1,color)=>{const {b,P}=c;for(const q of [[P(s0,y0,o0),P(s0,y0,o1),P(s1,y0,o1),P(s1,y0,o0)],[P(s0,y1,o1),P(s0,y1,o0),P(s1,y1,o0),P(s1,y1,o1)],[P(s0,y0,o0),P(s0,y1,o0),P(s0,y1,o1),P(s0,y0,o1)],[P(s1,y0,o1),P(s1,y1,o1),P(s1,y1,o0),P(s1,y0,o0)]])b.face('solid',q,color)}
/** Tablero de un local. s0 y s1, sus puntas; y, la base; o, la cara de atrás. Con `pieza`, un aviso pintado de la lámina; si no, la
 *  palabra en trazos, con el dibujo del oficio a un lado, marco, franja o letras sueltas sobre la pared según `j`. */
export function tablero(c,s0,s1,y,h,o,[fondo,letra,detalle],texto,dibujo,j,pieza){
 const {b,n,P,cara,col,poner}=c,suelta=!pieza&&j>.82,D=suelta?.04:.12,L=s1-s0;cara('solid',col(fondo),s0,s1,y,y+h,o+D);if(n<2)return
 const F=tono(fondo),tinta=[tono(detalle),tono(letra),F,0xefe4cf,0xb8433c];caja(c,s0,s1,y,y+h,o,o+D,F)
 if(pieza){const w=min(L-.16,h*3.9);poner(pieza,(s0+s1)/2,y+(h-w*.2)/2,o+D+.012,w,w*.2);return}
 const raya=(a,e,l,t,k)=>cara('solid',col(k),a,e,l,t,o+D+.006)
 if(j<.24){raya(s0+.05,s1-.05,y+.05,y+.09,letra);raya(s0+.05,s1-.05,y+h-.09,y+h-.05,letra)}else if(j<.5)raya(s0,s1,y,y+.12,detalle)
 const con=dibujo&&L>2.3&&!(j>=.24&&j<.34),lado=con?min(h*.68,.62):0,grueso=[.19,.24,.28][floor(j*37)%3],cae=floor(j*53)%3?0:.2
 const {ancho,trazos}=palabra(texto,grueso,cae),util=L-.36-(con?lado+.16:0),H=min(h*(suelta?.6:.5),util/ancho*1.25);if(H<.09)return
 // P crece hacia la izquierda de quien mira el frente: el dibujo va del lado de s1.
 const k=min(H*(.98+.22*(floor(j*71)%2)),util/ancho),total=ancho*k+(con?lado+.16:0),izq=(s0+s1)/2+total/2,m=izq-(con?lado+.16:0)-ancho*k/2,y0=y+h*(j>=.24&&j<.5?.52:.47)-H/2,z=o+D+(suelta?.05:.012)
 for(const q of trazos)b.face('solid',q.map(([a,e])=>P(m-a*k,y0+e*H,z)),tinta[1])
 if(con)for(const [q,t,i] of dibujos[dibujo])b.face('solid',q.map(([a,e])=>P(izq-a*lado,y+(h-lado)/2+e*lado,z+i*.003)),tinta[t])
}
// Lona inclinada con su faldón, por debajo del tablero; en la Carrera 87 va de lado a lado.
function lona(c,s0,s1,y,o,color){
 const {b,P,cara,col,n}=c,f=o+.95,q=[P(s0,y,o),P(s0,y-.34,f),P(s1,y-.34,f),P(s1,y,o)];b.face('solid',[q[1],q[0],q[3],q[2]],col(color));cara('solid',col(color).multiplyScalar(.86),s0,s1,y-.55,y-.34,f)
 if(n===2)b.face('solid',q,col(color).multiplyScalar(.55))
}
// Aviso de lado, perpendicular a la fachada, con sus dos caras.
function bandera({b,P,vuelo,col},pieza,s,y){
 const [a,g,e,k,,,fam='']=piezas[pieza],i=vuelo+.1,f=i+.55;for(const [A,E,d] of [[i,f,-.012],[f,i,.012]])b.face('carpinteria'+fam,[P(s+d,y,A),P(s+d,y+1.7,A),P(s+d,y+1.7,E),P(s+d,y,E)],col('#ffffff'),[e,1-g,e,1-k,a,1-k,a,1-g])
}
const banderas={panaderia:'n0',papeleria:'n1',comida:'n3'}
/** Primer piso de una casa con comercio: una puerta a los pisos de arriba y, bajo cada tablero, la vitrina de lo que ese tablero dice. */
export function frenteComercio(c){
 const {q,n,L,vuelo,principal,pisos,x,z,u,v,id,poner,lejos,andenEn,altura,piso}=c,e=q.engativa
 // Sólo el lado que mira a la calle comercial: los demás frentes siguen con su receta.
 if(!e||L<2.4||!sitioEn(x+u*L/2,z+v*L/2,FRENTE,v,-u))return
 const {turno,lado}=e,C=calles[e.calle],l=C.rubros.split(' '),grande=q.tipo==='bloque'||q.tipo==='bodega',cual=(i,s)=>delMapa(x+u*s+v*2,z+v*s-u*2)??oficioDe(l,turno,lado,i)
 if(!grande)c.bajo=true
 if(!n){if(!grande)poner(oficios[e.oficio][0],L/2,.16+andenEn(L/2),lejos,min(L*.7,4.5),2.1);return}
 const sube=max(0,altura(x,z)-piso,altura(x+u*L,z+v*L)-piso)*.6,m=grande?max(1,round(L/6)):L<8?1:round(L/5.4)
 // La puerta de la escalera va en una punta y no lleva tablero encima si la casa es ancha. En las esquinas los dos lados llevan local:
 // con el primer piso común, el aviso de la otra calle no iba con la vitrina.
 const puerta=!grande&&principal&&L>3.9?1.25:0,alFinal=azar(id,3)<.5,a0=puerta&&!alFinal?puerta:0,w=(L-puerta)/m
 const y=(grande?2.72:vuelo?2.5:2.36)+sube,h=grande?.95:pisos>1?.84:.7,o=vuelo+.05,alto=min(2.3,y-.2-sube)
 const ponga=(k,s,ancho,H=alto)=>poner(k,s,.16+andenEn(s),lejos,ancho,H)
 if(puerta){const s=alFinal?L-.66:.66;ponga(q.puerta??'p1',s,.95,2.15);if(n===2)poner('m0',s+(alFinal?-.72:.72),1.4,lejos,.4,.34)}
 for(let i=0;i<m;i++){
  const b0=a0+i*w;let s0=(m===1&&L<8?0:b0)+.06,s1=(m===1&&L<8?L:b0+w)-.06,k=cual(i,b0+w/2),t=oficios[k],j=azar(id,17+i),par=C.tableros[(turno+i)%C.tableros.length],comunes=porNegocio[t[1]]
  if(grande){if(n===2)poner(j<.14?'c2':t[0],b0+w/2,.16+andenEn(b0+w/2),lejos+.03,min(3.4,w-.5),2.3)} // el bloque trae ventanas abajo: aquí van los locales
  else{
   // Una vitrina de hasta 3,2 m; lo que sobra es media cortina, reja o el garaje de la casa.
   const V=min(3.2,w-.3),sobra=w-.3-V-.2,izq=azar(id,23+i)<.5;let s=b0+.15+V/2
   if(sobra>.9&&izq)s+=sobra+.2
   if(j>.93&&m>1)ponga('c0',s,V);else ponga(t[0],s,V)
   if(sobra>.9){const f=izq?b0+.15+sobra/2:b0+w-.15-sobra/2;if(sobra>2){ponga(azar(id,37+i)<.5?q.garaje??'g0':'c2',f,min(2.8,sobra),2.2);s0=max(s0,s-V/2-.25);s1=min(s1,s+V/2+.25)} // el tablero, sólo sobre su vitrina
    else{poner(q.reja??'v0',f,.94+andenEn(f),lejos,min(1.7,sobra),1.38)}}
  }
  // El aviso común queda detrás del tablero: por él sabe casasCalle.js qué mercancía sale al andén.
  if(n===2&&comunes&&!i)poner(comunes[0],(s0+s1)/2,y+.1,o+.02,1.2,.3)
  tablero(c,s0,s1,y,h,o,par,t[3+(floor((turno+i)/3)+(id&1))%(t.length-3)],t[2],j,comunes&&azar(id,29+i)<.22&&comunes[floor(azar(id,31+i)*comunes.length)])
  if(azar(id,61+i)<C.toldo)lona(c,s0+.05,s1-.05,y-.03,vuelo+.03,e.toldo)
  if(n===2&&!grande&&pisos>1&&banderas[k]&&azar(id,53+i)<.35)bandera(c,banderas[k],alFinal?s0+.3:s1-.3,3.5+sube)
 }
 // Aviso grande sobre el segundo piso, como en las casas que son un solo negocio.
 if(!grande&&pisos>2&&L>4&&azar(id,41)<C.valla){const t=oficios[cual(0,L/2)];tablero(c,.12,L-.12,3.62+sube,1.5,vuelo+.03,C.tableros[floor(azar(id,43)*C.tableros.length)],t[3],t[2],.1+azar(id,47)*.6)}
}
/** La misma receta con sus calles comerciales. */
export const comercial=B=>({...B,familia:[...new Set([B.familia??'','-vitrinas'].flat())],
 vestir(q,c){B.vestir?.call(this,q,c);vestirComercio(q,c)},
 frente(c){const hecho=B.frente?.call(this,c);if(hecho!==true)frenteComercio(c);return hecho},
 andenFijo:(x,z)=>andenComercio(x,z)??B.andenFijo?.(x,z)})
// Calles de Unir, entre Villas de Granada y el humedal: siguen destapadas. Van con la piel de tierra y cemento, no con losas.
const sinPavimento='Calle 73 Calle 73A Calle 73B Calle 73C Calle 74 Calle 74B Calle 76 Calle 76A Calle 76 Bis Carrera 119A Carrera 119B Carrera 119B Bis Carrera 119C Carrera 120 Carrera 120A Carrera 120B Carrera 120C Carrera 120D Carrera 121 Carrera 122 Carrera 122A Carrera 122B Carrera 123A Carrera 123B Carrera 124 Carrera 124A Carrera 125 Carrera 125A Carrera 125B Carrera 126 Carrera 126A'
export const destapadas=B=>({...B,fijas:{...B.fijas,...Object.fromEntries(sinPavimento.split(/ (?=C[ao][lr])/).map(n=>[n,'cemento']))}})
