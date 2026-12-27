// Chispas o polvo en el punto del choque, para que se vea contra qué fue.
// Una sola nube de puntos para todos los golpes: sin objetos nuevos por cuadro.
const {sin,cos,min,max,PI}=Math
const total=72,vida=.75,lejos=-1e4
export function crearRestos(T,scene){
 const lugar=new T.BufferAttribute(new Float32Array(total*3).fill(lejos),3).setUsage(T.DynamicDrawUsage)
 const color=new T.BufferAttribute(new Float32Array(total*3),3).setUsage(T.DynamicDrawUsage)
 const vel=new Float32Array(total*3),edad=new Float32Array(total).fill(vida),piso=new Float32Array(total),peso=new Float32Array(total)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',lugar);geo.setAttribute('color',color)
 const nube=new T.Points(geo,new T.PointsMaterial({size:.085,vertexColors:true,transparent:true,opacity:.9,depthWrite:false}))
 nube.name='Restos del choque';nube.frustumCulled=false;nube.visible=false
 scene.add(nube)
 let turno=0
 return {
  nube,
  // g: {x,z,nx,nz,auto}, con la normal hacia el carro que se maneja.
  soltar(g,y,fuerza){
   const n=min(24,6+Math.round(fuerza*1.6))
   for(let k=0;k<n;k++){
    const i=turno++%total,abre=(Math.random()-.5)*PI*.9,u=g.nx*cos(abre)-g.nz*sin(abre),w=g.nx*sin(abre)+g.nz*cos(abre)
    const v=(g.auto?1.6:.7)*(.5+Math.random())*(1+fuerza*.09)
    lugar.setXYZ(i,g.x+u*.06,y+(Math.random()-.5)*.35,g.z+w*.06)
    vel[3*i]=u*v;vel[3*i+1]=(g.auto?1.9:1.1)*Math.random();vel[3*i+2]=w*v
    edad[i]=Math.random()*.18;piso[i]=y-.5;peso[i]=g.auto?9.8:2.2
    if(g.auto){const c=Math.random();color.setXYZ(i,1,.62+.3*c,.24+.6*c)}
    else{const c=.42+.2*Math.random();color.setXYZ(i,c,c*.94,c*.84)}
   }
   color.needsUpdate=lugar.needsUpdate=nube.visible=true
  },
  mover(dt){
   if(!nube.visible)return
   let vivos=0
   for(let i=0;i<total;i++){
    if(edad[i]>=vida)continue
    edad[i]+=dt
    if(edad[i]>=vida){lugar.setY(i,lejos);continue}
    vivos++
    vel[3*i+1]-=peso[i]*dt
    lugar.setXYZ(i,lugar.getX(i)+vel[3*i]*dt,max(piso[i],lugar.getY(i)+vel[3*i+1]*dt),lugar.getZ(i)+vel[3*i+2]*dt)
   }
   lugar.needsUpdate=true;nube.visible=vivos>0
  }
 }
}
