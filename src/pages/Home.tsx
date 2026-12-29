import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowUpRight, Download, Gift, Settings, Sprout } from "lucide-react";
import DeviceShowcase from "../components/Knot";
import ProfileDialog from "../components/ProfileDialog";
import { ExternalLink } from "../components/ui";
import { experience, nexyral, profile } from "../lib/content";
import "../styles/studio.css";

const scout = "https://github.com/Mohsinpathan17/talent-market-scout";
const crop = "https://github.com/Mohsinpathan17/Krishisetu";
const contributions = [
  {
    name: "Craftora", url: "https://gowithcraftora.com/", slug: "craftora",
    category: "05 / E-commerce", icon: Gift, color: "#802744", background: "radial-gradient(circle at 75% 20%, #fff1ce, transparent 55%), #f6c3cf",
    detail: "A handmade gifting store where shoppers can compare product variations, personalise gifts and send their cart to the seller on WhatsApp.",
  },
  {
    name: "Indian Vibratory System", url: "https://indianvibratorysystem.com/", slug: "indian-vibratory-system",
    category: "06 / Industrial B2B", icon: Settings, color: "#a9defa", background: "radial-gradient(circle at 75% 20%, #285575, transparent 60%), #102439",
    detail: "A product catalogue that helps industrial buyers compare feeder specifications and share component photos with the manufacturer.",
  },
];
const roles = [...experience.slice(1), ...experience.slice(0,1)];

