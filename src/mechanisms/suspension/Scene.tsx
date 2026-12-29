import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'
import { Beam,Box,Ball,Cylinder,Pin,Wheel,Spring,Rod,Label,C,Part } from '../../core/parts'
import type {SceneProps} from '../../core/types'
import { compression,linkage,lower,lever,mount,pivot,pushLength,upright } from './model'

const track=1.3, wheelbase=2.12, sideOffset=.49
function align(ref:Group,x0:number,y0:number,x1:number,y1:number,stretch=true){
  ref.position.set((x0+x1)/2,(y0+y1)/2,sideOffset)
  ref.rotation.z=Math.atan2(x0-x1,y1-y0)
  if(stretch)ref.scale.y=Math.hypot(x0-x1,y0-y1)
}
function Corner({i,mode,values:v,motion,explode:e}:SceneProps & {i:number}){
  const real=mode==='real', front=i<2, side=i%2?1:-1
  const lowerArm=useRef<Group>(null!),upperArm=useRef<Group>(null!),uprightRef=useRef<Group>(null!)
  const rocker=useRef<Group>(null!), push=useRef<Group>(null!), spring=useRef<Group>(null!)
  const road=useRef<Group>(null!)
  const fixedX=front?mount:.36, upper=real?1.5:lower
  useFrame(()=>{
    const a=linkage(compression(v,mode,motion.current.phase,i),real)
    upperArm.current.rotation.z=a.beta
    lowerArm.current.rotation.z=a.alpha
    uprightRef.current.position.set(a.x+e*.26,a.y,0)
    uprightRef.current.rotation.z=a.camber
    // Contact plane follows the tire in a chassis-fixed reference frame.
    road.current.position.set(a.x+.69+e*.8,a.y+.425*Math.cos(a.camber)+.69*Math.sin(a.camber)-1.202,0)
    if(real){
      rocker.current.rotation.z=a.theta
      align(push.current,a.footX,a.footY,a.tipX,a.tipY,false)
      align(spring.current,-1.18,pivot+.5,-.5*Math.sin(a.theta),pivot+.5*Math.cos(a.theta))
    }else align(spring.current,a.footX,a.footY,fixedX,1.035)
  })
  return <group position={[side*(track+e*.74),0,front?wheelbase:-wheelbase]} scale={[side,1,front?1:-1]}>
    <Part id="arms">
      {[false,true].map(top=>{
        const length=top?upper:lower
        return <group key={String(top)} ref={top?upperArm:lowerArm} position={[lower-length,top?.425+e*.35:-.425-e*.26,0]}>
          {real?[-1,1].map(s=><Rod key={s} a={[0,0,s*.32]} b={[length,0,0]} r={.088} color={top?C.steel:C.dark}/>)
            :[-1,1].map(s=><Beam key={s} at={[length*.5,0,s*.205]} holes={6} pitch={length/5} depth={.162} width={.285} color={top?C.blue:C.navy}/>)}
          {[0,length].map(x=><Pin key={x} at={[x,0,0]} axis="z" r={.085} length={.78} color={real?C.dark:C.steel}/>)}
          {!top&&<Pin at={[mount,0,.199]} axis="z" length={.685} r={.083} color={C.steel}/>}
        </group>
      })}
    </Part>
    <group ref={uprightRef}>
      <Part id="hub">
        <Box size={[.245,upright,.225]} at={[0,upright/2,0]} color={real?C.silver:C.dark}/>
        <Cylinder at={[.21,upright/2,0]} axis="x" length={.58} r={.188} color={C.steel}/>
        <Cylinder at={[.25,upright/2,0]} axis="x" length={.13} r={.29} color={C.dark}/>
      </Part>
      <Part id="wheel"><Wheel r={1.13} width={front?.745:.884} at={[.69+e*.55,upright/2,0]}/></Part>
    </group>
    <Part id="mount">
      <group position-x={-.24*e}>
        <Box size={[.2,1.52,.67]} at={[0,.175,0]} color={real?C.dark:'#4a586b'}/>
        {real?<><Box at={[.15,.425,0]} size={[.39,.17,.59]} color={C.dark}/>
          <Rod a={[0,.79,.22]} b={[-1.18,1.29,.49]} r={.085} color={C.dark}/></>:
        <>
          <Beam holes={front?5:2} pitch={front?.3:.36} width={.28} depth={.21}
            at={[fixedX/2,1.035,.173]} color={C.navy}/>
          <Pin axis="z" at={[fixedX,1.035,.282]} r={.074} length={.59} color={C.steel}/>
          <Rod a={[0,.465,0]} b={[0,1.035,.17]} color={C.steel} r={.116}/>
        </>}
      </group>
    </Part>
    <Part id="spring">
      <group position-z={e*.7}>
        <group ref={spring}>
          <Cylinder length={.93} r={.064} color={C.silver}/>
          <Cylinder at={[0,.173,0]} length={.44} r={.103} color={real?C.dark:C.black}/>
          <Spring a={[0,-.365,0]} b={[0,.365,0]} turns={7} wire={.03} r={.144} color={real?C.orange:front?C.silver:C.yellow}/>
          {[-1,1].map(s=><group key={s}>
            <Cylinder at={[0,s*.367,0]} r={.177} length={.061} color={real?C.silver:C.dark}/>
            <Ball at={[0,s*.5,0]} r={.086} color={real?C.steel:C.black}/>
          </group>)}
        </group>
      </group>
    </Part>
    {real&&<>
      <Part id="pushrod">
        <group position-z={e*.41}><group ref={push}>
          <Cylinder length={pushLength} r={.063} color={C.orange}/>
          {[-1,1].map(s=><Ball key={s} r={.11} at={[0,s*pushLength/2,0]} color={C.silver}/>)}
        </group></group>
      </Part>
      <group ref={rocker} position={[0,pivot,sideOffset+e*.37]}>
        <Part id="rocker">
          <Rod a={[0,0,0]} b={[0,.5,0]} r={.104} color={C.blue}/>
          <Rod a={[0,0,0]} b={[lever,0,0]} r={.104} color={C.blue}/>
          <Pin axis="z" r={.115} length={.32} color={C.dark}/>
        </Part>
        <Part id="torsion">
          <Cylinder at={[0,0,-1.12]} axis="z" r={.095} length={2.24} color={C.silver}/>
          <Box at={[0,.089,-1.15]} size={[.035,.023,1.9]} color={C.orange}/>
        </Part>
      </group>
      <Part id="mount"><Box size={[.29,.89,.22]} at={[0,.39,-1.75]} color={C.dark}/></Part>
    </>}
    <group ref={road}>
      <Part id="road">
        <Box size={[1.23,.134,1.4]} color="#37475b"/>
        {[-1,1].map(s=><Box key={s} at={[0,0,s*.7]} size={[1.11,.049,.027]} color={v.wheel===i||v.wheel===4&&i<2?C.orange:C.cyan}/>)}
      </Part>
    </group>
    {i===0&&<Label at={real?[-.61,1.285,.49]:[1.2,.67,.49]} id="spring" text={real?'İç yay':'Ön yay'} dx={-33} dy={-88} color={C.orange}/>}
    {i===1&&<Label at={[1.38,.35,0]} id="arms" text="Salıncak" dx={12} dy={-91}/>}
    {i===2&&<Label at={real?[0,.79,.49]:[.5,.96,.49]} id={real?'rocker':'spring'} text={real?'Külbütör':'Arka yay'} dx={-33} dy={-52}/>}
    {i===3&&<Label at={real?[0,.79,-1.21]:[2.49,1.04,0]} id={real?'torsion':'wheel'} text={real?'Burulma çubuğu':'Arka teker'} dx={31} dy={-58}/>}
  </group>
}
export function Scene(props:SceneProps){
  const real=props.mode==='real'
  return <group scale={1/(1+props.explode*.31)}>
    <Part id="mount">
      {[-1,1].map(s=><group key={s}>
        {real?<Box at={[s*track,0,0]} size={[.286,.391,4.62]} color={C.dark}/>:
          <Beam at={[s*track,0,0]} rot={[0,Math.PI/2,0]} holes={13} pitch={wheelbase/6} width={.33} depth={.32} color={C.blue}/>}
        <Box size={[track*2,.28,.31]} at={[0,-.275,s*wheelbase]} color={real?C.steel:C.navy}/>
      </group>)}
    </Part>
    {[0,1,2,3].map(i=><Corner key={i} i={i} {...props}/>)}
  </group>
}
