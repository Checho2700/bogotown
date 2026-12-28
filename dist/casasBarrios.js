// Recetas por barrio para casasPopulares.js: qué acabados, colores, techos y pisos se ven en la calle
// real de cada zona. Para sumar un barrio: copiar una receta, ajustar sus pesos mirando la calle y
// anotar sus celdas en source/casas/celdas.json. Cada familia de casas vive en su archivo. Las listas [valor, peso] se sortean con una semilla
// estable por predio o por calle; las pieles salen de casasPieles.js y las piezas de casasPiezas.js.
import {celdasCasas} from './casasIndice.js'
import {popular,porvenir} from './casasBase.js'
import {recetas as plana} from './casasPlana.js'
import {recetas as ladera} from './casasLadera.js'
import {recetas as obrero} from './casasObrero.js'
import {recetas as media} from './casasMedia.js'
import {recetas as antiguas} from './casasAntiguas.js'
import {recetas as conjuntos} from './casasConjuntos.js'
import {recetas as norte} from './casasNorte.js'
import {recetas as occidente} from './bosaOccidenteRecetas.js'
import {vestirComercio,frenteComercio,andenComercio} from './bosaComercio.js'
// En Bosa, las calles comerciales del centro y de Piamonte llevan además lo suyo (bosaComercio.js).
import {comercial as comercialOriente} from './bosaOrienteComercio.js'
import {conComercio} from './tunjuelitoComercio.js'
import {conComercio as occidenteTunjuelito} from './tunjuelitoOccidenteComercio.js'
import {conLadera as laderaTunjuelito} from './tunjuelitoOccidenteLadera.js'
import {conComercio as comercioKennedy} from './kennedyOccidenteComercio.js'
import {comercial} from './norteComercio.js'
import {conComercio as conComercio_portal801} from './portal80Comercio.js'
import {conComercio as conComercio_portal802} from './calle80Comercio.js'
import {conComercio as conComercio_suba1} from './subaCalles.js'
import {conComercio as conComercio_suba2} from './subaOrienteComercio.js'
import {conVivienda} from './subaOrienteVivienda.js'
import {conComercio as conComercio_sancristobal} from './sanCristobalComercio.js'
import {recetas as simonBolivar} from './casasSimonBolivar.js'
import {recetas as santafe,conCalles} from './casasSantafe.js'
import {conCedritos} from './cedritosComercio.js'
import {comercial as comercial_campin} from './campinComercio.js'
import {recetas as colina} from './colinaRecetas.js'
import {recetas as puenteAranda} from './puenteArandaRecetas.js'
import {conBarrio} from './candelariaBarrio.js'
import {vestirCeldas as vestirFontibon} from './fontibonCalles.js'
import {recetaBolivar} from './bolivarComercio.js'
import {conComercio as comercioOriente} from './kennedyOrienteComercio.js'
import {recetaUribe} from './rafaelUribeCasas.js'
import {comercial as martires} from './martiresComercio.js'
import {recetas as narino} from './narinoComercio.js'
import {comercial as deEngativa,destapadas} from './engativaComercio.js'
import {conComercio as comercioUsme} from './usmeSurComercio.js'
export const barrios={bosa:{...popular,vestir:vestirComercio,frente:frenteComercio,andenFijo:andenComercio},porvenir,...plana,...ladera,...obrero,...media,...antiguas,...conjuntos,...norte,...occidente,...simonBolivar,...santafe,
 // Las calles comerciales de Santa Fe y Teusaquillo llevan además lo suyo; en las demás celdas estas recetas no cambian.
 ...Object.fromEntries(['an_centro','an_ingles','an_soledad','an_alto'].map(k=>[k,conCalles(antiguas[k])])),...colina,...puenteAranda,...narino}
