import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'
import type { SceneProps } from '../../core/types'
import { Axle, Ball, Beam, Box, C, Cylinder, Label, Part, Pin, Ring, Wheel } from '../../core/parts'
import { Bevel } from './Bevel'
import { ratio } from './model'
const half=Math.PI/2
export function Scene({mode,motion,values:v,explode:e}:SceneProps){
  const carrier=useRef<Group>(null!), pinion=useRef<Group>(null!), spider=useRef<Group>(null!)
  const wheels=useRef<Group[]>([]), sides=useRef<Group[]>([])
  const real=mode==='real', i=ratio(mode), gold=real?'#e3ae76':'#ffcc79',blue=real?C.dark:C.blue
  const highlight=!!v.highlight
  const radius=1.46, pinRadius=radius/i, offset=pinRadius-radius*20/28
  const pinTeeth=real?12:20
  useFrame(()=>{
    const {phase:c,aux:delta}=motion.current
    carrier.current.rotation.x=c
    pinion.current.rotation.z=c*i+Math.PI/pinTeeth
    spider.current.rotation.y=-delta+Math.PI/12
    for(const [j,s] of [-1,1].entries()){
      wheels.current[j].rotation.x=c+s*delta
      sides.current[j].rotation.x=s*delta
    }
  })
  return <group scale={1/(1+e*.29)}>
    <Part id="frame">
      {[-1,1].map(s=><group key={s} position-x={s*(2.55+e*.8)} position-y={-e*.9}>
        {real?<Box at={[0,-.36,-.06]} size={[1.7,.41,.62]} color="#425368"/>:
        <>
          <Beam holes={6} pitch={.445} depth={.44} width={.43} at={[0,-.33,.1]} color={C.navy}/>
          <Beam holes={6} pitch={.445} depth={.31} width={.43} at={[0,.33,-.42]} color={blue}/>
          {[-1,1].map(k=><group key={k} position-x={k*1.1125}>
            <Beam holes={3} width={.39} pitch={.33} depth={.34} rot={[0,0,half]} at={[0,0,.38]} color={blue}/>
            {[-1,1].map(j=><Pin key={j} at={[0,j*.33,.07]} r={.091} length={1} color={j===1?C.black:C.blue}/>)}
          </group>)}
        </>}
        <Ring at={[.45*s,0,0]} r={.34} inner={.187} length={.36} color={C.dark}/>
      </group>)}
    </Part>
    {[-1,1].map((s,j)=><group key={s} ref={g=>{wheels.current[j]=g!}}>
      <Part id={j?'right':'left'}>
        <Wheel at={[s*(4.45+e*1.44),0,0]} r={1.69} width={1.31}/>
        <Cylinder axis="x" length={.57} at={[s*(3.77+e*1.1),0,0]} r={.41} color={C.dark}/>
        <Cylinder axis="x" length={.24} at={[s*(3.46+e*1.1),0,0]} r={.29} color={C.silver}/>
      </Part>
      <Part id="axle">
        <Axle length={2.98} r={.165} at={[s*(2.04+e*.92),0,0]} color={real?C.silver:'#f2b226'}/>
        <Ring at={[s*(1.49+e*.94),0,0]} length={.24} r={.26} inner={.158} color={C.silver}/>
      </Part>
    </group>)}
    <group ref={carrier}>
      <Part id="carrier">
        {[-1,1].map(s=><group key={s}>
          <Ring at={[s*(.95+.64*e),0,0]} r={.83} inner={.46} length={.21} color={real?C.steel:'#58677a'}/>
          <Ring at={[s*(1.15+.64*e),0,0]} r={.43} inner={.227} length={.29} color={C.dark}/>
          <Box at={[0,s*(.803+e*.8),0]} size={[1.92,.165,.37]} color={real?C.steel:'#718298'}/>
          <Pin axis="y" at={[0,s*(.818+e*.8),0]} length={.17} color={C.dark}/>
        </group>)}
        <Axle axis="y" at={[0,.52+e*.7,0]} length={.61} r={.085} color={C.steel}/>
        <Box at={[.961,.68,0]} size={[.232,.14,.13]} color={C.orange}/>
      </Part>
      <Part id="ring" active={highlight}>
        <group position-x={-.85*e} rotation-y={-half}>
          <group position-z={-offset}><Bevel teeth={real?44:28} r={radius} z={pinRadius} inside={.786} color={real?'#acbed2':'#93a7bc'}/></group>
          <Ring axis="z" r={1.172} inner={.741} length={.175} at={[0,0,1.058]} color="#536175"/>
          {Array.from({length:12},(_,j)=><group key={j} rotation-z={j*Math.PI/6}>
            <Pin axis="z" at={[0,.933,1.068]} length={.185} r={.06} color={j?C.dark:C.orange}/>
          </group>)}
        </group>
      </Part>
      {[-1,1].map((s,j)=><group key={s} position-x={s*.37*e} ref={g=>{sides.current[j]=g!}}>
        <Part id="side" active={highlight}>
          <group rotation-y={s*half}><Bevel color={gold}/></group>
          <Ring r={.374} inner={.175} length={.21} at={[s*.699,0,0]} color={gold}/>
        </Part>
        {real&&!!v.lsd&&<Part id="lsd">{[0,1,2].map(k=><Ring key={k} at={[s*(.72+k*.084+e*.3),0,0]} r={.486} inner={.335} length={.052} color={k===1?C.orange:C.steel}/>)}</Part>}
      </group>)}
      <group position-y={e*1.38} ref={spider}>
        <Part id="spider" active={highlight}>
          <group rotation-x={-half}><Bevel color={gold}/></group>
          <Cylinder r={.261} length={.13} at={[0,.66,0]} color={gold}/>
        </Part>
      </group>
    </group>
    <Part id="pinion" active={highlight}>
      <group ref={pinion} position-x={offset} position-z={e*.98}>
        <Bevel teeth={pinTeeth} r={pinRadius} z={radius} inside={.786} color={gold}/>
        <Ring axis="z" at={[0,0,1.47]} r={real?.295:.785} inner={.17} length={.19} color={gold}/>
        <Cylinder axis="z" at={[0,0,1.638]} r={real?.253:.362} length={.175} color={gold}/>
        {!real&&Array.from({length:6},(_,k)=><group key={k} rotation-z={k*Math.PI/3}>
          <Cylinder axis="z" at={[0,.54,1.569]} r={.115} length={.022} color="#785436"/>
        </group>)}
        <Axle axis="z" at={[0,0,2.24]} r={.161} length={1.36} color={real?C.steel:C.red}/>
        <Ring axis="z" at={[0,0,2.45]} r={.29} inner={.163} length={.35} color={C.dark}/>
        <Box at={[0,.294,2.45]} size={[.055,.035,.32]} color={C.orange}/>
      </group>
    </Part>
    {v.shell>0&&<Part id="housing"><group position-y={-e*1.6}>
      <Ball r={1.235} opacity={v.shell/125} color="#98d3fe"/>
      {[-1,1].map(s=><Ring key={s} at={[s*1.29,0,0]} r={.669} inner={.48} length={.239} color="#afdafb" opacity={v.shell/110}/>)}
    </group></Part>}
    <Label at={[-4.4-e*1.44,1.51,0]} text="Sol tekerlek" dx={30} dy={-32} id="left"/>
    <Label at={[4.42+e*1.44,1.58,0]} text="Sağ tekerlek" dx={-22} dy={-40} id="right"/>
    <Label at={[-1.08-.85*e,1.345,0]} text="Ayna dişlisi" dx={9} dy={-107} id="ring"/>
    <Label at={[.76+e*.58,.61,0]} text="Taşıyıcı" dx={30} dy={-81} id="carrier"/>
    <Label at={[offset+.12,real?-.21:-.476,1.58+e*.98]} text="Pinyon" dx={54} dy={70} id="pinion" color={C.orange}/>
    <Label at={[-2.1-e*.92,-.14,.02]} text="Yarım aks" dx={-47} dy={93} id="axle"/>
  </group>
}
