// Verificar también el formato de las fichas antiguas al ceder entre predios.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
const {cargar,limpiar}=await preparar()
try{
 const {leerCatalogo,leerFlujo,celdasFoto,dibujarFoto}=await cargar('edificiosFoto')
 // Dos predios grandes consecutivos nunca se deben procesar en el mismo turno.
 const grande={caras:Array(60000).fill(0)},pequeno={caras:Array(20000).fill(0)}
 const sector={edificios:{1:pequeno,2:grande,3:pequeno,4:grande},avisos:[],atlas:false}
 let cortes=0
 assert.deepEqual(await leerCatalogo(JSON.stringify(sector),()=>{cortes++}),sector)
 // Compactar un predio grande puede pedir un corte más.
 assert.ok(cortes>=3);const previos=cortes
 const empaquetado=JSON.stringify(sector).replace('"edificios":','"fachadas":')
 assert.ok(!JSON.parse(empaquetado).edificios)
 assert.deepEqual(await leerCatalogo(empaquetado,()=>{cortes++}),sector)
 assert.ok(cortes>=previos+3)
 assert.deepEqual(await leerCatalogo('{"fachadas":{},"avisos":[]}'),{edificios:{},avisos:[]})
 // Leído a medida que llega: el mismo resultado con cualquier corte, también a mitad de una letra o del cierre.
 const enTrozos=(texto,n)=>{const b=new TextEncoder().encode(texto);let i=0;return new ReadableStream({pull(c){if(i>=b.length)return c.close();const k=n();c.enqueue(b.slice(i,i+k));i+=k}})}
 for(const t of [JSON.stringify(sector),empaquetado])for(const k of [997,65536,1e9])assert.deepEqual(await leerFlujo(enTrozos(t,()=>k),()=>{}),sector)
 const chico='{"fachadas":{"7":{"n":"Peñón «á»","caras":[]},"9":{"caras":[]}},"avisos":[[1,"ñ"]],"atlas":true}'
 for(const t of [chico,'{"fachadas":{},"avisos":[]}','{"avisos":[],"edificios":{}}'])for(const k of [1,2,3,7,20])assert.deepEqual(await leerFlujo(enTrozos(t,()=>k)),await leerCatalogo(t))
 await assert.rejects(leerFlujo(enTrozos(chico.slice(0,60),()=>9)),'un archivo cortado no puede pasar por bueno')
 let semilla=5;const azar=()=>1+(semilla=Math.imul(semilla,48271)>>>1)%90000
 let pausas=0,compactos=0,sueltos=0,dibujados=0
 // Una muestra repartida por toda la lista; `probar.mjs --todo` los lee todos.
 const ids=[...celdasFoto].filter((_,i)=>process.env.PROBAR_A_FONDO||i%8===0)
 for(const id of ids){
  const texto=gunzipSync(await readFile(new URL('../dist/edificios/'+id+'.bin',import.meta.url))).toString()
  const datos=await leerCatalogo(texto,()=>{pausas++})
  const seguido=await leerFlujo(enTrozos(texto,azar),()=>{})
  assert.deepEqual(seguido,datos,id+' leído a medida que llega')
  assert.equal(JSON.stringify([Object.keys(seguido),Object.keys(seguido.edificios)]),JSON.stringify([Object.keys(datos),Object.keys(datos.edificios)]))
  // Las caras quedan en columnas de enteros, las mismas del archivo. El texto dice lo mismo que el
  // recorrido por valores y tarda una fracción; el recorrido sólo hace falta para decir en qué se diferencian.
  const leido=JSON.parse(texto);leido.edificios??=leido.fachadas;delete leido.fachadas
  // Publicado por columnas: por filas pesaba un tercio más en la descarga (source/edificios_foto/compilar.py).
  for(const [codigo,e] of Object.entries(leido.edificios))assert.ok(e.columnas?.length===18&&!e.caras,id+' '+codigo+' por columnas')
  for(const [codigo,e] of Object.entries(datos.edificios)){
   if(!e.columnas.some(ArrayBuffer.isView)){sueltos++;continue}
   assert.ok(e.columnas.every(ArrayBuffer.isView),id+' '+codigo+' en enteros');compactos++
   if(compactos%5===1){
    const original=leido.edificios[codigo],caras=(edificio,n)=>{
     const l=[];for(const _ of dibujarFoto({face:(m,p,c,uv)=>l.push([m,p.map(q=>[...q]),c,uv&&[...uv]])},{datos:{...leido,atlas:false,edificios:{[codigo]:edificio}}},codigo,n)){}
     return JSON.stringify(l)
    }
    for(const n of [0,1,2]){const a=caras({...original},n);assert.ok(a.length>2);assert.ok(a===caras({...e},n),id+' '+codigo+' se dibuja igual, nivel '+n)}
    dibujados++
   }
   e.columnas=e.columnas.map(c=>Array.from(c))
  }
  const ordenar=c=>JSON.stringify(Object.entries(c.edificios).map(([k,{columnas,...resto}])=>[k,columnas,resto]))+JSON.stringify([c.avisos,c.atlas])
  if(ordenar(datos)!==ordenar(leido)){assert.deepEqual(datos,leido,id);assert.fail(id+': mismo contenido en otro orden')}
 }
 assert.ok(pausas>0)
 assert.ok(compactos>sueltos*50,'casi todos los predios se compactan: '+compactos+' y '+sueltos+' sueltos')
 assert.ok(dibujados>20)
 console.log(ids.length,'catálogos idénticos,',pausas,'pausas entre grupos de predios;',compactos,'predios compactos,',sueltos,'sueltos,',dibujados,'dibujados igual')
}finally{await limpiar()}
