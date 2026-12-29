import {useRef} from 'react'
import {useFrame} from '@react-three/fiber'
import {Group} from 'three'
import type {SceneProps} from '../../core/types'
import {Axle,Ball,Beam,Box,C,Cylinder,Gear,Label,Mat,Part,Pin,Ring,Rod,Spring,Wheel} from '../../core/parts'
import {assembly,axleX,partitions,splice,wheelZ} from './model'

const sides=[-1,1]
const half=Math.PI/2
const rail=1.13
type ModuleProps={real:boolean;active:boolean;e:number;alpha:number}
function Center({real,active,e,alpha}:ModuleProps){
  return <group>
    <Part id="center" active={active}>
      {real?<Box size={[3.7,.19,2.5]} at={[0,-.48,0]} color="#303942"/>:
        [-1.6,-.16,1.56].map(x=><Beam key={x} at={[x,-.49,0]} rot={[0,half,0]} holes={7} pitch={rail/3} width={.27} color={C.dark}/>)}
      {sides.map(s=><group key={s}>
        {real?<Box size={[3.7,.7,.28]} at={[0,-.14,s*rail]} color={C.dark}/>:<>
          <Beam at={[0,-.27,s*rail]} holes={11} pitch={.338} width={.31} color={C.navy}/>
          <Beam at={[0,.085,s*rail]} holes={11} pitch={.338} width={.31} color={C.blue}/>
          {[-1.35,0,1.35].map(x=><group key={x}>
            <Beam holes={2} pitch={.355} at={[x,-.092,s*(rail+.25)]} rot={[0,0,half]} width={.26} depth={.2} color={C.steel}/>
            {[-.27,.085].map(y=><Pin key={y} at={[x,y,(rail+.13)*s]} r={.072} length={.55}/>)}
          </group>)}
        </>}
        {real&&<>
          <Rod a={[-1.63,.18,s*rail]} b={[-.48,1.47,s*.86]} r={.08} color={C.silver}/>
          <Rod a={[-.48,1.47,s*.86]} b={[.69,1.47,s*.86]} r={.08} color={C.silver}/>
          <Rod a={[.69,1.47,s*.86]} b={[1.48,.18,s*rail]} r={.08} color={C.silver}/>
        </>}
      </group>)}
      {real&&[-.48,.69].map(x=><Cylinder key={x} axis="z" length={1.79} r={.08} at={[x,1.47,0]}/>)}
      <Label id="center" at={[0,.06,1.19]} text={real?'Monokok':'Merkez kirişler'} dx={-32} dy={62}/>
    </Part>
    <Part id="seats">
      {sides.map(s=><group key={s} position={[.05,e*.56,.57*s]}>
        <Box at={[0,-.13,0]} size={[1.06,.32,.74]} color={C.dark} round={.12}/>
        <Box at={[.53,.32,0]} size={[.22,1.18,.74]} rot={[0,0,-.22]} color={C.black} round={.095}/>
        <Box at={[.66,.93,0]} size={[.26,.3,.46]} color={C.dark} round={.095}/>
        <Box at={[.38,.39,0]} size={[.085,.84,.47]} rot={[0,0,-.22]} color="#505e72"/>
      </group>)}
      <Ring axis="x" at={[-.96,.56,.57]} length={.087} r={.32} inner={.247} color={C.black}/>
      <Rod a={[-1.53,-.3,.57]} b={[-.96,.56,.57]} color={C.dark}/>
      <Cylinder axis="z" at={[-.96,.56,.57]} length={.53} r={.044} color={C.dark}/>
    </Part>
    {alpha>0&&<Part id="body"><group position-y={e*.96}>
      <Box at={[.12,1.58,0]} size={[1.43,.15,1.96]} color={C.blue} opacity={alpha}/>
      <Box at={[-1.17,.975,0]} size={[1.78,.08,2.07]} rot={[0,0,.72]} color="#addcff" opacity={alpha*.79}/>
      {sides.map(s=><group key={s}>
        <Box at={[0,.03,s*1.46]} size={[3.63,.87,.2]} color={C.navy} opacity={alpha}/>
        <Box at={[.12,1.659,s*.23]} size={[1.41,.028,.24]} color={C.silver} opacity={alpha}/>
        <Box at={[1.29,1.02,s*.94]} size={[1.56,.16,.24]} rot={[0,0,-.83]} color={C.blue} opacity={alpha}/>
      </group>)}
    </group></Part>}
  </group>
}

