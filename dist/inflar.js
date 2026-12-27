// Abrir un archivo gzip sin dejar basura. Leerlo con `new Response(flujo)` deja cada pedazo ya copiado esperando al recolector: en la
// Zona T eran más de 60 MiB muertos justo en el pico de la carga. Aquí se devuelve cada pedazo apenas se copia. Va en archivo propio:
// lo piden módulos que pueden llegar tarde a una partida abierta desde antes de publicar.
const TROZO=32768
export async function inflar(comprimido){
 const a=new Uint8Array(comprimido),n=a.length
 // Los últimos cuatro bytes de un gzip son el tamaño del original.
 const total=(a[n-4]|a[n-3]<<8|a[n-2]<<16|a[n-1]<<24)>>>0
 const {readable,writable}=new DecompressionStream('gzip'),salida=readable.getReader(),entrada=writable.getWriter(),b=new Uint8Array(total)
 // Por trozos: entero se abriría de una sola vez en el hilo del juego.
 const mandar=async()=>{for(let i=0;i<n;i+=TROZO){await entrada.ready;await entrada.write(a.subarray(i,i+TROZO))}await entrada.close()}
 const leer=async()=>{
  let j=0
  for(;;){
   const {done,value}=await salida.read()
   if(done)break
   b.set(value,j);j+=value.length
   value.buffer.transfer?.(0)
  }
  if(j!==total)throw Error('Archivo gzip incompleto')
 }
 const manda=mandar();manda.catch(()=>{})
 await leer();await manda
 return b.buffer
}