export default function Home() {
  const [snapshot, setSnapshot] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return <div className="studio">
    <section id="top" className="intro">
      <div className="intro-copy">
        <div className="stamp">Open to work · Pune, India</div>
        <h1>Mohsin<br/>Pathan<span>.</span></h1>
        <h2>AI &amp; web developer</h2>
        <p>I build AI tools with Python and React. My recent work helps people turn prompts into editable websites and job postings into hiring reports.</p>
        <div className="actions">
          <a className="pill" href="#work">Selected work <ArrowDownRight size={18}/></a>
          <a className="pill" href={profile.resume} download>Résumé <Download size={17}/></a>
        </div>
        <button className="quick" ref={trigger} onClick={()=>setSnapshot(true)}>Quick profile <ArrowUpRight size={16}/></button>
      </div>
      <DeviceShowcase/>
    </section>
    <div className="ribbon">
      <a href={"mailto:"+profile.email}>Email me <ArrowUpRight size={17}/></a>
      <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
      <ExternalLink href={profile.github}>GitHub</ExternalLink>
      <a href="#experience">Experience <ArrowDownRight size={17}/></a>
    </div>
    <section id="work">
      <div className="s-head"><h2>Selected work<span>.</span></h2><span className="serial">01 / Projects</span></div>
      <div className="tiles">
        <article className="tile">
          <Link className="visual v1" to="/work/nexyral" aria-label="Read the NEXYRAL case study"><img src="/images/nexyral.png" loading="lazy" alt="NEXYRAL app builder preview"/></Link>
          <span className="serial">01 / React · TypeScript · Cloudflare</span>
          <h3>NEXYRAL</h3>
          <p>Describe a website, preview the result and ask for changes. I built version recovery so a failed AI edit leaves the last working preview intact.</p>
          <div className="more"><Link to="/work/nexyral">Case study <ArrowUpRight size={16}/></Link><ExternalLink href={nexyral.live}>Live demo</ExternalLink><ExternalLink href={nexyral.repo}>Source</ExternalLink></div>
        </article>
        <article id="talent-market-scout" className="tile">
          <a className="visual v2" href={scout+"/blob/main/samples/data-analyst-bangalore/brief.md"} target="_blank" rel="noopener noreferrer">
            <div className="sample">BANGALORE / SAMPLE REPORT<b>Data Analyst</b>
              <div aria-hidden="true">{Array.from({length:49},(_,i)=><i key={i}/>)}</div>4 of 49 ads disclosed pay</div>
          </a>
          <span className="serial">02 / Python · LangGraph · Flask</span>
          <h3>Talent Market Scout</h3>
          <p>A hiring agent that asks recruiters to clarify broad requests, then compares live Adzuna listings. Its reports show how many employers actually disclosed pay.</p>
          <div className="more"><ExternalLink href="https://talent-market-scout-d2kd.onrender.com">Live demo</ExternalLink><ExternalLink href={scout}>Source</ExternalLink><ExternalLink href={scout+"/tree/main/samples"}>Sample reports</ExternalLink></div>
        </article>
        <article className="tile">
          <a className="visual v3" href="/krishisetu.html" target="_blank" rel="noopener noreferrer" aria-label="Open KrishiSetu"><Sprout strokeWidth={1.1}/></a>
          <span className="serial">03 / Python · Scikit-learn · Flask</span>
          <h3>KrishiSetu</h3>
          <p>Explore a 3D farm, seven-day forecasts for 17 locations in Maharashtra and 4,492 historical pest observations.</p>
          <div className="more"><a className="launch" href="/krishisetu.html" target="_blank" rel="noopener noreferrer">Open live app <ArrowUpRight size={16}/></a><ExternalLink href={crop}>Source</ExternalLink><a href="#research">Research <ArrowDownRight size={17}/></a></div>
        </article>
        <article className="tile">
          <a className="visual v4" href="https://websiteswithpunch.com" target="_blank" rel="noopener noreferrer"><b>WEBSITES<br/>WITH PUNCH.</b></a>
          <span className="serial">04 / React · Vite · Tailwind CSS</span>
          <h3>Websites With Punch</h3>
          <p>A web studio site where business owners can compare pricing, review maintenance options and contact the team about a project.</p>
          <div className="more"><ExternalLink href="https://websiteswithpunch.com">Live website</ExternalLink><ExternalLink href="https://github.com/Mohsinpathan17/websites-with-punch">Source</ExternalLink></div>
        </article>
        {contributions.map(({ name, url, slug, category, icon: Icon, color, background, detail }) => (
          <article key={slug} id={slug} className="tile">
            <a className="visual" href={url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${name}`} style={{ color, background }}>
              <Icon size="42%" strokeWidth={1.1} aria-hidden="true" />
            </a>
            <span className="serial">{category} · Contributor at Makvion Technologies</span>
            <h3>{name}</h3>
            <p>{detail}</p>
            <div className="more"><ExternalLink href={url}>Live website</ExternalLink><ExternalLink href={`https://makvion.com/work/${slug}`}>Makvion case study</ExternalLink></div>
          </article>
        ))}
      </div>
      <div className="extra"><span>Also built with Flask</span><ExternalLink href="https://github.com/Mohsinpathan17/flask-student-management">Student management system</ExternalLink></div>
    </section>
    <section className="bio" id="about">
      <div><h2>About me<span>.</span></h2><p>I’m a computer engineer based in Pune. Working on AI evaluation and map search taught me to ask what evidence supports a result.</p>
      <p>That question shaped Talent Scout. In one Bangalore search, only four of 49 listings included pay. I made the sample size visible so recruiters can judge how much weight to give the estimate.</p></div>
      <div>
        <article><h3>Web development</h3><p>React, TypeScript, JavaScript, Tailwind CSS, Three.js and Figma</p></article>
        <article><h3>AI &amp; data</h3><p>Python, LangGraph, LangChain, Pandas, NumPy, Scikit-learn and XGBoost</p></article>
        <article><h3>Backend &amp; deployment</h3><p>Flask, Node.js, SQL, Cloudflare, Firebase, Git and Docker</p></article>
      </div>
    </section>
    <section id="experience">
      <div className="s-head"><h2>Experience<span>.</span></h2><span className="serial">02 / Work history</span></div>
      <article className="job">
        <span>June 2026 – Present</span>
        <div><h3>Full Stack Developer Intern</h3><ExternalLink href="https://makvion.com/">Makvion Technologies</ExternalLink></div>
        <p>I work with the team on client websites. I contributed to the <a href="#craftora"><u>Craftora</u></a> online store and the <a href="#indian-vibratory-system"><u>Indian Vibratory System</u></a> industrial catalogue.</p>
      </article>
      {roles.map(job=><article key={job.role} className="job">
        <span>{job.date}</span><div><h3>{job.role}</h3>{job.company}</div><p>{job.description}</p>
      </article>)}
      <div className="notes">
        <article className="paper"><span className="serial">Education / 2026</span><h3>B.E. in Computer Science</h3><p>Government College of Engineering &amp; Research, Avasari Khurd<br/>Savitribai Phule Pune University<br/>CGPA 7.44 / 10</p></article>
        <article className="paper" id="research"><span className="serial">Research / ICRTSET-2026</span><h3>Pest Outbreak Prediction for Kharif Crops Using Machine Learning</h3><ExternalLink href="/krishisetu.html">Open KrishiSetu</ExternalLink></article>
      </div>
    </section>
    {snapshot && <ProfileDialog onClose={()=>{setSnapshot(false);requestAnimationFrame(()=>trigger.current?.focus())}}/>}
  </div>;
}
