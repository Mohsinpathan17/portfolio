import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

// A trefoil swept by circular fins. Projecting the tangent gives each
// fin's minor axis, and its depth component determines foreshortening.
const tau = 2 * Math.PI;
const { sin, cos } = Math;
function point(t: number, yaw: number, pitch: number) {
  const a = sin(t) + 2 * sin(2*t);
  const b = cos(t) - 2 * cos(2*t);
  const c = -1.16 * sin(3*t);
  const z = c*cos(yaw)-a*sin(yaw);
  return [a*cos(yaw)+c*sin(yaw), b*cos(pitch)-z*sin(pitch), b*sin(pitch)+z*cos(pitch)];
}

export default function Knot() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const pose = useRef({x: .32, y: -.25, spin: 0});
  const drag = useRef<[number,number] | null>(null);
  const paint = useRef<() => void>(() => {});
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    function render() {
      if (!canvas || !ctx) return;
      const {x,y,spin} = pose.current;
      const yaw = x + .29*sin(spin), pitch = y + .23*sin(1.4*spin);
      const size = canvas.width;
      ctx.resetTransform();
      ctx.clearRect(0,0,size,size);
      ctx.translate(size/2,size*.51);
      ctx.rotate(-.32 + spin*.34);
      ctx.scale(size/7.95,size/7.95);
      const n = size < 650 ? 168 : 224;
      const fins = Array.from({length:n},(_,i) => {
        const t = tau*i/n;
        const [a,b,c] = point(t,yaw,pitch);
        const next = point(t+.001,yaw,pitch);
        const dx=next[0]-a, dy=next[1]-b, dz=next[2]-c;
        return {a,b,c,t,angle:Math.atan2(dy,dx), ratio:Math.abs(dz)/Math.hypot(dx,dy,dz)};
      });
      fins.sort((a,b)=>a.c-b.c);
      for(const f of fins) {
        ctx.save();
        ctx.translate(f.a,f.b);
        const r=.74+.085*sin(f.t*6);
        const light = ctx.createLinearGradient(-r*.78,-r,r*.78,r);
        light.addColorStop(0,"#fff0c4");
        light.addColorStop(.21,"#ffad59");
        light.addColorStop(.42,"#ff5921");
        light.addColorStop(.68,"#d43108");
        light.addColorStop(.88,"#631d15");
        light.addColorStop(1,"#ff7f35");
        ctx.globalAlpha=1;
        ctx.beginPath();
        ctx.ellipse(0,0,r*(.052+.948*f.ratio),r,f.angle,0,tau);
        ctx.fillStyle=light;
        ctx.fill();
        ctx.strokeStyle="#511409";
        ctx.lineWidth=.011;
        ctx.stroke();
        ctx.clip();
        ctx.fillStyle="rgba(43,9,6,"+Math.max(0,.16-.135*f.c)+")";
        ctx.fillRect(-1,-1,2,2);
        ctx.beginPath();
        ctx.ellipse(0,0,r*(.052+.948*f.ratio),r,f.angle,0,tau);
        ctx.strokeStyle="#ffdc9b";
        ctx.lineWidth=.016;
        ctx.stroke();
        ctx.restore();
      }
    }
    paint.current = render;
    let id=0, last=0, visible=false;
    function tick(now:number) {
      if (now-last>32 && !drag.current) {
        pose.current.spin+=Math.min(50,now-last)*.00036;
        last=now;
        render();
      }
      id=requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(id);
      if(playing && visible && !document.hidden) id=requestAnimationFrame(tick);
    }
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
    observer.observe(canvas);
    const resize=new ResizeObserver(()=>{
      canvas.width=canvas.height=Math.max(1,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2)));
      render();
    });
    resize.observe(canvas);
    document.addEventListener("visibilitychange",sync);
    render();
    return ()=>{cancelAnimationFrame(id);observer.disconnect();resize.disconnect();document.removeEventListener("visibilitychange",sync)};
  },[playing]);
  return <div className="orbit-art">
    <canvas ref={ref} aria-label="Interactive orange trefoil sculpture. Drag or use the arrow keys to rotate." tabIndex={0}
      onPointerDown={e=>{drag.current=[e.clientX,e.clientY];e.currentTarget.setPointerCapture(e.pointerId)}}
      onLostPointerCapture={()=>{drag.current=null}}
      onPointerMove={e=>{
        if(!drag.current)return;
        pose.current.x+=(e.clientX-drag.current[0])*.009;
        pose.current.y+=(e.clientY-drag.current[1])*.009;
        drag.current=[e.clientX,e.clientY];paint.current();
      }}
      onKeyDown={e=>{
        if(!e.key.startsWith("Arrow"))return;
        e.preventDefault();
        pose.current.x+=e.key==="ArrowLeft"?-.18:e.key==="ArrowRight" ? .18 : 0;
        pose.current.y+=e.key==="ArrowUp"?-.18:e.key==="ArrowDown" ? .18 : 0;
        paint.current();
      }}/>
    <div className="orbit-tools">
      <span>3D / Drag to rotate</span>
      <button aria-label={playing?"Pause animation":"Play animation"} onClick={()=>setPlaying(!playing)}>{playing?<Pause size={15}/>:<Play size={15}/>}</button>
      <button aria-label="Reset sculpture" onClick={()=>{pose.current={x:.32,y:-.25,spin:0};paint.current()}}><RotateCcw size={15}/></button>
    </div>
  </div>
}