function Engine({real,lift,e}:{real:boolean;lift:number;e:number}){
  return <group position={[2.45,lift+e*.79,0]}>
    <Part id="engine">
      <Box at={[0,.06,0]} size={[1.24,.47,1.07]} color={C.dark}/>
      {sides.map(s=><group key={s} rotation-x={s*.66}>
        {[-.39,0,.39].map(x=><group key={x} position={[x,0,s*.12]}>
          <Cylinder at={[0,.57,0]} length={.67} r={.194} color={real?C.steel:'#c3e7fa'} opacity={real?1:.34}/>
          {!real&&<Cylinder at={[0,.64,0]} r={.151} length={.31} color={C.yellow}/>}
        </group>)}
        {real?<Box at={[0,.93,s*.12]} size={[1.26,.21,.48]} color={C.navy}/>:
          <Beam at={[0,.92,s*.12]} holes={4} pitch={.32} width={.21} depth={.32} color={C.steel}/>}
      </group>)}
      <Axle at={[0,.03,0]} length={1.48} r={.112} color={C.gold}/>
      <Label at={[0,.83,.42]} text="V6 motor" dx={-14} dy={-66} color={C.orange} id="engine"/>
    </Part>
  </group>
}
function Subframe({side,real,active,e,alpha}:ModuleProps & {side:number}){
  const rear=side>0
  const id=rear?'rear':'front'
  const x=side*axleX
  return <group>
    <Part id={id} active={active}>
      {sides.map(s=><group key={s}>
        {real?<Box at={[3.35*side,-.27,s*rail]} size={[3,.25,.29]} color={C.steel}/>:
          <Beam holes={9} pitch={.338} at={[3.35*side,-.27,s*rail]} width={.31} color={C.navy}/>}
        <Box at={[x,.07,s*rail]} size={[.32,.9,.32]} color={real?C.steel:C.dark}/>
        <Rod a={[x,.41,s*rail]} b={[x-side*.82,-.3,s*rail]} color={C.steel} r={.081}/>
      </group>)}
      {[x+side*.87,x-side*.64].map(q=>real?<Box key={q} at={[q,-.31,0]} size={[.21,.22,2.4]} color={C.steel}/>:
        <Beam key={q} at={[q,-.49,0]} holes={7} pitch={rail/3} width={.29} rot={[0,half,0]} color={C.dark}/>)}
      <Cylinder axis="z" length={2.44} r={.085} at={[x,.46,0]} color={C.steel}/>
      <Label at={[x,.43,-.86]} text={rear?'Arka modül':'Ön modül'} dx={rear?30:-30} dy={-63} id={id}/>
    </Part>
    <Part id="suspension">
      {sides.map(s=><group key={s} position-z={e*s*.39}>
        {[-.22,.24].map(y=><group key={y}>
          {sides.map(a=><Rod key={a} a={[x+.4*a,y,s*rail]} b={[x,y,1.82*s]} r={.075} color={C.steel}/>)}
          <Ball r={.123} at={[x,y,s*1.82]} color={C.dark}/>
        </group>)}
        <Rod a={[x,-.22,1.82*s]} b={[x,.24,1.82*s]} r={.093} color={C.dark}/>
        {real?<><Rod a={[x,-.2,1.76*s]} b={[x,.46,s*rail]} color={C.silver}/>
          <Spring a={[x,.46,s*rail]} b={[x,.46,s*.36]} turns={7} r={.106} wire={.029} color={C.orange}/></>:
          <Spring a={[x,.46,s*rail]} b={[x,-.21,1.72*s]} turns={7} r={.111} wire={.034} color={C.yellow}/>}
      </group>)}
    </Part>
    <Part id={rear?'drive':'steer'}>
      {rear?<><Gear axis="z" r={.4} length={.145} teeth={28} at={[x,0,-.29]} color={C.steel}/>
        <Cylinder axis="z" at={[x,0,0]} r={.29} length={.59} color={C.dark}/>
        <Axle at={[3.37,0,0]} length={.46} r={.1} color={C.gold}/>
        {real&&<Box at={[3.29,.02,0]} size={[.42,.51,.82]} color={C.steel}/>}</>:
        <><Box at={[x+.32,.05,0]} size={[.16,.17,2.2]} color={C.steel}/>
          {sides.map(s=><Rod key={s} a={[x+.32,.05,1.1*s]} b={[x,0,1.79*s]} color={C.gold}/>)}</>}
      <Axle axis="z" at={[x,0,0]} r={.1} length={4.38} color={rear?C.gold:C.dark}/>
    </Part>
    <Part id="wheels">
      {sides.map(s=><Wheel key={s} at={[x,0,s*(wheelZ+e*.95)]} r={1.015} width={rear?.88:.76} rot={[0,half,0]}/>)}
    </Part>
    {alpha>0&&<Part id="body"><group position-y={e*.96}>
      <Box at={[side*3.46,.61,0]} size={[3.15,.23,3.37]} rot={[0,0,-side*.066]} color={C.blue} opacity={alpha}/>
      <Box at={[side*4.99,.1,0]} size={[.32,.78,3.85]} color={C.navy} opacity={alpha}/>
      {sides.map(s=><group key={s}>
        <Box at={[side*3.46,.74,s*.23]} size={[3.13,.028,.24]} rot={[0,0,-side*.066]} color={C.silver} opacity={alpha}/>
        <Box at={[side*5.14,.21,s*1.43]} size={[.095,.14,.66]} color={rear?C.red:C.silver} opacity={alpha}/>
      </group>)}
    </group></Part>}
  </group>
}

