// node source/prueba_avisosEntrada.mjs
// Mientras carga, los avisos de una cuadra lejana no se piden y los de una cercana llegan en la lámina pequeña. Al entrar llegan las completas.
// En computador, lo que falle se vuelve a pedir, la pequeña y la completa, cada vez con más espera y más plazo.
import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
const {cargar,construirSector,mats,limpiar}=await preparar(false)
try{
 const ventana=new EventTarget(),laminas=[]
 for(const k of ['addEventListener','dispatchEvent'])globalThis[k]=ventana[k].bind(ventana)
 globalThis.document.querySelector=q=>q==='#loading'?{}:null
 const fotos=await cargar('edificiosFoto'),{addMat}=await cargar('render'),leer=globalThis.fetch
 addMat('concretoFoto','concrete_wall_004');addMat('ladrilloFoto','red_bricks_04')
 globalThis.fetch=url=>{url=url.split('?')[0];if(url.endsWith('.webp')){laminas.push(url);if(fallan-->0)return Promise.resolve(new Response('',{status:503}));return Promise.resolve(new Response(new Uint8Array(40)))}return leer(url)}
 globalThis.Image=class{}
 globalThis.createImageBitmap=async()=>({width:8,height:8,close(){}})
 const esperar=globalThis.setTimeout,vencer=AbortSignal.timeout,{warn}=console,un=ms=>new Promise(r=>esperar(r,ms)),id='-5_-5',plazos=[],citas=[];let fallan=0
 // Las esperas largas se anotan y se cumplen de una vez.
 globalThis.setTimeout=(f,ms,...a)=>{if(ms<1000)return esperar(f,ms,...a);citas.push(ms);return esperar(f,1)}
 AbortSignal.timeout=ms=>{plazos.push(ms);return vencer.call(AbortSignal,60000)};console.warn=()=>{}
 for(const [metros,antes] of [[300,[]],[40,Array(3).fill('edificios/telefono/'+id+'.webp')]]){
  laminas.length=plazos.length=citas.length=0;fallan=antes.length-1
  assert.ok(await fotos.prepararFotos(id,()=>metros))
  const g=await construirSector(id,2,null,null,null,fotos);await un(20)
  assert.deepEqual(laminas,antes,'a '+metros+' m, cargando')
  if(!antes.length){g.userData.liberarLetrerosFoto();continue}
  const pequena=mats['letreros_'+id].map.image;assert.ok(pequena,'la pequeña llega aunque haya fallado')
  assert.deepEqual([citas,plazos.slice(-3)],[[5000,15000],[20000,40000,60000]])
  fallan=2;dispatchEvent(new Event('juego-listo'));await un(60)
  assert.deepEqual(laminas,[...antes,...Array(3).fill('edificios/'+id+'.webp')],'al entrar')
  assert.notEqual(mats['letreros_'+id].map.image,pequena,'la completa releva a la pequeña')
  assert.ok(mats['letreros_'+id].map.image)
 }
 globalThis.setTimeout=esperar;AbortSignal.timeout=vencer;console.warn=warn
 console.log('Avisos: los lejanos esperan a entrar y los cercanos entran con la lámina pequeña')
}finally{await limpiar()}
