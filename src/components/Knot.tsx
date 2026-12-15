import { useRef } from "react";
import { ArrowUpRight, CloudSun, Leaf } from "lucide-react";

export default function DeviceShowcase(){
  const stage=useRef<HTMLDivElement>(null);
  function tilt(x:number,y:number){
    stage.current?.style.setProperty("--yaw",x+"deg");
    stage.current?.style.setProperty("--pitch",y+"deg");
  }
  return <div className="devices" ref={stage} onPointerMove={e=>{
    if(e.pointerType==="touch")return;
    const rect=e.currentTarget.getBoundingClientRect();
    tilt(16*((e.clientX-rect.left)/rect.width-.5),-12*((e.clientY-rect.top)/rect.height-.5))
  }} onPointerLeave={()=>tilt(0,0)}>
    <style>{`
    .devices{position:relative;isolation:isolate;width:100%;aspect-ratio:1.09;perspective:1100px;container-type:inline-size;background:radial-gradient(ellipse,#bccaff85,transparent 70%);font-family:Arial,sans-serif}
    .devices:before{content:"";position:absolute;inset:0;background:radial-gradient(#6579a957 .8px,transparent 1px) 0 0/16px 16px;mask-image:radial-gradient(ellipse,black 30%,transparent 72%)}
    .rig{position:absolute;inset:0;transform-style:preserve-3d;transform:rotateX(var(--pitch,0deg)) rotateY(var(--yaw,0deg));transition:transform .32s ease-out}
    .devices a{display:block;position:absolute;transition:translate .3s}
    .devices a:hover,.devices a:focus-visible{translate:0 -6px}
    .devices .book{width:82%;top:17%;left:4%;background:#11131b;border-radius:2.6cqw 2.6cqw .5cqw .5cqw;padding:2cqw 1.15cqw 1.6cqw;border:.35cqw solid #888f9e;transform:rotateY(15deg) rotateX(4deg) rotateZ(-5deg);box-shadow:-.6cqw .2cqw #505464,0 5cqw 6cqw #17254f3d}
    .book img{width:100%;aspect-ratio:1.63;object-fit:cover;object-position:top;display:block;border-radius:.6cqw}
    .book:before{content:"";position:absolute;top:.7cqw;left:50%;width:.65cqw;height:.65cqw;border-radius:100%;background:#475569}
    .book:after{content:"";position:absolute;top:99%;left:-6%;width:112%;height:2.8cqw;border-radius:.3cqw .3cqw 4cqw 4cqw;background:linear-gradient(#eceef5 5%,#8c9099 45%,#393d48);box-shadow:0 1.5cqw 2cqw #15214342}
    .devices .phone{top:34%;right:5%;width:28%;transform:translateZ(42px) rotateY(-14deg) rotateZ(7deg);background:#102f28;color:white;border:1.05cqw solid #141713;border-radius:4.2cqw;box-shadow:0 0 0 .34cqw #adb5b3,.7cqw 0 #505858,-1cqw 3cqw 4cqw #07182a47;padding:4.5cqw 1.7cqw 2cqw;font:normal 1.75cqw/1.4 Arial}
    .phone:before{content:"";position:absolute;top:1cqw;left:34%;width:32%;height:1.7cqw;border-radius:2cqw;background:#070907}
    .phone b,.phone span{display:flex;align-items:center;justify-content:space-between}
    .phone b{font-size:2.55cqw;letter-spacing:-.1cqw;margin-bottom:3cqw}
    .phone svg{width:3cqw;height:auto;color:#d3fa84}
    .phone strong{display:block;font-size:6cqw;letter-spacing:-.4cqw;line-height:1.15;margin-bottom:2.5cqw}
    .phone .trend{width:100%;margin:1cqw 0 2.4cqw}
    .phone .go{padding:1.6cqw;background:#d2f484;color:#173527;border-radius:1.4cqw;font-weight:bold;font-size:2cqw}
    .phone .go svg{color:inherit}
    .devices .caption{position:absolute;bottom:1%;left:0;width:100%;text-align:center;font:600 clamp(10px,1.7cqw,12px) monospace;letter-spacing:.06em;color:#505461}
    .studio .more .launch{background:#153d30;color:white;border-radius:30px;padding:10px 18px}
    @media(max-width:850px){.devices{max-width:520px;margin:auto}}
    @media(prefers-reduced-motion:reduce){.devices .rig{transform:none}.devices a{transition:none}}
    `}</style>
    <div className="rig">
      <a className="book" href="/work/nexyral" aria-label="Explore the NEXYRAL web builder"><img src="/images/nexyral.png" alt="NEXYRAL web builder"/></a>
      <a className="phone" href="/krishisetu.html" aria-label="Open KrishiSetu live dashboard">
        <b><Leaf/> KrishiSetu <ArrowUpRight/></b>
        <span>Pune · Preview <CloudSun/></span><strong>31°C</strong>
        <span>7-day forecast</span>
        <svg className="trend" viewBox="0 0 160 75" aria-hidden="true"><path fill="#305949" d="M0 57L26 9 52 23 80 36 106 34 132 62 160 34V75H0Z"/><path fill="none" stroke="currentColor" strokeWidth="3" d="M0 57L26 9 52 23 80 36 106 34 132 62 160 34"/></svg>
        <span className="go">Open live app <ArrowUpRight/></span>
      </a>
    </div>
    <div className="caption">NEXYRAL &nbsp; / &nbsp; KRISHISETU</div>
  </div>
}