function Loads({motion}:SceneProps){
  const pulses=useRef<Group[]>([])
  useFrame(()=>{
    const t=(motion.current.phase/(Math.PI*2))%1
    pulses.current.forEach((g,i)=>{
      const x=i<2?-1:1,z=i%2?-1:1
      const approach=Math.min(1,t*3)
      g.position.set(x*axleX*(1-Math.max(0,(t-1/3)*1.5)),.55,(wheelZ-approach*(wheelZ-rail))*z)
    })
  })
  return <Part id="load">
    {sides.map((s,i)=>sides.map((d,j)=><group key={i+':'+j}>
      <Rod a={[axleX*s,.55,wheelZ*d]} b={[axleX*s,.55,rail*d]} color={C.orange} r={.053}/>
      <Rod a={[axleX*s,.55,rail*d]} b={[0,.55,rail*d]} color={C.orange} r={.053}/>
      <group ref={g=>{pulses.current[i*2+j]=g!}}><Ball r={.126} color="#fff2b5"/></group>
      <mesh position={[1.94*s,.55,d*rail]} rotation-z={s*half}>
        <coneGeometry args={[.14,.32,16]}/><Mat color={C.orange}/>
      </mesh>
    </group>))}
  </Part>
}

export function Scene(props:SceneProps){
  const {mode,values:v,explode:e,motion}=props
  const front=useRef<Group>(null), rear=useRef<Group>(null), pins=useRef<Group>(null)
  const show=partitions(v.zone)
  const module={real:mode==='real',active:!!v.structure,e,alpha:v.opacity/100}
  const scale=(v.zone?1.39:1)/(1+e*.29)
  useFrame(()=>{
    const {gap,pinOut}=assembly(v,motion.current.phase)
    if(front.current)front.current.position.x=-(gap+e*1.23)
    if(rear.current)rear.current.position.x=gap+e*1.23
    if(pins.current)pins.current.position.y=pinOut*.69+e*.96
  },-1)
  return <group scale={scale}>
    <group position-x={v.zone===1?3.3:v.zone===3?-3.3:0}>
      {show.front&&<group ref={front}><Subframe side={-1} {...module}/></group>}
      {show.mid&&<Center {...module}/>}
      {show.rear&&<group ref={rear}>
        <Subframe side={1} {...module}/>
        <Engine real={module.real} lift={assembly(v,0).engineLift} e={e}/>
      </group>}
      {!v.zone&&<group ref={pins}>
        <Part id="pins">{sides.map(s=>sides.map(d=><group key={s+':'+d} position={[s*splice,-.27,d*(rail+.23)]}>
          {module.real?<Box size={[.67,.27,.15]} color={C.steel}/>:<Beam holes={2} pitch={.33} width={.27} depth={.19} color={C.steel}/>}
          {sides.map(h=><Pin key={h} at={[h*.165,0,-d*.12]} length={.56} r={.075} color={module.real?C.dark:C.blue}/>)}
        </group>))}</Part>
      </group>}
      {Boolean(v.loads)&&!v.zone&&<Loads {...props}/>}
    </group>
  </group>
}
