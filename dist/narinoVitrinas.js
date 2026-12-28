// Vitrinas, tableros, lonas y avisos de lado de las calles comerciales de Antonio Nariño. Los gremios que no traía la lámina común
// (calzado, insumos, cueros, telas, cortinas, botones, bares, muebles, colchones, motos, cascos y gafas), las palabras y los dibujos de
// oficio están en carpinteria-gremios.webp: una cara por vitrina y una por palabra. Los pinta source/narino/gremios/lamina.py.
import {piezas} from './casasPiezas.js'
import {laminaNarino,palabras} from './narinoLamina.js'
Object.assign(piezas,laminaNarino)
const {min,max,floor}=Math,FAM='carpinteria-gremios'
export const azar=(a,k)=>{const h=Math.imul(a^k*7919,0x9e3779b1)>>>0;return ((Math.imul(h^h>>>15,0x85ebca6b)^h>>>13)>>>0)/4294967296}
/** Pieza que se ve por la puerta: la de un gremio tiene dos versiones; las demás son de la lámina común. */
export const vitrinaDe=(pieza,id)=>pieza.startsWith('gr_')?pieza+(azar(id,71)<.5?0:1):pieza
export const hayPalabra=t=>t in palabras
/** Tablero de un local. s0 y s1, sus puntas; y, la base; o, la cara de atrás. Con `pieza`, un aviso pintado de la lámina común; si no, la
 *  palabra teñida del color del tablero, con el dibujo del oficio a un lado, y franja o filete según `j`. */
export function tablero(c,s0,s1,y,h,o,[fondo,letra,detalle],texto,dibujo,j,pieza){
 const {b,n,P,cara,col,poner}=c,D=!pieza&&j>.82?.04:.12,L=s1-s0,F=col(fondo);cara('solid',F,s0,s1,y,y+h,o+D);if(n<2)return
 const canto=(...q)=>b.face('solid',q,F);canto(P(s0,y,o),P(s0,y,o+D),P(s1,y,o+D),P(s1,y,o));canto(P(s0,y,o),P(s0,y+h,o),P(s0,y+h,o+D),P(s0,y,o+D));canto(P(s1,y,o+D),P(s1,y+h,o+D),P(s1,y+h,o),P(s1,y,o))
 if(pieza){const w=min(L-.16,h*3.9);poner(pieza,(s0+s1)/2,y+(h-w*.2)/2,o+D+.012,w,w*.2);return}
 if(j<.24)cara('solid',col(letra),s0+.05,s1-.05,y+.05,y+.09,o+D+.006);else if(j<.5)cara('solid',col(detalle),s0,s1,y,y+.12,o+D+.006)
 const con=dibujo&&L>2.3&&!(j>=.24&&j<.34),lado=con?min(h*.7,.66):0,[u0,v0,u1,v1,ancho]=palabras[texto],util=L-.3-(con?lado+.14:0),H=min(h*.52,util/ancho*1.25);if(H<.09)return
 // P crece hacia la izquierda de quien mira el frente: el dibujo va del lado de s1.
 const w=min(H*1.08*ancho,util),total=w+(con?lado+.14:0),izq=(s0+s1)/2+total/2,d=izq-total,z=o+D+.014,a=y+h*(j>=.24&&j<.5?.54:.48)-H*.62,t=a+H*1.52
 b.face(FAM,[P(d,a,z),P(d,t,z),P(d+w,t,z),P(d+w,a,z)],col(letra),[u1,1-v0,u1,1-v1,u0,1-v1,u0,1-v0])
 if(con)poner('gi_'+dibujo,izq-lado/2,y+(h-lado)/2,z,lado,lado)
}
// Lona inclinada con su faldón, por debajo del tablero.
export function lona(c,s0,s1,y,o,color){
 const {b,P,cara,col,n}=c,f=o+.95,q=[P(s0,y,o),P(s0,y-.34,f),P(s1,y-.34,f),P(s1,y,o)];b.face('solid',[q[1],q[0],q[3],q[2]],col(color));cara('solid',col(color).multiplyScalar(.86),s0,s1,y-.55,y-.34,f)
 if(n===2)b.face('solid',q,col(color).multiplyScalar(.55))
}
// Aviso de lado, perpendicular a la fachada, con sus dos caras.
export function bandera({b,P,vuelo,col},pieza,s,y){
 const [a,g,e,k,,,fam='']=piezas[pieza],i=vuelo+.1,f=i+.55;for(const [A,E,d] of [[i,f,-.012],[f,i,.012]])b.face('carpinteria'+fam,[P(s+d,y,A),P(s+d,y+1.7,A),P(s+d,y+1.7,E),P(s+d,y,E)],col('#ffffff'),[e,1-g,e,1-k,a,1-k,a,1-g])
}
