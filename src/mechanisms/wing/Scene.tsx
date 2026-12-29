import {useFrame} from '@react-three/fiber'
import {useMemo,useRef} from 'react'
import {CatmullRomCurve3, Group, Shape, Vector3} from 'three'
import {Axle,Beam,Box,C,Cylinder,Label,Mat,Part,Pin,Rod} from '../../core/parts'
import {radians} from '../../core/motion'
import type {SceneProps} from '../../core/types'
import {arm,crank,mechanism,pivot,realPose,span} from './model'

const sides=[-1,1]
const mid=(pivot.rear+pivot.aft)/2
function Blade({real}:{real:boolean}){
  const profile=useMemo(()=>{
    const shape=new Shape()
    shape.moveTo(-.84,0)
    shape.bezierCurveTo(-.82,-.24,-.16,-.19,.91,.09)
    shape.lineTo(.91,.14)
    shape.bezierCurveTo(.13,.025,-.82,.23,-.84,0)
    return shape
  },[])
  const setting=useMemo(()=>({depth:5.9,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),[])
  return <Part id="blade">
    {real?<mesh position-z={-2.95} castShadow receiveShadow>
      <extrudeGeometry args={[profile,setting]}/><Mat color="#3d6c9e" metal={.55}/>
    </mesh>:<>
      <Box size={[1.56,.22,5.85]} round={.1} color={C.navy}/>
      <Box at={[.73,.055,0]} size={[.23,.19,5.85]} color={C.blue}/>
      {sides.map(s=><Box key={s} at={[0,.11,s*.34]} size={[1.36,.025,.42]} color="#eaf5ff"/>)}
    </>}
    {sides.map(s=><group key={s} position-z={s*2.95}>
      <Box size={[1.75,.36,.13]} round={.055} color={real?C.black:C.navy}/>
      <Box at={[.46,.18,0]} size={[.72,.06,.134]} color={real?C.orange:C.blue}/>
      {!real&&<Pin at={[-.46,.01,s*.065]} r={.074} length={.04} color={C.black}/>}
    </group>)}
    <Label id="blade" at={[0,.115,-1.12]} text="Arka kanat" dx={-30} dy={-53}/>
  </Part>
}

function Linkage({values:v,motion,explode:e}:SceneProps){
  const input=useRef<Group>(null!), rod=useRef<Group>(null!), wing=useRef<Group>(null!)
  const arms=useRef<Group[]>([])
  useFrame(()=>{
    const m=mechanism(v.position,motion.current.phase)
    input.current.rotation.z=m.lever
    rod.current.position.set(pivot.front+m.pinX,pivot.y+m.pinY+.55*e,.32+e*.72)
    wing.current.position.set(mid+m.dx,pivot.y+m.dy+e*1.1,0)
    arms.current.forEach((g,i)=>{g.rotation.z=i?m.rocker:m.lever})
  },-1)
  return <>
    <Part id="base">
      {sides.map(s=><group key={s}>
        <Beam at={[.025,pivot.y-.38,s*.6]} holes={17} pitch={.45} width={.4} depth={.28} color={C.navy}/>
        {[pivot.front,pivot.rear,pivot.aft].map(x=><group key={x}>
          <Beam at={[x,pivot.y-.19,s*.6]} rot={[0,0,Math.PI/2]} holes={2} pitch={.38} width={.33} depth={.24} color={C.steel}/>
          <Pin at={[x,pivot.y-.38,s*.71]} r={.084} length={.34} color={C.blue}/>
        </group>)}
      </group>)}
      {[pivot.front,pivot.rear,pivot.aft].map(x=><Axle key={x} axis="z" at={[x,pivot.y,0]} r={.096} length={x<0?1.72:2.88} color={C.dark}/>)}
      {[-2.2,.93].map(x=><Beam key={x} holes={4} pitch={.4} at={[x,-1.52,0]} rot={[0,Math.PI/2,0]} width={.29} color={C.black}/>)}
    </Part>
    <Part id="lever">
      <group position={[pivot.front-e*.74,pivot.y,0]} ref={input}>
        <Beam holes={6} pitch={crank/2} width={.32} at={[.85,0,0]} color={C.dark}/>
        <Cylinder axis="x" at={[1.77,0,0]} r={.195} length={.92} color={C.red}/>
        <Cylinder axis="x" at={[1.34,0,0]} r={.216} length={.105} color="#ae1924"/>
        <Pin at={[crank,0,.15]} length={.63} r={.087} color={C.yellow}/>
        <Label at={[2.01,0,0]} text="Kırmızı kol" id="lever" dx={31} dy={-58} color={C.orange}/>
      </group>
    </Part>
    <Part id="rod">
      <group ref={rod}>
        <Beam holes={13} pitch={span/12} width={.31} depth={.23} at={[span/2,0,0]} color={C.gold}/>
        <Label at={[span*.44,0,.12]} text="Bağlantı kolu" id="rod" dx={-29} dy={-74}/>
      </group>
    </Part>
    <Part id="rocker">
      <group ref={g=>{arms.current[0]=g!}} position={[pivot.rear,pivot.y,0]}>
        <Beam holes={3} pitch={crank/2} width={.32} at={[crank/2,0,0]} color={C.blue}/>
        <Pin at={[crank,0,.15]} length={.63} r={.087} color={C.yellow}/>
      </group>
      {[pivot.rear,pivot.aft].map((x,j)=>sides.map((s,k)=>
        <group key={x+':'+s} ref={g=>{arms.current[1+j*2+k]=g!}} position={[x,pivot.y,s*(1.16+e*.49)]}>
          <Beam holes={5} pitch={arm/4} width={.34} at={[arm/2,0,0]} color={j?C.dark:C.blue}/>
          <Pin at={[arm,0,0]} length={.69} r={.088} color={C.blue}/>
          <Pin r={.086} length={.39} color={C.black}/>
          {!!j&&s===1&&<Label at={[arm/2,0,.16]} text="Kaldırma kolu" dx={40} dy={53} id="rocker"/>}
        </group>))}
    </Part>
    <group ref={wing}>
      <Part id="rocker">{sides.map(s=><Box key={s} at={[0,.061,.87*s]} size={[1.38,.39,.25]} color={C.steel}/>)}</Part>
      <group position-y={.34} rotation-z={.053}><Blade real={false}/></group>
    </group>
  </>
}

function Force({color,text,down=false}:{color:string;text:string;down?:boolean}){
  return <group rotation-z={down?Math.PI:-Math.PI/2}>
    <Cylinder at={[0,.51,0]} r={.048} length={1.02} color={color}/>
    <mesh position-y={1.07}><coneGeometry args={[.136,.34,18]}/><Mat color={color}/></mesh>
    <Label at={[0,1.23,0]} text={text} dx={down?32:17} dy={down?33:-37} color={color} id="forces"/>
  </group>
}

function Flow({motion,values:v}:SceneProps){
  const streams=useMemo(()=>[-2.1,-1,0,1.1,2.1].map(z=>new CatmullRomCurve3([
     new Vector3(-5.2,.12,z), new Vector3(-2.5,.22,z),
     new Vector3(.76,.49,z), new Vector3(2.66,1.12,z), new Vector3(4.65,1.46,z)
  ])),[])
  const balls=useRef<Group[]>([])
  const layer=useRef<Group>(null!)
  useFrame(()=>{
    const {height,angle}=realPose(v,motion.current.phase)
    layer.current.position.y=height
    layer.current.scale.y=.6+angle*.019
    balls.current.forEach((b,i)=>{
      const path=streams[Math.floor(i/4)]
      const t=(motion.current.time*v.speed/800+i*.25+Math.floor(i/4)*.13)%1
      path.getPoint(t,b.position)
    })
  },-1)
  return <group ref={layer}>
    <Part id="flow">{streams.map((path,i)=><group key={i}>
      <mesh><tubeGeometry args={[path,40,.013,6,false]}/><Mat color={C.cyan} opacity={.48}/></mesh>
      {[0,1,2,3].map(j=><group key={j} ref={g=>{balls.current[4*i+j]=g!}}>
        <mesh><sphereGeometry args={[.051,10,8]}/><Mat color="#9fecff"/></mesh>
      </group>)}
    </group>)}</Part>
  </group>
}
function Actuators(props:SceneProps){
  const {values:v,explode:e,motion}=props
  const shafts=useRef<Group>(null!),wing=useRef<Group>(null!)
  const drag=useRef<Group>(null!),down=useRef<Group>(null!)
  useFrame(()=>{
    const p=realPose(v,motion.current.phase)
    shafts.current.position.y=p.height
    wing.current.rotation.z=p.angle*radians
    drag.current.scale.x=p.dragIndex*.49
    down.current.scale.y=-p.downY*1.36
    drag.current.visible=down.current.visible=v.speed>0
  },-1)
  return <>
    <Part id="base">
      <Box at={[-.45,-1.15,0]} size={[5.2,.34,3.9]} round={.16} color={C.dark}/>
      {sides.map(s=><group key={s}>
        <Box at={[-.21,-.88,1.84*s]} size={[5.17,.24,.21]} color={C.navy}/>
        <Rod a={[-2,-.96,1.32*s]} b={[.85,-.3,1.32*s]} color={C.steel} r={.12}/>
        <Box at={[.84,-.84,1.32*s]} size={[.62,.33,.64]} color={C.black}/>
      </group>)}
    </Part>
    <Part id="actuator">{sides.map(s=><group key={s} position={[.84,-.57,1.32*s]}>
      <Cylinder length={1.29} r={.26} color={C.steel}/>
      <Cylinder length={.15} r={.31} at={[0,.42,0]} color={C.dark}/>
    </group>)}</Part>
    <group ref={shafts}>
      <Part id="actuator">
        {sides.map(s=><group key={s} position={[.84,0,1.32*s]}>
          <Cylinder length={1.32} r={.144} at={[0,-.66,0]} color={C.silver}/>
          <Cylinder axis="z" r={.17} length={.55} color={C.dark}/>
          <Cylinder axis="z" r={.093} length={.61} color={C.orange}/>
        </group>)}
        <Label at={[.84,-.47,1.32]} text="Aktüatör" dx={-35} dy={60} id="actuator"/>
      </Part>
      <group position={[.84,e*.9,0]} ref={wing}>
        <group position={[.5,.19,0]}><Blade real/></group>
      </group>
      <Part id="forces">
        <group ref={drag} position={[1.46,.22,2.32]}><Force color={C.orange} text="Direnç"/></group>
        <group ref={down} position={[1.46,.22,2.32]}><Force color={C.cyan} text="Basma" down/></group>
      </Part>
    </group>
    {Boolean(v.flow)&&v.speed>0&&<Flow {...props}/>}
  </>
}

export function Scene(props:SceneProps){
  return <group scale={1/(1+.21*props.explode)}>
    {props.mode==='technic'?<Linkage {...props}/>:<Actuators {...props}/>}
  </group>
}
