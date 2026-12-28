// Chrome anterior a 110 y WebView viejos abren todo lo demás del juego, pero no traen las copias de listas y la carga se
// interrumpía con «toReversed is not a function». Va de primero en index.html, antes de que cargue cualquier otro módulo.
const L=Array.prototype,poner=(nombre,f)=>{if(!L[nombre])Object.defineProperty(L,nombre,{value:f,writable:true,configurable:true})}
poner('toReversed',function(){return Array.from(this).reverse()})
poner('toSorted',function(orden){return Array.from(this).sort(orden)})
