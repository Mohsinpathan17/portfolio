import { useRef, useState, type PointerEvent } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, PanelsTopLeft, Sprout, Globe, ChartColumn } from "lucide-react";

const projects = [
  { name: "NEXYRAL", code: "N", kind: "AI PRODUCT", stack: "React / TypeScript / AI", title: "From prompt to working UI.", description: "An AI-assisted app builder with previews, revisions, version recovery and source export.", url: "https://nexyral.online", action: "Launch NEXYRAL" },
  { name: "KRISHISETU", code: "K", kind: "APPLIED MACHINE LEARNING", stack: "Python / XGBoost / Flask", title: "Forecast pest risk.", description: "Researching crop pest prediction using environmental features and machine-learning models.", url: "https://github.com/Mohsinpathan17/Krishisetu", action: "Explore KrishiSetu" },
  { name: "WEBSITES WITH PUNCH", code: "P", kind: "WEB EXPERIENCE", stack: "React / Vite / Tailwind", title: "Help businesses reach a web studio.", description: "A contemporary web studio site presenting business websites, maintenance and customer contact options.", url: "https://websiteswithpunch.com", action: "Explore the website" },
  { name: "TALENT MARKET SCOUT", code: "T", kind: "AI AGENT", stack: "Python / LangGraph / Flask", title: "Read the hiring market.", description: "Turn a hiring request into a brief on demand, advertised pay and skills, drawn from live Adzuna job postings.", url: "https://talent-market-scout-d2kd.onrender.com", action: "Launch Talent Scout" }
];

export default function ProjectDeck() {
  const [turn, setTurn] = useState(0);
  const selected = ((turn % 4) + 4) % 4;
  const touch = useRef<number | null>(null);
  const faces = [PanelsTopLeft, Sprout, Globe, ChartColumn];
  const colors = ["#88fff3", "#a7f8af", "#ffbb85", "#c5acff"];
  const stage = useRef<HTMLDivElement>(null);
  const project = projects[selected];
  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    stage.current?.style.setProperty("--turn-y", String(x * 28) + "deg");
    stage.current?.style.setProperty("--turn-x", String(-y * 23) + "deg");
  }
  function reset() {
    stage.current?.style.setProperty("--turn-y", "0deg");
    stage.current?.style.setProperty("--turn-x", "0deg");
  }
  return (
    <section className="dimension-section" aria-label="Interactive 3D project explorer">
      <div className="container dimension-grid">
        <div className="dimension-copy">
          <span className="dimension-eyebrow"><i /> PROJECT EXPLORER / 01—04</span>
          <span className="eyebrow">INTERACTIVE 3D</span>
          <h2>Four projects.<em>Four problems.</em></h2>
          <p>Choose a project to see what I built, the tools I used and where to try it.</p>
          <div className="dimension-switches" role="group" aria-label="Choose a project">
            {projects.map((item, index) => (
              <button type="button" key={item.name} aria-pressed={selected === index} onClick={() => setTurn(turn + ((index - selected + 5) % 4) - 1)}>
                <span>0{index + 1}</span> {item.name} <ArrowUpRight size={16} />
              </button>
            ))}
          </div>
        </div>
        <div className="dimension-right">
          <div className="dimension-stage" onPointerMove={onMove} onPointerLeave={reset} ref={stage}
            style={{touchAction:"pan-y"}}
            onPointerDown={e=>{if(e.pointerType==="touch")touch.current=e.clientX}}
            onPointerCancel={()=>{touch.current=null}}
            onPointerUp={e=>{
              if(touch.current!==null && Math.abs(e.clientX-touch.current)>42){
                const direction=e.clientX<touch.current?1:-1;
                setTurn(v=>v+direction);
              }
              touch.current=null;
            }}>
            <style>{`
              .mp-object{--edge:clamp(114px,16vw,190px);position:relative;width:var(--edge);height:var(--edge);transform-style:preserve-3d;transform:rotateX(calc(-16deg + var(--turn-x))) rotateY(calc(-26deg + var(--turn-y)));transition:transform .22s ease-out}
              .mp-die{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .72s cubic-bezier(.2,.8,.22,1)}
              .mp-face{position:absolute;inset:0;backface-visibility:hidden;border:1px solid currentColor;border-radius:8%;background:linear-gradient(145deg,#274370,#0a132b 76%);box-shadow:inset 0 0 22px #8dceff38;display:grid;place-items:center;transform-style:preserve-3d}
              .mp-face svg{width:46%;height:46%;filter:drop-shadow(0 0 14px currentColor)}
              .mp-face b{position:absolute;bottom:9%;font-size:10px;letter-spacing:2px}
              .mp-die-btn{position:absolute;top:46%;width:42px;height:42px;border:1px solid #7894bd;border-radius:50%;display:grid;place-items:center;background:#0a172d;color:white;cursor:pointer}
              .mp-die-btn:hover,.mp-die-btn:focus-visible{background:#91f5f2;color:#081528}
              @media(max-width:820px){.mp-object{--edge:min(35vw,150px)}}
              @media(max-width:480px){.mp-object{--edge:min(31vw,130px)}}
              @media(prefers-reduced-motion:reduce){.mp-object,.mp-die{transition:none!important}.mp-object{transform:rotateX(-16deg) rotateY(-26deg)}}
            `}</style>
            <div aria-hidden="true" style={{position:"absolute",width:"58%",height:"12%",bottom:"13%",background:colors[selected],opacity:.25,filter:"blur(24px)",borderRadius:"50%"}}/>
            <div className="mp-object" aria-hidden="true">
              <div className="mp-die" style={{transform:`rotateY(${-turn*90}deg)`}}>
                {faces.map((Icon,i)=><div className="mp-face" key={i} style={{color:colors[i],transform:`rotateY(${i*90}deg) translateZ(calc(var(--edge) / 2))`}}>
                  <Icon strokeWidth={1.35}/><b>0{i+1} / {projects[i].code}</b>
                </div>)}
                {[90,-90].map(a=><div key={a} className="mp-face" style={{color:colors[selected],transform:`rotateX(${a}deg) translateZ(calc(var(--edge) / 2))`,background:"repeating-linear-gradient(45deg,#1a3054 0 9px,#315781 9px 10px)"}}/>)}
              </div>
            </div>
            <span className="dimension-stage-top">0{selected+1} / {project.name}</span>
            <span className="dimension-stage-bottom">SWIPE OR USE THE ARROWS</span>
            <button className="mp-die-btn" style={{left:"4%"}} aria-label="Previous project" onClick={()=>setTurn(v=>v-1)}><ChevronLeft/></button>
            <button className="mp-die-btn" style={{right:"4%"}} aria-label="Next project" onClick={()=>setTurn(v=>v+1)}><ChevronRight/></button>
          </div>
          <div className="dimension-details" aria-live="polite">
            <span className="dimension-meta">{project.kind} / {project.stack}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.url} target="_blank" rel="noopener noreferrer">{project.action} <ArrowUpRight size={17} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
