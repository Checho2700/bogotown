// node source/prueba_cableBolivar.mjs
// TransMiCable a pie, con el control y los pisos del juego: se entra desde la calle en cada estación, se sube al andén, se aborda una
// cabina en marcha, se viaja hasta la otra punta sin caerse y se baja caminando a la calle. Y nadie cae al foso ni atraviesa un muro.
import assert from 'node:assert/strict'
import {copyFile,mkdtemp,readFile,readdir,rm,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
const base=process.env.DIST?pathToFileURL(process.env.DIST+'/'):new URL('../dist/',import.meta.url),tmp=await mkdtemp(join(tmpdir(),'cable-')),importar=n=>import(pathToFileURL(join(tmp,n+'.js')))
const {abs,atan2,hypot,max,min}=Math
const render=`import * as T from './three.module.min.js'
export {T}
export const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,-9,9),renderer={shadowMap:{}},mobile=true
export class Batch{constructor(g){this.g=g} face(){} box(){} rod(){} finish(){if(!this.g.children.length)this.g.add(new T.Mesh(new T.BufferGeometry()));return this.g}}
export const mats={follaje:{}},PI=Math.PI,clamp=T.MathUtils.clamp,hour=0,V=(...p)=>new T.Vector3(...p),col=c=>new T.Color(c),tone=(c,v)=>col(c).multiplyScalar(v),rnd=Math.random,rand=(a,b)=>a+(b-a)*rnd(),pick=a=>a[0],addMat=()=>{},semillaArbolado=()=>{}`
try{
 await Promise.all((await readdir(base)).filter(n=>n.endsWith('.js')&&n!=='render.js').map(n=>copyFile(new URL(n,base),join(tmp,n))))
 await Promise.all([writeFile(join(tmp,'package.json'),'{"type":"module"}'),writeFile(join(tmp,'render.js'),render)])
 globalThis.fetch=async p=>new Response(await readFile(new URL(String(p).split('?')[0],base)))
 const [gfx,control,relieve,pasos]=await Promise.all(['render','control','relieve','pisos'].map(importar))
 await relieve.cargarRelieve()
 const p=control.actor,piso=pasos.infraestructura(gfx.T,gfx.scene,p,true),{altura}=relieve,C=await importar('cableBolivar'),D=await importar('cableBolivarEstaciones'),tunal=await importar('tunal')
 const espacio=await importar('espacio'),{descomprimir}=await importar('chico')
 for(const e of C.estaciones){
  for(let a=-150;a<=150;a+=150)for(let b=-150;b<=150;b+=150)await relieve.cargarPagina(e.centro[0]+a,e.centro[1]+b)
  const I=Math.round(e.centro[0]/256),J=Math.round((e.centro[1]+115)/256)
  for(let i=I-1;i<=I+1;i++)for(let j=J-1;j<=J+1;j++){
   const id=i+'_'+j,[vias,predios,zonas,arboles]=await descomprimir(await readFile(new URL('ciudad/urbana/'+id+'.bin',base)))
   for(const q of [...vias.map(v=>v[3]),...predios.map(v=>v[3]),...zonas.map(v=>v[1]),arboles].flat()){q[0]/=10;q[1]/=10}
   const d=[vias,predios.filter(e=>!tunal.sustituye(e[0],id)),zonas,arboles];tunal.arboladoOnce(id,d);espacio.registrar(id,d)
  }
 }
 const cota=()=>altura(p.x,p.z)+piso.offset+(piso.enCerro?0:piso.apoyo()),llegar=(x,z)=>{Object.assign(p,{x,z,a:0,seat:null,v:0});piso.instalar()}
 function paso(x,z,dt){p.a=atan2(x-p.x,p.z-z);return control.step(dt,1,0,false,false,piso)}
 function ir(x,z,que,cerca=.15,tope=60){
  let y=cota();for(let t=0;t<tope;t+=.02){
   const d=hypot(x-p.x,z-p.z);if(d<cerca)return
   const hit=paso(x,z,min(.02,d/2));assert.ok(!hit,`${que}: choca en (${p.x.toFixed(1)}, ${p.z.toFixed(1)}) a ${cota().toFixed(2)}`)
   assert.ok(abs(cota()-y)<.47,`${que}: escalón de ${(cota()-y).toFixed(2)} m en (${p.x.toFixed(1)}, ${p.z.toFixed(1)})`);y=cota()
  }
  assert.fail(`${que}: no llega a (${x.toFixed(1)}, ${z.toFixed(1)}), queda en (${p.x.toFixed(1)}, ${p.z.toFixed(1)})`)
 }
 const en=(e,t,d)=>e.L.xz(e.s(t),d)
 // De la calle al andén del lado m y de vuelta.
 const calle={tunal:[-6,0],juan:[-7,0],manitas:[-5,-8]},g=e=>(C.GRADA(e)[0]+C.GRADA(e)[1])/2
 function entrar(e,m){
  if(e.id==='paraiso'){llegar(-4068.5,17891);ir(-4048,17893,e.id+', escalinata')}else llegar(...en(e,...calle[e.id]))
  ir(...en(e,-1.6,e.puerta),e.id+', plaza');ir(...en(e,1.5,e.puerta),e.id+', puerta');ir(...en(e,3.6,m*(g(e)-1)),e.id+', vestíbulo');ir(...en(e,3.6,m*g(e)),e.id+', pie de la grada')
  ir(...en(e,e.va+e.rampa+.8,m*g(e)),e.id+', grada')
  assert.ok(abs(cota()-e.anden)<.05,`${e.id}: el andén queda a ${cota().toFixed(2)} y no a ${e.anden}`)
 }
 function salir(e,m){
  ir(...en(e,e.va+e.rampa+.9,m*g(e)),e.id+', a la grada',.3);ir(...en(e,3.6,m*g(e)),e.id+', bajando');ir(...en(e,3.6,e.puerta),e.id+', vestíbulo');ir(...en(e,-1.7,e.puerta),e.id+', salida')
  if(e.id==='paraiso'){ir(-4048,17893,'rellano');ir(-4068.5,17891,'escalinata abajo')}else ir(...en(e,...calle[e.id]),e.id+', plaza de salida')
  assert.ok(!piso.enCerro,e.id+': vuelve a pisar la calle')
 }
 const cuadro=dt=>{piso.actualizar(dt);control.step(dt,0,0,false,false,piso)}
 const largos=[]
 function viajar(e,f,m){
  const que=e.id+' a '+f.id
  // Aguarda en la orilla y sube cuando pasa una cabina, como en la vida real.
  ir(...en(e,e.va+e.rampa+5,m*(C.CARRIL+1.7)),que+', orilla')
  let c=null;for(let t=0;t<30&&!c;t+=.04){cuadro(.04);c=C.cabinas.find(c=>c.puerta>.95&&c.e===e.k&&hypot(c.x-p.x,c.z-p.z)<2&&hypot(c.x+c.u*.9-p.x,c.z+c.v*.9-p.z)<1.95)??null}
  assert.ok(c,que+': no pasa ninguna cabina')
  for(let t=0;t<4&&C.aBordo()!==c;t+=.03){piso.actualizar(.03);p.a=atan2(c.x-p.x,p.z-c.z);control.step(.03,1,0,false,false,piso)}
  assert.equal(C.aBordo(),c,que+': no queda a bordo')
  let dura=0,previa=cota(),salto=0;for(;dura<500;dura+=.05){
   cuadro(.05);assert.equal(C.aBordo(),c,`${que}: se cae de la cabina a los ${dura.toFixed(0)} s`);salto=max(salto,abs(cota()-previa));previa=cota()
   assert.ok(cota()-altura(p.x,p.z)>1.6,que+`: la cabina roza el suelo en (${p.x.toFixed(0)}, ${p.z.toFixed(0)}), ${(cota()-altura(p.x,p.z)).toFixed(1)} m`)
   // Empujar contra las paredes en plena marcha.
   if(dura>30&&dura<33)for(let i=0;i<4;i++){p.a=i*1.57+dura;control.step(.05,1,0,false,true,piso)}
   if(c.e===f.k&&c.puerta>.99){const [s]=f.L.sd(p.x,p.z);if(f.t(s)>f.va+f.rampa+3&&f.t(s)<f.fondo-5)break}
  }
  assert.ok(dura<500,que+': no llega');assert.ok(salto<.4,que+': salta '+salto.toFixed(2));assert.match(C.viaje.letrero(p),/TransMiCable/);largos.push(que+' '+dura.toFixed(0)+' s')
  // Bajar caminando hacia afuera mientras la cabina avanza.
  for(let t=0;t<5&&C.aBordo();t+=.03){piso.actualizar(.03);const x=p.x-c.v*2,z=p.z+c.u*2;p.a=atan2(x-p.x,p.z-z);control.step(.03,1,0,false,false,piso)}
  assert.ok(!C.aBordo()&&abs(cota()-f.anden)<.05,que+': no pudo bajarse')
  const lado=Math.sign(f.L.sd(p.x,p.z)[1]);for(let i=0;i<20;i++){const [s]=f.L.sd(p.x,p.z);paso(...f.L.xz(s,lado*(C.CARRIL+2.4)),.03)}
  return lado
 }
 const [T,J,M,F]=C.estaciones
 // Subiendo se va por la derecha; bajando, por la izquierda.
 for(const [a,b,m] of [[T,J,1],[J,M,1],[M,F,1],[F,M,-1],[M,J,-1],[J,T,-1],[T,F,1]]){entrar(a,m);const l=viajar(a,b,m);salir(b,l)}
 // Nadie cae al foso ni atraviesa los muros empujando.
 for(const e of C.estaciones)for(const m of [-1,1]){
  entrar(e,m)
  for(let t=e.va+e.rampa+2;t<e.fondo-2;t+=2.3)for(const d of [0,m*(e.W+4)]){
   const [x,z]=en(e,t,m*(C.CARRIL+2.2));for(let i=0;i<600&&C.aBordo();i++)cuadro(.05)
   Object.assign(p,{x,z});cuadro(.01);if(C.aBordo())continue
   assert.ok(piso.enCerro&&abs(cota()-e.anden)<.05,'Sin piso en el andén de '+e.id)
   for(let i=0;i<45&&!C.aBordo();i++)paso(...en(e,t,d),.03)
   if(!C.aBordo())assert.ok(abs(cota()-e.anden)<.05,`${e.id}: se cae del andén en t=${t.toFixed(1)}`)
   else{// Se subió de paso: se baja por la misma puerta antes de seguir.
    const c=C.aBordo();for(let i=0;i<60&&C.aBordo();i++){piso.actualizar(.03);const x=p.x-c.v*2,z=p.z+c.u*2;p.a=atan2(x-p.x,p.z-z);control.step(.03,1,0,false,false,piso)}
    assert.ok(!C.aBordo(),e.id+': no se pudo bajar en el andén')
   }
  }
 }
 // Quien aparece en cualquier punto de adentro queda sobre un piso o sale a la puerta, y de ahí se puede caminar.
 for(const e of C.estaciones)for(let t=1.2;t<e.fondo-1;t+=3.1)for(let d=-e.W+1;d<e.W-.9;d+=2.3){
  llegar(...en(e,t,d));cuadro(.02);const x=p.x,z=p.z;let lejos=0
  for(let g=0;g<8&&lejos<.6;g++){Object.assign(p,{x,z});piso.instalar();cuadro(.02);const a=p.x,b=p.z;for(let i=0;i<20;i++)paso(a+4*Math.cos(g*.785),b+4*Math.sin(g*.785),.03);lejos=max(lejos,hypot(p.x-a,p.z-b))}
  assert.ok(lejos>=.6,`${e.id}: se queda atrapado en t=${t.toFixed(1)}, d=${d.toFixed(1)}`)
 }
 // Por dentro tampoco se mete uno en el muro del frente.
 for(const e of C.estaciones)for(const m of [-1,1]){const d=e.puerta+m*(e.vano+1.2);if(Math.abs(d)>C.GRADA(e)[0]-.5)continue;entrar(e,m);const a=e.va+e.rampa+.8;ir(...en(e,a,m*g(e)),'grada',.4);ir(...en(e,3.6,m*g(e)),'vuelve',.3);ir(...en(e,3.6,d),'vestíbulo',.3);for(let i=0;i<60;i++)paso(...en(e,-3,d),.03);const t=e.t(e.L.sd(p.x,p.z)[0]);assert.ok(t>.48,`${e.id}: se mete en el muro del frente, t=${t.toFixed(2)}`)}
 // Desde afuera no se atraviesan las paredes.
 for(const e of C.estaciones)for(const [t,d,T,D] of [[e.fondo/2,e.W+3,e.fondo/2,0],[e.fondo/2,-e.W-3,e.fondo/2,0],[e.fondo+7,6,e.fondo/2,6]]){
  llegar(...en(e,t,d));for(let i=0;i<140;i++)paso(...en(e,T,D),.03);const [s,w]=e.L.sd(p.x,p.z);assert.ok(!(e.t(s)>.6&&e.t(s)<e.fondo-.6&&abs(w)<e.W-.6),`${e.id}: se atraviesa el muro desde (${t.toFixed(0)}, ${d})`)
 }
 assert.ok(D.pilonas.length===21&&C.CABINAS>150)
 console.log(`TransMiCable · ${C.CABINAS} cabinas, vuelta de ${(C.VUELTA/60).toFixed(1)} min · ${largos.join(' · ')}`)
}finally{await rm(tmp,{recursive:true,force:true})}
process.exit(0)