// La Estancia, Perdomo, Olarte, Bosa La Estación y Santa Viviana suman sus calles comerciales (bosaOrienteComercio.js).
for(const k of ['bosa','laderaSur','ladera'])barrios[k]=comercialOriente(barrios[k])
// Tunjuelito: las calles comerciales llevan además lo suyo (tunjuelitoComercio.js).
barrios.planaTunjuelito=conComercio(plana.planaTunjuelito)
// Venecia, Isla del Sol, Candelaria La Nueva y Jerusalén: sus calles comerciales (tunjuelitoOccidenteComercio.js). Sólo cambia lo que da a ellas.
for(const k of ['obKennedy','planaTunjuelito','planaCoruna','laderaSur','ladera'])barrios[k]=occidenteTunjuelito(barrios[k])
// Las casas de Sierra Morena, Jerusalén y Potosí (tunjuelitoOccidenteLadera.js). El comercio va por dentro: sus casas no cambian.
for(const k of ['laderaSur','ladera'])barrios[k]=laderaTunjuelito(barrios[k])
// En Patio Bonito, Corabastos y Castilla, las calles comerciales llevan además lo suyo (kennedyOccidenteComercio.js).
for(const k of ['planaPatio','planaMercado','obKennedy'])barrios[k]=comercioKennedy(barrios[k])
// Verbenal, San Antonio, Toberín, Villa del Prado y Servitá suman sus calles comerciales (norteComercio.js).
for(const k of ['conjuntos','conjuntosPopular','laderaNorte'])barrios[k]=comercial(barrios[k])
// Las calles con comercio alrededor del Portal de la 80 llevan además lo suyo (portal80Comercio.js).
barrios.obGranada=conComercio_portal801(barrios.obGranada)
// Calles comerciales de los barrios de la 80: Quirigua, Villas de Granada, Garcés Navas, Santa Helenita y Boyacá Real.
for(const k of ['obAntejardin','obGranada'])barrios[k]=conComercio_portal802(barrios[k])
// Calles comerciales del occidente de Suba (subaCalles.js).
for(const k of ['planaSuba','obAntejardin','conjuntos'])barrios[k]=conComercio_suba1(barrios[k])
// Oriente de Suba: calles comerciales (subaOrienteComercio.js) y casas de conjunto (subaOrienteVivienda.js).
for(const k of ['laderaNorte','conjuntos','conjuntosPopular'])barrios[k]=conComercio_suba2(barrios[k])
for(const k of ['laderaNorte','conjuntos','conjuntosPopular','conjuntosBavaria','mediaAlta'])barrios[k]=conVivienda(barrios[k])
// Las calles comerciales de San Cristóbal llevan además lo suyo (sanCristobalComercio.js). Sólo cambia lo que da a esas calles.
for(const k of ['laderaSur','ladera','obTaller','planaTunjuelito'])barrios[k]=conComercio_sancristobal(barrios[k])
// Cedritos suma sus calles comerciales (cedritosComercio.js); sólo cambia los predios de su lista.
for(const k of ['mediaAlta','conjuntos'])barrios[k]=conCedritos(barrios[k])
// El Siete de Agosto, Galerías y San Luis, con sus calles comerciales.
for(const k of ['talleres','soledad','ingles'])barrios['cm_'+k]=comercial_campin(barrios['an_'+k])
// Centro histórico: las calles de barrio de Las Cruces, Belén, Egipto y Lourdes llevan además lo suyo (candelariaBarrio.js).
for(const k of ['an_cruces','laderaPerseverancia','laderaColor'])barrios[k]=conBarrio(barrios[k])
// Calles comerciales de Fontibón y Modelia (fontibonCalles.js).
vestirFontibon(barrios,celdasCasas)
// recetaBolivar: las calles comerciales de Ciudad Bolívar (bolivarComercio.js).
// Las calles comerciales de Carvajal, La Alquería, Boitá, Villa del Río y la Primera de Mayo (kennedyOrienteComercio.js).
barrios.obKennedy=comercioOriente(barrios.obKennedy)
// Los Mártires, con sus calles comerciales.
for(const [k,b] of [['taller','obTaller'],['industria','norteIndustria'],['soledad','an_soledad']])barrios['mt_'+k]=martires(barrios[b])
// Calles comerciales de Engativá occidental, Unir, Santa Cecilia y Lisboa (engativaComercio.js).
for(const k of ['planaEngativa','planaSuba','obGranada','conjuntosPopular'])barrios[k]=deEngativa(barrios[k])
barrios.conjuntosPopular=destapadas(barrios.conjuntosPopular)
// Santa Librada, Yomasa, El Virrey y Alfonso López: sus calles de comercio (usmeSurComercio.js). Sólo cambia lo que da a ellas.
for(const k of ['ladera','laderaSur','planaLibrada'])barrios[k]=comercioUsme(barrios[k])
export const barrioDe=celda=>recetaUribe(celda,recetaBolivar(celda,barrios[celdasCasas.get(celda)?.[1]]))
const {floor,sin}=Math
export const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
export const azarDeTexto=t=>{let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);h^=h>>>15;h=Math.imul(h,2246822519);return((h^h>>>13)>>>0)/4294967296}
export function sortear(v,l){let s=0;for(const [,p] of l)s+=p;s*=v;for(const [e,p] of l)if((s-=p)<0)return e;return l[0][0]}
const ruido=(a,b)=>{const h=sin(a*12.9898+b*78.233)*43758.5453;return h-floor(h)}
// Piso de la calle: el mismo para toda la calle aunque cruce varias celdas.
export const calzadaDe=(b,nombre,clase)=>clase>1||!b.calzadas?null:b.fijas?.[nombre]??sortear(azarDeTexto('piso '+nombre),b.calzadas[clase?'principal':'local'])
// Cada vecino hizo su pedazo de andén: cambia cada 5 o 6 m.
export function andenDe(b,x,z,u,v){
 const D=b.tramoAnden,t=floor((x*u+z*v)/(D??5.4)),w=floor((x*v-z*u)/(D??7))
 return [b.andenFijo?.(x,z)??sortear(ruido(t+.37,w+.71),b.andenes),.84+.2*ruido(w+3.3,t+.19)]
}
// Franjas de sardinel y de poste: las pinta la cuadra entera, con el mismo juego de colores.
export function franjasEn(x,z){
 const b=barrioDe(celdaDe(x,z));if(!b?.franjas)return null
 const i=floor(x/62),j=floor(z/62)
 return ruido(i+.13,j+.57)<b.franjas.parte?b.franjas.juegos[floor(ruido(j+.91,i+.29)*b.franjas.juegos.length)]:null
}
