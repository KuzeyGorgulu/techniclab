import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Shape } from 'three'
import type { SceneProps } from '../../core/types'
import { Axle,Ball,Beam,Box,C,Cylinder,Gear,Label,Mat,Part,Pin,Ring,Rod,Wheel } from '../../core/parts'
import { atPhase,idealAngle,king,pinRadius,rackHalf,rackZ,tieLength,toe } from './model'

const sides=[-1,1]
const half=Math.PI/2
function Rack({real}:{real:boolean}){
  // Rack recesses at integer pitches match the 12 teeth of the pinion.
  const shape=useMemo(()=>{
    const pitch=2*Math.PI*pinRadius/12
    const s=new Shape()
    s.moveTo(-rackHalf,-.065)
    for(let i=-6;i<6;i++){
      for(const [fraction,h] of [[.27,.065],[.36,-.018],[.64,-.018],[.73,.065]])
        s.lineTo((i+fraction)*pitch,-h)
    }
    s.lineTo(rackHalf,-.065)
    s.lineTo(rackHalf,-.27)
    s.lineTo(-rackHalf,-.27)
    s.closePath()
    return s
  },[])
  const settings=useMemo(()=>({depth:.32,bevelEnabled:false}),[])
  return <mesh rotation-x={-half} position-y={-.16} castShadow receiveShadow>
    <extrudeGeometry args={[shape,settings]}/><Mat color={real?C.steel:C.orange}/>
  </mesh>
}

export function Scene({mode,motion,values:v,explode:e}:SceneProps){
  const real=mode==='real', spindle=useRef<Group>(null!), rack=useRef<Group>(null!)
  const hubs=useRef<Group[]>([]), rods=useRef<Group[]>([]), ideals=useRef<Group[]>([])
  const shaftZ=rackZ-pinRadius, guides=!!v.guides, ack=real&&!!v.ack
  useFrame(()=>{
    const state=atPhase(v,motion.current.phase)
    spindle.current.rotation.y=state.phi
    rack.current.position.x=state.slide
    ;[state.left,state.right].forEach((link,j)=>{
      hubs.current[j].rotation.y=link.angle
      rods.current[j].rotation.y=link.rodYaw
      rods.current[j].position.x=link.rack+sides[j]*e*.5
      if(ack)ideals.current[j].rotation.y=idealAngle(sides[j],state.radius,Math.sign(state.phi))
    })
  })
  return <group position-y={-.22} scale={1/(1+.27*e)}>
    <Part id="base">
      <group position-y={-.45-.48*e}>
        {real?<Box size={[king*2,.29,.42]} color={C.dark}/>:<Beam holes={17} pitch={king/8} depth={.42} width={.38} color={C.navy}/>}
        <Box size={[1.18,.23,1.64]} at={[0,0,.81]} color={real?C.dark:C.blue}/>
        <Ring axis="y" at={[0,.151,shaftZ]} r={.25} inner={.123} length={.17} color={C.silver}/>
        <Box size={[2.18,.12,.39]} at={[0,.217,rackZ+.125]} color={C.dark}/>
        <Box size={[2.18,.235,.12]} at={[0,.365,rackZ+.345]} color={real?C.dark:C.blue}/>
        {sides.map(s=><Pin key={s} axis="y" at={[s*king,.27,0]} length={1.04} r={.118} color={C.steel}/>)}
      </group>
    </Part>
    <group ref={spindle} position-z={shaftZ}>
      <Part id="input">
        <Axle axis="y" at={[0,.85+e*.48,0]} r={.105} length={2.5} color={real?C.silver:C.red}/>
        {[.29,1.78].map(y=><Cylinder key={y} at={[0,y+e*.48,0]} r={.174} length={.2} color={C.dark}/>)}
        <group position-y={2.04+e}>
          {real?<><Ring axis="y" r={.824} inner={.69} length={.135} color={C.black}/>
            {[0,Math.PI,half].map(a=><group key={a} rotation-y={a}>
              <Box at={[.41,0,0]} size={[.66,.096,.118]} color={C.steel}/>
            </group>)}</>:<Gear axis="y" r={.66} teeth={16} length={.31} color="#566579"/>}
          <Cylinder length={.342} r={.21} color={C.dark}/>
          <Box at={[0,.172,-.424]} size={[.07,.034,.4]} color={C.orange}/>
        </group>
      </Part>
      <Part id="pinion">
        <Gear axis="y" r={pinRadius} length={.31} teeth={12} color={real?C.silver:C.gold}/>
        <Box at={[.25,.16,0]} size={[.204,.02,.04]} color={C.red}/>
      </Part>
    </group>
    <Part id="rack">
      <group ref={rack} position-z={rackZ+.68*e}>
        <Rack real={real}/>
        {sides.map(s=><Pin key={s} axis="y" at={[s*rackHalf,.09,0]} r={.1} length={.48} color={C.dark}/>)}
      </group>
    </Part>
    {sides.map((s,j)=><group key={s}>
      <group ref={g=>{hubs.current[j]=g!}} position={[s*(king+.65*e),0,0]}>
        <Part id="hub">
          <Cylinder r={.238} length={.55} color={C.dark}/>
          <Cylinder r={.186} length={.725} axis="x" at={[s*.42,0,0]} color={C.steel}/>
          <Rod a={[0,0,0]} b={[-s*toe,0,rackZ]} r={.15} color={real?C.dark:C.blue}/>
          <Pin at={[-s*toe,.124,rackZ]} axis="y" r={.1} length={.445} color={C.silver}/>
        </Part>
        <Part id="wheel"><Wheel r={1.29} width={.99} at={[s*(.829+.6*e),0,0]}/></Part>
        {guides&&<Box at={[s*.829,-1.277,0]} size={[.042,.02,5.38]} color={s<0?C.cyan:C.orange}/>}
      </group>
      {ack&&<group ref={g=>{ideals.current[j]=g!}} position={[s*king,-1.261,0]}>
        {Array.from({length:16},(_,k)=><Box key={k} at={[s*.829,0,(k-7.5)*.365]} size={[.042,.021,.18]} color={C.green}/>)}
      </group>}
      <Part id="tie">
        <group ref={g=>{rods.current[j]=g!}} position={[0,.254+.52*e,rackZ]}>
          <Cylinder axis="x" r={.082} length={tieLength} at={[tieLength/2,0,0]} color={real?C.steel:C.yellow}/>
          <Cylinder axis="x" r={.106} length={.565} at={[tieLength/2,0,0]} color={real?C.dark:C.gold}/>
          {[0,tieLength].map(x=><Ball key={x} at={[x,0,0]} r={.16} color={real?C.steel:C.black}/>)}
        </group>
      </Part>
    </group>)}
    <Label at={[0,2.14+e,shaftZ]} text={real?'Direksiyon simidi':'Tavan dişlisi'} dx={56} dy={-52} id="input"/>
    <Label at={[-.26,.12,shaftZ]} text="Pinyon" dx={-85} dy={-78} id="pinion"/>
    <Label at={[.13,.01,rackZ+.26+.68*e]} text="Kremayer" dx={25} dy={83} color={C.orange} id="rack"/>
    <Label at={[-2.24,.25+.52*e,rackZ]} text="Rot kolu" dx={-35} dy={74} id="tie"/>
    <Label at={[king+e*.65,.22,.07]} text="Porya" dx={-45} dy={-101} id="hub"/>
  </group>
}
