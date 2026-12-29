import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { Axle, Beam, Box, C, Cylinder, Label, Part, Pin, Ring, Rod } from '../../core/parts'
import type { SceneProps } from '../../core/types'
import { bank, cylinderLayout, cylinderState, pitch, radius, rodLength, throwOffset } from './model'

const signs=[-1,1]
const indices=[0,1,2,3,4,5]
const half=Math.PI/2
function Assembly({index,mode,motion,explode:e,values:v}:SceneProps&{index:number}){
  const piston=useRef<Group>(null!), rod=useRef<Group>(null!)
  const {axis,x}=cylinderLayout(index,mode)
  const real=mode==='real'
  const key='p'+(index+1)
  const casing=real?'#93a7ba':'#dbf6ff'
  const face=real?'#d7e2ea':'#ffbf14'
  useFrame(()=>{
    const pose=cylinderState(motion.current.phase,index,mode)
    piston.current.position.y=pose.position+e*.81
    rod.current.position.set(0,pose.along+e*.32,pose.transverse)
    rod.current.rotation.x=pose.tilt
  })
  return <group position-x={x} rotation-x={axis}>
    {!v.hide&&<group position-y={e*1.77}>
      <Part id="block">
        <Ring axis="y" r={.774} inner={.702} length={2.22} at={[0,2.35,0]} color={casing} opacity={v.opacity/100}/>
        {[1.26,3.46].map(y=><Ring key={y} axis="y" r={.795} inner={.704} length={.096} at={[0,y,0]} color={casing} opacity={.18+v.opacity/140}/>)}
        {!real&&signs.map(s=><Box key={s} at={[s*.759,2.35,0]} size={[.11,2.1,.18]} color={casing} opacity={v.opacity/100}/>)}
      </Part>
      {(index===0||v.isolate===index+1)&&<Label at={[0,3.45,0]} id="block" text={real?'Silindir kesiti':'Şeffaf silindir'} dx={-46} dy={-66}/>}
    </group>}
    <group ref={piston}>
      <Part id={key} active={!!v.pistons}>
        <Cylinder r={.659} length={.617} at={[0,.078,0]} color={face}/>
        {[-.06,.194,.303].map(y=><Ring key={y} axis="y" length={.049} at={[0,y,0]} r={.672} inner={.626} color={real?C.dark:'#956117'}/>)}
        <Cylinder r={.669} length={.07} at={[0,.406,0]} color={face}/>
        {real&&<Cylinder r={.47} length={.01} at={[0,.442,0]} color="#8e9aa7"/>}
        <Pin axis="x" r={.112} length={1.29} color={C.dark}/>
      </Part>
      {(v.isolate===index+1||(!v.isolate&&index===5))&&<Label id={key} at={[0,.45,0]} text={'Piston '+(index+1)} dx={-41} dy={-46} color={C.orange}/>}
    </group>
    <group ref={rod}>
      <Part id="rods">
        <Ring axis="x" r={.286} inner={.153} length={.228} color={C.steel}/>
        <Box size={[.188,rodLength-.27,.265]} at={[0,rodLength/2+.055,0]} color={real?C.silver:C.steel}/>
        <Box size={[.205,rodLength-.82,.103]} at={[0,rodLength/2,0]} color={C.dark}/>
        <Ring axis="x" r={.17} inner={.1} length={.216} at={[0,rodLength,0]} color={C.steel}/>
      </Part>
      {(v.isolate===index+1||(!v.isolate&&index===2))&&<Label id="rods" at={[0,.9,0]} text="Biyel" dx={-67} dy={54}/>}
    </group>
  </group>
}

export function Scene(props:SceneProps){
  const {mode,motion,values:v,explode:e}=props
  const real=mode==='real', rotating=useRef<Group>(null!)
  const web=real?'#8398ad':'#e5b776'
  useFrame(()=>{rotating.current.rotation.x=motion.current.phase})
  return <group scale={1/(1+e*.39)} position-y={-.63-e*.32}>
    <group ref={rotating}>
      <Part id="crank" active={!!v.crank}>
        {[0,1,2].map(j=><group key={j} position-x={pitch*(1-j)} rotation-x={throwOffset(j,mode)}>
          <Cylinder axis="x" r={.142} length={.852} at={[0,radius,0]} color={real?C.silver:C.red}/>
          {signs.map(s=><group key={s} position-x={s*.45}>
            <Box at={[0,radius*.45,0]} size={[.22,radius+.38,.4]} color={web} round={.085}/>
            <Cylinder axis="x" r={.202} length={.237} at={[0,radius,0]} color={web}/>
            {real&&<Box size={[.238,.456,.62]} at={[0,-.293,0]} round={.125} color={web}/>}
            <Cylinder axis="x" r={.208} length={.47} at={[s*.19,0,0]} color={real?C.steel:C.gold}/>
          </group>)}
        </group>)}
      </Part>
      <Part id="shaft">
        <Axle length={1.275} r={.168} at={[3+e*.47,0,0]} color={real?C.silver:C.yellow}/>
        <Cylinder axis="x" r={.41} length={.24} at={[2.91+e*.47,0,0]} color={C.dark}/>
        <Box size={[.177,.058,.11]} at={[2.91+e*.47,.412,0]} color={C.orange}/>
        <Axle length={.67} r={.17} at={[-2.66-e*.47,0,0]} color={C.steel}/>
      </Part>
    </group>
    {!v.isolate&&<Part id="frame">
      {signs.map(s=><group key={s} position-x={s*(2.738+e*.99)}>
        <Ring axis="x" r={.446} inner={.209} length={.22} color={real?C.steel:C.dark}/>
        {signs.map(k=><group key={k} rotation-x={k*bank}>
          {real?<Box size={[.18,2.47,.36]} at={[0,1.3,0]} color={C.dark}/>:<Beam holes={7} depth={.206} pitch={.39} width={.342} at={[0,1.43,0]} rot={[0,half,half]} color={C.navy}/>}
          <Pin axis="x" at={[0,2.21,0]} r={.09} length={.39} color={real?C.steel:C.blue}/>
        </group>)}
        <Rod a={[0,-.2,0]} b={[0,-.86,0]} r={.135} color={C.dark}/>
      </group>)}
      <Box at={[0,-.958,0]} size={[5.77,.19,.87]} color={real?C.dark:C.navy}/>
      {signs.map(s=><group key={s} rotation-x={s*bank} position-y={e*1.1}>
        {real?<Box at={[0,2.18,-s*.855]} size={[5.45,.238,.158]} color={C.dark}/>:
          <Beam at={[0,2.19,-s*.847]} holes={15} pitch={.391} width={.318} depth={.19} color={C.blue}/>}
      </group>)}
    </Part>}
    {indices.filter(i=>!v.isolate||v.isolate===i+1).map(i=><Assembly key={i} index={i} {...props}/>)}
    <Label id="shaft" text={real?'Çıkış mili':'Giriş mili'} at={[3.58+e*.47,0,0]} dx={49} dy={31}/>
    <Label id="crank" text="Krank mili" at={[.63,0,0]} dx={-38} dy={83}/>
  </group>
}
