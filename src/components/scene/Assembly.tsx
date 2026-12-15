import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Layers3, Pause, Play } from "lucide-react";
const AssemblyScene = lazy(() => import("./AssemblyScene"));
const layers = [
  {
    name: "Interface",
    copy: "React and TypeScript turn a prompt into an editable preview.",
  },
  {
    name: "Logic",
    copy: "LangGraph pauses a hiring search when the role is unclear.",
  },
  {
    name: "Systems",
    copy: "Saved versions let users recover a previous NEXYRAL build.",
  },
];
function Fallback({ active, expanded }: { active: number; expanded: boolean }) {
  return (
    <svg viewBox="0 0 500 350" width="100%" height="100%" aria-hidden="true">
      <defs>
        <radialGradient id="coreLight">
          <stop stopColor="#78edff" stopOpacity=".48" />
          <stop offset="1" stopColor="#6974ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="glass" x2=".85" y2="1">
          <stop stopColor="#578cd0" stopOpacity=".96" />
          <stop offset=".55" stopColor="#162f58" stopOpacity=".95" />
          <stop offset="1" stopColor="#473c8f" stopOpacity=".94" />
        </linearGradient>
        <pattern id="traces" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M0 20V0H20" fill="none" stroke="#9deaff" strokeOpacity=".24" />
        </pattern>
      </defs>
      <ellipse cx="250" cy="180" rx="227" ry="170" fill="url(#coreLight)" />
      {[0, 1, 2].map(i => (
        <g key={i} transform={`rotate(${-16+i*16} 250 176)`}>
          <ellipse cx="250" cy="176" rx="224" ry="109" stroke="#a5caff" strokeOpacity=".33" strokeDasharray={i===1?"3 6":undefined} fill="none" />
          <circle cx={i===1?26:474} cy="176" r="4" fill="#a8fbff" />
        </g>
      ))}
      {[2,1,0].map(i => {
        const hue = ["#8efff5","#95bbff","#c3a3ff"][i];
        const y = 172 + (i-1)*(expanded?78:44) - (active===i?10:0);
        return <g key={i} style={{transform:"translate(250px,"+y+"px)", transition:"transform 400ms ease"}}>
          {[12,6,0].map(d => (
            <g key={d} transform={`translate(0 ${d}) scale(1 .49) rotate(45)`}>
              <rect x="-110" y="-110" width="220" height="220" rx="21" fill={d?"#102343":"url(#glass)"} stroke={hue} strokeWidth={d?1:3} opacity={d ? 0.85 : 1} />
              {!d && <>
                <rect x="-100" y="-100" width="200" height="200" rx="14" fill="url(#traces)" />
                {[0,90,180,270].map(angle => <g key={angle} transform={`rotate(${angle})`} stroke={hue} fill={hue}>
                  <path d="M-40 -32H-60L-76 -48V-80 M-40 -17H-86 M-40 0H-71L-87 16 M-40 20H-60L-70 30" fill="none" strokeWidth="2" />
                  <circle cx="-76" cy="-80" r="4"/><circle cx="-86" cy="-17" r="3"/>
                </g>)}
                <rect x="-43" y="-43" width="86" height="86" rx="12" fill="#0b1936" stroke={hue} strokeWidth="3"/>
                <text transform="rotate(-45)" textAnchor="middle" y="12" fontSize="36" fontWeight="bold" fill={hue}>mp.</text>
              </>}
            </g>
          ))}
          <path d="M-125 23L-9 81Q0 85 9 81L125 23" fill="none" stroke={hue} strokeWidth={active===i?4:1} style={{filter:"drop-shadow(0 0 6px "+hue+")"}}/>
        </g>
      })}
    </svg>
  );
}
class SceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
export default function Assembly() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false),
    [activated, setActivated] = useState(false),
    [reduced, setReduced] = useState(true),
    [mobile, setMobile] = useState(false),
    [paused, setPaused] = useState(false),
    [expanded, setExpanded] = useState(false),
    [active, setActive] = useState(0),
    [ready, setReady] = useState(false),
    [foreground, setForeground] = useState(true);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)"),
      phone = matchMedia("(max-width: 700px)");
    function update() {
      setReduced(query.matches);
      setMobile(phone.matches);
    }
    update();
    query.addEventListener("change", update);
    phone.addEventListener("change", update);
    const observer = new IntersectionObserver(
      (entries) => {
        setVisible(entries[0].isIntersecting);
        if (entries[0].isIntersecting) setActivated(true);
      },
      { rootMargin: "100px" },
    );
    if (ref.current) observer.observe(ref.current);
    function visibility() {
      setForeground(!document.hidden);
    }
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect();
      query.removeEventListener("change", update);
      phone.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  const moving = visible && foreground && !reduced && !paused;
  const fallback = <Fallback active={active} expanded={expanded} />;
  return (
    <div className="assembly" ref={ref}>
      <div className="assembly-caption">
        <span>THE ORBITAL LAB</span>
        <span>INTERACTIVE / 01—03</span>
      </div>
      <div className="assembly-canvas" data-ready={ready}>
        <SceneBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            {activated && (
              <AssemblyScene
                expanded={expanded}
                moving={moving}
                active={active}
                mobile={mobile}
                onReady={() => setReady(true)}
              />
            )}
          </Suspense>
        </SceneBoundary>
      </div>
      <div className="assembly-actions">
        <button onClick={() => setExpanded((v) => !v)} aria-pressed={expanded}>
          <Layers3 size={15} />
          {expanded ? "Bring it together" : "Explore the layers"}
        </button>
        <button
          aria-label={paused ? "Resume 3D animation" : "Pause 3D animation"}
          onClick={() => setPaused((v) => !v)}
          disabled={reduced}
        >
          {paused || reduced ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </div>
      <div className="layer-tabs" role="group" aria-label="Engineering layers">
        {layers.map((layer, i) => (
          <button
            key={layer.name}
            onClick={() => setActive(i)}
            aria-pressed={active === i}
          >
            <span>0{i + 1}</span>
            {layer.name}
          </button>
        ))}
      </div>
      <p className="assembly-description" aria-live="polite">
        {layers[active].copy}
      </p>
    </div>
  );
}
