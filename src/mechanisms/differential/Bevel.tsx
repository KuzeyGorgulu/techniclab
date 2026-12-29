import { useMemo, useLayoutEffect } from 'react'
import { BufferGeometry, Float32BufferAttribute } from 'three'
import { Mat } from '../../core/parts'

// Both mating pitch cones have their apex at the origin. Profile travels along the cone normal.
function buildBevel(n:number,r:number,z:number,inside:number){
  const positions:number[]=[]
  const hyp=Math.hypot(r,z)
  const module=r/n
  const profile = [[-.5,-1.18],[-.32,-1.18],[-.26,-.55],[-.175,.66],[-.135,.91],[.135,.91],[.175,.66],[.26,-.55],[.32,-1.18]]
  const slice = (i:number)=>{
    const [offset,h]=profile[i%profile.length]
    const a=2*Math.PI*(Math.floor(i/profile.length)+offset)/n
    const rad=r+h*module*z/hyp, distance=z-h*module*r/hyp
    return [[rad*inside,distance*inside],[rad,distance],[r-1.5*module,z+.13],[inside*r-1.36*module,inside*z+.13]]
      .map(([radius,axial])=>[radius*Math.cos(a),radius*Math.sin(a),axial])
  }
  for(let i=0;i<n*profile.length;i++){
    const a=slice(i),b=slice(i+1)
    for(let j=0;j<4;j++){
      const k=(j+1)%4
      positions.push(...a[j],...b[j],...a[k],...a[k],...b[j],...b[k])
    }
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position',new Float32BufferAttribute(positions,3))
  geo.computeVertexNormals()
  return geo
}
export function Bevel({teeth=12,r=.535,z=.535,color,inside=.58}:{teeth?:number;r?:number;z?:number;color:string;inside?:number}){
  const geometry=useMemo(()=>buildBevel(teeth,r,z,inside),[teeth,r,z,inside])
  useLayoutEffect(()=>()=>geometry.dispose(),[geometry])
  return <mesh geometry={geometry} castShadow receiveShadow><Mat color={color}/></mesh>
}
