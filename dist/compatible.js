// Funciones que usa el juego y no traen los navegadores de hace unos años (Chrome y Edge 92 a 109). Sin ellas la carga se caía en el primer
// módulo que las llamara. index.html importa este archivo antes que los demás; donde ya existen no se toca nada.
const poner=(donde,nombre,value)=>{if(!donde[nombre])Object.defineProperty(donde,nombre,{value,writable:true,configurable:true})}
const lista=Array.prototype
poner(lista,'findLastIndex',function(cumple,con){for(let i=this.length-1;i>=0;i--)if(cumple.call(con,this[i],i,this))return i;return -1})
poner(lista,'findLast',function(cumple,con){return this[this.findLastIndex(cumple,con)]})
poner(lista,'toReversed',function(){return Array.from(this).reverse()})
poner(lista,'toSorted',function(orden){return Array.from(this).sort(orden)})
poner(lista,'toSpliced',function(...cambio){const copia=Array.from(this);copia.splice(...cambio);return copia})
poner(AbortSignal,'timeout',ms=>{const c=new AbortController();setTimeout(()=>c.abort(new DOMException('signal timed out','TimeoutError')),ms);return c.signal})
