// Chispas o cascotes en el punto del choque, con polvo, para que se vea contra
// qué fue. La cámara va detrás: tienen que asomar por encima del capó.
// Una sola nube de puntos para todos los golpes, sin objetos nuevos por cuadro.
import {humoCompartido} from './desgaste.js'
const {sin,cos,min,max,PI}=Math
const total=96,vida=.95,lejos=-1e4
export function crearRestos(T,scene){
 const lugar=new T.BufferAttribute(new Float32Array(total*3).fill(lejos),3).setUsage(T.DynamicDrawUsage)
 const color=new T.BufferAttribute(new Float32Array(total*3),3).setUsage(T.DynamicDrawUsage)
 const vel=new Float32Array(total*3),edad=new Float32Array(total).fill(vida),piso=new Float32Array(total),peso=new Float32Array(total)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',lugar);geo.setAttribute('color',color)
 const nube=new T.Points(geo,new T.PointsMaterial({size:.13,vertexColors:true,transparent:true,opacity:.9,depthWrite:false}))
 nube.name='Restos del choque';nube.frustumCulled=false;nube.visible=false
 scene.add(nube)
 const punto=new T.Vector3()
 let turno=0,polvo,resta=0,serie=0
 return {
  nube,
  // g: {x,z,nx,nz,auto}, con la normal hacia el carro que se maneja.
  soltar(g,y,fuerza){
   const n=min(32,8+Math.round(fuerza*2))
   polvo??=humoCompartido(T,scene)
   for(let k=0,m=min(9,3+Math.round(fuerza*.5));k<m;k++){
    const s=++serie*2.39996
    punto.set(g.x+g.nx*.1-g.nz*.55*sin(s),y+.15+.45*Math.random(),g.z+g.nz*.1+g.nx*.55*sin(s))
    polvo.emitir(nube,punto,g.auto?.3:.12,s)
   }
   resta=2.6
   for(let k=0;k<n;k++){
    const i=turno++%total,abre=(Math.random()-.5)*PI*.9,u=g.nx*cos(abre)-g.nz*sin(abre),w=g.nx*sin(abre)+g.nz*cos(abre)
    const v=(g.auto?1.6:.7)*(.5+Math.random())*(1+fuerza*.09)
    lugar.setXYZ(i,g.x+u*.06,y+(Math.random()-.5)*.35,g.z+w*.06)
    vel[3*i]=u*v;vel[3*i+1]=(g.auto?2.4:2)+2.6*Math.random();vel[3*i+2]=w*v
    edad[i]=Math.random()*.18;piso[i]=y-.5;peso[i]=g.auto?9.8:8
    if(g.auto){const c=Math.random();color.setXYZ(i,1,.62+.3*c,.24+.6*c)}
    else{const c=.42+.2*Math.random();color.setXYZ(i,c,c*.94,c*.84)}
   }
   color.needsUpdate=lugar.needsUpdate=nube.visible=true
  },
  mover(dt,p){
   if(resta>0){resta-=dt;polvo.animar(dt,p)}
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
