// Cabinas del TransMiCable en marcha. Lo monta pisos.js: suma los pisos de las estaciones a pisosCerro.js y mueve las cabinas.
import {Batch,mats,mobile} from './render.js'
import {tr} from './idioma.js'
import {pisosCerro} from './pisosCerro.js'
import {cabinas,capas,viaje,preparar} from './cableBolivar.js'
import {cabina,hoja} from './cableBolivarEstaciones.js'
const {hypot,max,min}=Math
pisosCerro.push(...capas,viaje)
const LINEA=[-4070,-3090,15000,17930],VER=mobile?900:2200,CERCA=mobile?45:90,CUPO=24
export function transmicable(T,scene,altura){
 preparar(altura,tr)
 let lotes=null
 const M=new T.Matrix4()
 function malla(f,n,nombre){
  const g=new T.Group(),b=new Batch(g,false);f(b);b.finish()
  const o=new T.InstancedMesh(g.children[0].geometry,mats.solid,n);o.name='TransMiCable · '+nombre;o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.frustumCulled=false;o.castShadow=nombre!=='lejos'&&!mobile;o.receiveShadow=true;o.count=0;scene.add(o);return o
 }
 const poner=(o,c,x=0)=>{M.set(c.u,0,-c.v,c.x+c.u*x, 0,1,0,c.y, c.v,0,c.u,c.z+c.v*x, 0,0,0,1);o.setMatrixAt(o.count++,M)}
 function actualizar(p){
  const lejos=hypot(max(LINEA[0]-p.x,0,p.x-LINEA[1]),max(LINEA[2]-p.z,0,p.z-LINEA[3]))
  if(lejos>VER){if(lotes)for(const o of lotes)o.visible=false;return}
  lotes??=[malla(b=>cabina(b,1),CUPO,'cerca'),malla(b=>cabina(b,0),cabinas.length,'lejos'),malla(hoja,2*CUPO,'puertas')]
  const [a,b,h]=lotes;for(const o of lotes){o.visible=true;o.count=0}
  for(const c of cabinas){
   const d=hypot(c.x-p.x,c.z-p.z);if(d>VER)continue
   if(d<CERCA&&a.count<CUPO){poner(a,c);for(const s of [-1,1])poner(h,c,s*(.37+.62*min(1,c.puerta)))}else poner(b,c)
  }
  for(const o of lotes)o.instanceMatrix.needsUpdate=true
 }
 return {actualizar}
}
