// node source/prueba_antiguos.mjs
// Un Chrome anterior a 110 no trae toReversed ni toSorted: antiguos.js los pone, y va antes que cualquier otro módulo.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const L=Array.prototype,suyos=[L.toReversed,L.toSorted]
delete L.toReversed;delete L.toSorted
await import('../dist/antiguos.js')
const a=[3,1,2]
assert.deepEqual(a.toReversed(),[2,1,3]);assert.deepEqual(a.toSorted(),[1,2,3]);assert.deepEqual(a.toSorted((x,y)=>y-x),[3,2,1])
assert.deepEqual(a,[3,1,2],'La lista original no cambia')
assert.ok(!Object.keys(L).length,'No aparecen al recorrer una lista con for in')
L.toReversed=suyos[0];L.toSorted=suyos[1]
for(const pagina of ['index','en']){
 const texto=readFileSync(new URL(`../dist/${pagina}.html`,import.meta.url),'utf8')
 assert.match(texto.slice(texto.indexOf('<script type="module">')),/^<script type="module">\s*import '\.\/antiguos\.js'/,pagina+': antiguos.js va de primero')
}
console.log('Navegadores de antes de 2023: listas completas')
