// Errores que dejaban por fuera a jugadores reales, 27-dic-2026. node source/prueba_erroresJugadores.mjs
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const leer=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8')

// Navegadores viejos: lo que pone compatible.js hace lo mismo que lo del navegador.
{
 const nuevas=['findLast','findLastIndex','toReversed','toSorted','toSpliced']
 const viejo=runInNewContext(`for(const n of ${JSON.stringify(nuevas)})delete Array.prototype[n]
  ;({Array,AbortSignal:class{},AbortController,DOMException,setTimeout})`,{AbortController,DOMException,setTimeout})
 assert(nuevas.every(n=>!viejo.Array.prototype[n]))
 Function('Array','AbortSignal','AbortController','DOMException','setTimeout',leer('compatible.js'))(viejo.Array,viejo.AbortSignal,AbortController,DOMException,setTimeout)
 const casos=[['findLast',v=>v<3],['findLastIndex',v=>v<3],['findLast',v=>v>9],['findLastIndex',v=>v>9],['toReversed'],['toSorted'],['toSorted',(a,b)=>b-a],['toSpliced',1,2,7,8]]
 for(const [n,...a] of casos){
  const l=[3,1,2,5],q=viejo.Array.from(l),r=viejo.Array.prototype[n].call(q,...a)
  assert.equal(JSON.stringify(r),JSON.stringify(l[n](...a)),n)
  assert.equal(JSON.stringify(q),JSON.stringify(l),n+' cambió la lista original')
 }
 assert.deepEqual(Object.keys(viejo.Array.prototype),[],'no salen al recorrer con for…in')
 const s=viejo.AbortSignal.timeout(5);await new Promise(r=>setTimeout(r,30))
 assert(s.aborted&&s.reason.name==='TimeoutError')

 // Tiene que ser lo primero que corre. Los obreros no pasan por index.html: no pueden usar estas funciones.
 for(const p of ['index.html','en.html'])assert.match(leer(p),/<script type="module">\s*import '\.\/compatible\.js[^']*'/,p)
 const usa=/\.(?:findLast|findLastIndex|toReversed|toSorted|toSpliced)\(|AbortSignal\.timeout/
 const vistos=new Set(),obrero=f=>{
  if(vistos.has(f))return;vistos.add(f)
  const t=leer(f);assert(!usa.test(t),f+' corre en un obrero y usa funciones que faltan en navegadores viejos')
  for(const [,m] of t.matchAll(/^import[^'"]*['"]\.\/([\w.]+)/gm))if(!m.startsWith('three'))obrero(m)
 }
 obrero('obrero.js');obrero('coupe.js')
 // Otras aún más nuevas, sin respaldo.
 for(const f of readdirSync(new URL('../dist/',import.meta.url)))if(f.endsWith('.js')&&!f.startsWith('three'))
  assert(!/Object\.groupBy|Map\.groupBy|Array\.fromAsync|Promise\.(?:withResolvers|try)\(|AbortSignal\.any\(|Iterator\.from\(/.test(leer(f)),f+': falta respaldo en compatible.js')
}

// Con el ratón capturado el navegador no deja seguir el dedo: el botón igual responde y se suelta.
{
 const oyentes={},g=globalThis,antes=[g.addEventListener,g.removeEventListener]
 g.addEventListener=(t,f)=>(oyentes[t]??=new Set()).add(f);g.removeEventListener=(t,f)=>oyentes[t]?.delete(f)
 const {seguirDedo}=await import('../dist/dedo.js')
 let suelto=0;const total=()=>Object.values(oyentes).reduce((s,q)=>s+q.size,0)
 seguirDedo({setPointerCapture(){}},1,()=>suelto++);assert.equal(total(),0)
 seguirDedo({setPointerCapture(){throw new DOMException('','InvalidStateError')}},7,()=>suelto++)
 for(const f of [...oyentes.pointerup])f({pointerId:3});assert.equal(suelto,0,'otro dedo no lo suelta')
 for(const f of [...oyentes.pointerup])f({pointerId:7});assert.equal(suelto,1);assert.equal(total(),0)
 ;[g.addEventListener,g.removeEventListener]=antes
 for(const f of ['juego.js','accion.js','mirada.js','mapa.js'])assert(!leer(f).includes('.setPointerCapture('),f)
}

// Con el almacenamiento bloqueado, el juego abre.
{
 const llaves=['localStorage','sessionStorage'],antes=llaves.map(k=>Object.getOwnPropertyDescriptor(globalThis,k))
 for(const k of llaves)Object.defineProperty(globalThis,k,{configurable:true,get(){throw new DOMException('Access is denied','SecurityError')}})
 try{
  const {ritmo}=await import('../dist/nivelGrafico.js'),{otraVez}=await import('../dist/graficos.js')
  assert.equal(ritmo().paso,0);assert.equal(otraVez(),false,'sin dónde anotar no se recarga')
 }finally{llaves.forEach((k,i)=>antes[i]?Object.defineProperty(globalThis,k,antes[i]):delete globalThis[k])}
}

// Tras una caída de los gráficos se esperan los dos minutos que Chrome los niega; después, el aviso de siempre.
{
 const {anotarCaida,pausa}=await import('../dist/graficos.js'),g={};const caja={getItem:k=>g[k]??null,setItem(k,v){g[k]=String(v)}}
 assert.equal(pausa(caja,5e12),0,'sin caída no se espera')
 anotarCaida(caja,1e12);assert.equal(pausa(caja,1e12+1500),129);assert.equal(pausa(caja,1e12+130000),0);assert.equal(pausa(caja,1e12-9),0,'un reloj atrasado no deja esperando')
 assert.equal(pausa(undefined),0)
}

// Un corte corto de la red no tumba la carga de una persona; un 404 no se repite.
{
 const f=globalThis.fetch,espera=globalThis.setTimeout;let veces=0
 const codigo=leer('modelosPersonas.js'),i=codigo.indexOf('async function descargar('),descargar=(await import('../dist/turnos.js').then(({insistir})=>
  Function('insistir',codigo.slice(i,codigo.indexOf('\n}\n',i)+2).replaceAll('import.meta.url','"http://x/"')+';return descargar')(insistir)))
 globalThis.setTimeout=(g,ms,...a)=>espera(g,0,...a)
 try{
  globalThis.fetch=async()=>{if(++veces<3)throw TypeError('Failed to fetch');return new Response(new Uint8Array([4,2]))}
  assert.equal((await descargar('a','auto')).byteLength,2);assert.equal(veces,3)
  veces=0;globalThis.fetch=async()=>{veces++;return new Response('',{status:404})}
  await assert.rejects(descargar('a','auto'),/a 404/);assert.equal(veces,1)
 }finally{globalThis.fetch=f;globalThis.setTimeout=espera}
}

// Llegar por el mapa cancela el encargo.
{
 const j=leer('juego.js'),i=j.indexOf('async function viajar('),v=j.slice(i,j.indexOf('\n}\n',i))
 assert(v.indexOf('mision.fallar(')>v.indexOf('say(tr(nombre))'),'el aviso queda después del nombre del sitio')
}
console.log('Errores de jugadores: navegadores viejos, botones, almacenamiento, red y encargos, bien')
