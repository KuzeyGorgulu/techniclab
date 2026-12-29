import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import { useRef, useLayoutEffect } from 'react'
import type { Group } from 'three'
import { BoxGeometry, Matrix4, Path, Shape, Vector3, Quaternion, DoubleSide } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { Vec, Mode } from './types'

export const C = {
  blue:'#1167c4', navy:'#183f81', cyan:'#36ceff', orange:'#ff8b28', gold:'#eeb660', yellow:'#ffbd22',
  steel:'#a0adbb', silver:'#d0d9e4', dark:'#384454', black:'#19212b', red:'#eb4234', green:'#35cf92'
}
export const Viewer = createContext({selected:'', select:(_id:string)=>{}, labels:true, mode:'technic' as Mode})
const Highlight = createContext(false)
export function Part({id, children, active=false}:{id:string;children:ReactNode;active?:boolean}){
  const {selected, select} = useContext(Viewer)
  return <group name={id} onClick={e=>{if(e.delta<5){e.stopPropagation();select(id)}}}
    onPointerOver={e=>{e.stopPropagation(); document.body.style.cursor='pointer'}}
    onPointerOut={()=>{document.body.style.cursor=''}}>
    <Highlight.Provider value={selected===id || active}>{children}</Highlight.Provider>
  </group>
}
export function Label({at, text, dx=40, dy=-65, color=C.cyan, id}:{at:Vec;text:string;dx?:number;dy?:number;color?:string;id?:string}){
  const {labels, select, selected} = useContext(Viewer)
  const anchor=useRef<Group>(null!)
  const point=useMemo(()=>new Vector3(),[])
  const el=useMemo(()=>document.createElement('div'),[])
  const click=useRef(()=>{})
  click.current=()=>{if(id)select(id)}
  useLayoutEffect(()=>{
    if(!labels)return
    const layer=document.querySelector('.stage')!
    const tint=id===selected?C.orange:color
    el.className='marker'
    el.innerHTML='<div class="callout"><svg width="1" height="1" overflow="visible"><path d="M0 0 L'+dx*.62+' '+dy+' H'+dx+'" stroke="currentColor" fill="none" opacity=".84"/><circle r="6" fill="currentColor" opacity=".22"/><circle r="3" fill="currentColor" stroke="#f3fbff" stroke-width=".75"/></svg><button></button></div>'
    el.style.color=tint
    const button=el.querySelector('button')!
    button.textContent=text
    button.style.cssText='left:'+dx+'px;top:'+dy+'px;transform:translate('+(dx<0?'-100%':'0')+',-50%);pointer-events:'+(id?'auto':'none')
    button.tabIndex=id?0:-1
    button.onclick=()=>click.current()
    layer.appendChild(el)
    return ()=>el.remove()
  },[labels,dx,dy,el,text,color,id,selected])
  useFrame(({camera,size})=>{
    if(!labels)return
    anchor.current.getWorldPosition(point).project(camera)
    let visible=true
    anchor.current.traverseAncestors(parent=>{if(!parent.visible)visible=false})
    el.style.display=!visible||Math.abs(point.z)>1||Math.abs(point.x)>.99?'none':''
    el.style.transform='translate('+((point.x+1)*size.width/2)+'px,'+((1-point.y)*size.height/2)+'px)'
  })
  return <group ref={anchor} position={at}/>
}
type Finish={color?:string;opacity?:number;metal?:number}
export function Mat({color=C.steel,opacity=1,metal}:Finish){
  const active=useContext(Highlight)
  const {mode}=useContext(Viewer)
  return <meshStandardMaterial color={active?C.orange:color} metalness={metal??(mode==='real'?.57:.21)}
    emissive={active?'#c43800':'black'} emissiveIntensity={.42} roughness={mode==='real'?.31:.37}
    side={DoubleSide} transparent={opacity<1} opacity={opacity} depthWrite={opacity===1}/>
}
type Body=Finish & {at?:Vec;rot?:Vec}
const axisRotation = {x:[0,0,-Math.PI/2],y:[0,0,0],z:[Math.PI/2,0,0]} satisfies Record<string,Vec>
export function Box({size,at,rot,round=.035,...finish}:Body & {size:Vec;round?:number}){
  const [x,y,z]=size
  const geometry=useMemo(()=>new RoundedBoxGeometry(x,y,z,1,round),[x,y,z,round])
  useLayoutEffect(()=>()=>geometry.dispose(),[geometry])
  return <mesh position={at} rotation={rot} geometry={geometry} castShadow={finish.opacity===undefined} receiveShadow><Mat {...finish}/></mesh>
}
type Cylinder=Body & {r:number;length:number;axis?:'x'|'y'|'z'}
export function Cylinder({r,length,axis='y',at,rot,...finish}:Cylinder){
  return <mesh position={at} rotation={rot??axisRotation[axis]} castShadow={finish.opacity===undefined} receiveShadow>
    <cylinderGeometry args={[r,r,length,36]}/><Mat {...finish}/></mesh>
}
export function Ball({at,r,...finish}:Finish & {at?:Vec;r:number}){
  return <mesh position={at} castShadow><sphereGeometry args={[r,22,14]}/><Mat {...finish}/></mesh>
}
export function Pin({r=.1,length=.48,axis='z',at,rot,color=C.blue,...rest}:Partial<Cylinder>){
  return <group position={at} rotation={rot??axisRotation[axis]}>
    <Cylinder r={r} length={length} color={color} {...rest}/>
    {[-1,1].map(s=><group key={s} position-y={s*length/2}>
      <Cylinder r={r*1.24} length={.05} color={color} {...rest}/>
      <Cylinder r={r*.61} length={.056} color="#101822"/>
    </group>)}
  </group>
}
export function Axle({length,r=.12,axis='x',at,rot,...rest}:Body & {length:number;r?:number;axis?:Cylinder['axis']}){
  const {mode}=useContext(Viewer)
  return <group position={at} rotation={rot??axisRotation[axis]}>
    {mode==='real'?<Cylinder length={length} r={r} {...rest}/>:<>
      <Box size={[2*r,length,r*.85]} round={.012} {...rest}/><Box size={[r*.85,length,r*2]} round={.012} {...rest}/></>}
  </group>
}
function hole(s:Shape,x:number,y:number,r:number){
  const path = new Path()
  path.absarc(x,y,r,0,Math.PI*2,true)
  s.holes.push(path)
}
function Extrusion({shape,depth,...finish}:Finish & {shape:Shape;depth:number}){
  const settings=useMemo(()=>({depth:depth-.024,bevelSegments:2,bevelThickness:.012,bevelSize:.011,curveSegments:10}),[depth])
  return <mesh position-z={-depth/2+.012} castShadow={finish.opacity===undefined} receiveShadow>
    <extrudeGeometry args={[shape,settings]}/><Mat {...finish}/></mesh>
}
export function Beam({holes=5,pitch=.4,width=.36,depth=.28,at,rot,...rest}:Body & {holes?:number;pitch?:number;width?:number;depth?:number}){
  const shape = useMemo(()=>{
    const s=new Shape(), end=pitch*(holes-1)/2, r=width/2
    s.absarc(end,0,r,-Math.PI/2,Math.PI/2,false)
    s.absarc(-end,0,r,Math.PI/2,Math.PI*1.5,false)
    for(let i=0;i<holes;i++) hole(s,i*pitch-end,0,Math.min(r*.57,pitch*.33))
    return s
  },[holes,pitch,width])
  return <group position={at} rotation={rot}><Extrusion shape={shape} depth={depth} {...rest}/></group>
}
export function Ring({r,inner,length,axis='x',at,rot,...rest}:Cylinder & {inner:number}){
  const shape=useMemo(()=>{
    const s=new Shape()
    s.absarc(0,0,r,0,Math.PI*2,false);hole(s,0,0,inner)
    return s
  },[r,inner])
  return <group position={at} rotation={rot??axisRotation[axis]}><group rotation-x={-Math.PI/2}>
    <Extrusion shape={shape} depth={length} {...rest}/>
  </group></group>
}
export function Gear({teeth,r,length,axis='x',at,rot,bore=r*.24,...rest}:Cylinder & {teeth:number;bore?:number}){
  const shape=useMemo(()=>{
    const s=new Shape(), step=Math.PI*2/teeth
    for(let i=0;i<teeth;i++)for(const [shift,height] of [[-.5,-1.08],[-.3,-1.08],[-.15,.85],[.15,.85],[.3,-1.08]]){
      const a=(i+shift)*step, d=r*(1+height/teeth)
      const x=d*Math.cos(a),y=d*Math.sin(a)
      if(!i&&shift===-.5)s.moveTo(x,y); else s.lineTo(x,y)
    }
    if(bore>0)hole(s,0,0,bore)
    return s
  },[teeth,r,bore])
  return <group position={at} rotation={rot??axisRotation[axis]}><group rotation-x={-Math.PI/2}>
    <Extrusion shape={shape} depth={length} {...rest}/>
  </group></group>
}
export function between(a:Vec,b:Vec){
  const start = new Vector3(...a), end=new Vector3(...b), diff=end.clone().sub(start)
  return {position:start.lerp(end,.5), quaternion:new Quaternion().setFromUnitVectors(new Vector3(0,1,0),diff.clone().normalize()),length:diff.length()}
}
type Span=Finish&{a:Vec;b:Vec;r?:number}
export function Rod({a,b,r=.07,...finish}:Span){
  const {position,quaternion,length}=between(a,b)
  return <group position={position} quaternion={quaternion}><Cylinder r={r} length={length} {...finish}/></group>
}
export function Spring({a,b,r=.18,wire=.04,turns=8,...finish}:Span & {wire?:number;turns?:number}){
  const {position,quaternion,length}=between(a,b)
  const path=useMemo(()=>Array.from({length:turns*12+1},(_,i)=>{
    const t=i/(turns*12)
    return new Vector3(Math.cos(t*turns*Math.PI*2)*r,length*(t-.5),Math.sin(t*turns*Math.PI*2)*r)
  }),[turns,length,r])
  return <group position={position} quaternion={quaternion}>
    <Helix points={path} wire={wire} {...finish}/>
  </group>
}
import { CatmullRomCurve3 } from 'three'
function Helix({points,wire,...finish}:Finish&{points:Vector3[];wire:number}){
  const curve=useMemo(()=>new CatmullRomCurve3(points),[points])
  return <mesh castShadow><tubeGeometry args={[curve,points.length,wire,8,false]}/><Mat {...finish}/></mesh>
}
function Tread(){
  const geo=useMemo(()=>{
    const tiles=[]
    for(let i=0;i<44;i++) for(const side of [-1,1]){
      const a=(i+side*.15)*Math.PI/22
      const box = new BoxGeometry(.324,.052,.108)
      box.rotateY(side*.29).translate(side*.182,.977,0).applyMatrix4(new Matrix4().makeRotationX(a))
      tiles.push(box)
    }
    return mergeGeometries(tiles)
  },[])
  useLayoutEffect(()=>()=>geo.dispose(),[geo])
  return <mesh geometry={geo} castShadow receiveShadow><Mat color="#30343c" metal={.04}/></mesh>
}
export function Wheel({r=1,width=r*.78,at,rot,color}:Body&{r?:number;width?:number}){
  const {mode}=useContext(Viewer), real=mode==='real'
  const rim=color??(real?'#a6b5c3':'#687789')
  return <group position={at} rotation={rot} scale={[width/.78,r,r]}>
    <Cylinder axis="x" r={.97} length={.69} color="#161a20" metal={.06}/>
    <Tread/>
    {[-1,1].map(s=><group key={s} scale={[s,1,1]}>
      <Ring at={[.355,0,0]} r={.927} inner={.657} length={.085} color="#22272e" metal={.05}/>
      {[.69,.88,.935].map(radius=><mesh key={radius} position-x={.397} rotation-y={Math.PI/2}>
        <torusGeometry args={[radius,.012,8,64]}/><Mat color="#333940"/></mesh>)}
      <Ring at={[.345,0,0]} r={.655} inner={.57} length={.138} color={rim}/>
      <Cylinder at={[.355,0,0]} axis="x" r={.528} length={.035} color={real?'#566371':'#202731'}/>
      {Array.from({length:real?10:6},(_,i)=><group key={i} rotation-x={i*Math.PI*2/(real?10:6)}>
        <Box at={[.389,.36,0]} size={[.092,.478,real?.066:.124]} rot={[.16,0,0]} color={rim}/>
        {!real&&<Pin axis="x" at={[.44,.21,0]} length={.04} r={.043} color={C.dark}/>}
      </group>)}
      <Cylinder at={[.404,0,0]} r={.188} length={.09} axis="x" color={C.dark}/>
      <Cylinder at={[.458,0,0]} r={.104} length={.038} axis="x" color={C.silver}/>
      <Box at={[.404,.8,0]} size={[.022,.135,.04]} color={C.orange} round={.006}/>
    </group>)}
  </group>
}
