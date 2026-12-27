// Abrir un archivo gzip sin dejar basura. Leerlo con `new Response(flujo)` deja cada pedazo ya copiado esperando al recolector: en la
// Zona T eran más de 60 MiB muertos justo en el pico de la carga. Aquí se devuelve cada pedazo apenas se copia. Va en archivo propio:
// lo piden módulos que pueden llegar tarde a una partida abierta desde antes de publicar.
// El flujo abierto: quien lo lee devuelve cada pedazo. Entra por trozos; entero se abriría de una sola vez en el hilo del juego.
export function desinflar(comprimido,trozo=32768){
 const a=new Uint8Array(comprimido),{readable,writable}=new DecompressionStream('gzip'),entrada=writable.getWriter()
 const mandar=async()=>{for(let i=0;i<a.length;i+=trozo){await entrada.ready;await entrada.write(a.subarray(i,i+trozo))}await entrada.close()}
 // Si el archivo viene dañado, el error le llega a quien lee.
 mandar().catch(()=>{})
 return readable
}
export async function inflar(comprimido){
 // Los últimos cuatro bytes de un gzip son el tamaño del original.
 const total=new DataView(comprimido).getUint32(comprimido.byteLength-4,true),b=new Uint8Array(total),salida=desinflar(comprimido).getReader()
 let j=0
 for(;;){
  const {done,value}=await salida.read()
  if(done)break
  b.set(value,j);j+=value.length
  value.buffer.transfer?.(0)
 }
 if(j!==total)throw Error('Archivo gzip incompleto')
 return b.buffer
}
