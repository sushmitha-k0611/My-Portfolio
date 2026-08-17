import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight, Award, BookOpen, BrainCircuit, BriefcaseBusiness, CheckCircle2,
  ChevronDown, Code2, Database, Download, ExternalLink, Github, GraduationCap,
  Layers3, Linkedin, Mail, Menu, MessageCircle, Network, Rocket, ShieldCheck,
  Sparkles, Terminal, Trophy, UserRound, X, Zap
} from "lucide-react";
import { portfolio } from "./data/portfolio";

const navItems = ["Home", "About", "Skills", "Experience", "Projects", "Research", "Certifications", "Achievements", "Education", "Contact"];

function Section({ id, eyebrow, title, children, className = "" }) {
  return (
    <section id={id} className={`section-shell ${className}`}>
      <div className="container">
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        {title && <h2 className="section-title">{title}</h2>}
        {children}
      </div>
    </section>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#Home" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">SK</span>
          <span>Sushmitha<span className="accent">.</span></span>
        </a>
        <nav className={`nav-links ${open ? "open" : ""}`}>
          {navItems.map((item) => (
            <a key={item} href={`#${item}`} onClick={() => setOpen(false)}>{item}</a>
          ))}
          <div className="nav-actions">
            <a className="icon-link" href={portfolio.personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
            <a className="icon-link" href={portfolio.personal.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
            <a className="small-btn" href={portfolio.personal.resumeUrl}>Resume</a>
          </div>
        </nav>
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X/> : <Menu/>}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="Home" className="hero">
      <div className="hero-grid"/>
      <div className="container hero-content">
        <div className="hero-copy">
          <div className="status-pill"><span className="pulse"/> Available for opportunities</div>
          <p className="hero-kicker">HELLO, I'M</p>
          <h1>Sushmitha <span>K</span></h1>
          <h2>AI/ML Enthusiast <i>•</i> Web Developer <i>•</i> Generative AI</h2>
          <p className="hero-text">
            Aspiring AI/ML enthusiast and web developer with hands-on experience in Python,
            machine learning, natural language processing, generative AI, full-stack application
            development, data analytics, and interactive dashboards.
          </p>
          <div className="hero-buttons">
            <a className="primary-btn" href="#Projects">Explore My Projects <ArrowUpRight size={18}/></a>
            <a className="secondary-btn" href={portfolio.personal.resumeUrl}>Download Resume <Download size={17}/></a>
          </div>
          <div className="social-row">
            <a href={portfolio.personal.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
            <a href={portfolio.personal.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orbital orbital-one"/>
          <div className="orbital orbital-two"/>
          <div className="core">
            <BrainCircuit size={68}/>
            <span>AI</span>
          </div>
          <div className="node node-a"><Code2 size={17}/></div>
          <div className="node node-b"><ShieldCheck size={17}/></div>
          <div className="node node-c"><Database size={17}/></div>
          <div className="node node-d"><Network size={17}/></div>
        </div>
      </div>
      <div className="container highlight-grid">
        {[
          ["AI / ML", "Machine Learning • Generative AI", BrainCircuit],
          ["Development", "React.js • FastAPI", Code2],
          ["Data", "Python • SQL • Power BI", Database],
          ["Research", "Cloud • Digital Forensics", BookOpen],
        ].map(([title, text, Icon]) => (
          <div className="highlight-card" key={title}><Icon size={20}/><div><b>{title}</b><span>{text}</span></div></div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return <Section id="About" eyebrow="01 — ABOUT" title="Building with curiosity, learning with purpose.">
    <div className="about-grid">
      <div className="about-copy">
        <p>I am an aspiring AI/ML enthusiast and web developer with hands-on experience in Python, machine learning, natural language processing, and generative AI.</p>
        <p>I am interested in building practical technology solutions that combine artificial intelligence, software development, data analytics, and emerging technologies.</p>
        <p>I enjoy developing full-stack applications, designing interactive dashboards, exploring cybersecurity, and working on research-oriented problems in areas such as digital forensics and cloud computing.</p>
      </div>
      <div className="profile-card">
        <div className="profile-avatar"><UserRound size={42}/></div>
        <div><span>Name</span><b>Sushmitha K</b></div>
        <div><span>Location</span><b>Chennai, India</b></div>
        <div><span>Education</span><b>B.E. Computer Science</b></div>
        <div><span>CGPA</span><b>8.67 / 10</b></div>
      </div>
    </div>
  </Section>;
}

function Skills() {
  return <Section id="Skills" eyebrow="02 — SKILLS" title="Tools I use to turn ideas into systems.">
    <div className="skill-grid">
      {portfolio.skills.map((group) => (
        <div className="skill-card" key={group.title}>
          <div className="skill-icon"><Layers3 size={20}/></div>
          <h3>{group.title}</h3>
          <div className="tag-wrap">{group.items.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
        </div>
      ))}
    </div>
  </Section>;
}

function Experience() {
  return <Section id="Experience" eyebrow="03 — EXPERIENCE" title="Experience that keeps growing.">
    <div className="timeline">
      {portfolio.experience.map((item, index) => (
        <div className="timeline-item" key={item.company}>
          <div className="timeline-dot">{index + 1}</div>
          <div className="experience-card">
            <div className="experience-top">
              <div><span className="muted">{item.company}</span><h3>{item.role}</h3></div>
              <span className={`status ${item.status === "Selected" ? "selected" : ""}`}>{item.status}</span>
            </div>
            {item.duration && <div className="duration">{item.duration}</div>}
            <p>{item.description}</p>
            {item.highlight && <p className="highlight-text">{item.highlight}</p>}
            <div className="tag-wrap">{item.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div>
          </div>
        </div>
      ))}
    </div>
  </Section>;
}

function Projects() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "AI / ML", "Cybersecurity", "Web Development"];
  const projects = useMemo(() => filter === "All" ? portfolio.projects : portfolio.projects.filter(p => p.category.includes(filter)), [filter]);
  return <Section id="Projects" eyebrow="04 — PROJECTS" title="Selected work & practical builds.">
    <div className="filter-row">{filters.map(f => <button key={f} className={filter === f ? "filter active" : "filter"} onClick={() => setFilter(f)}>{f}</button>)}</div>
    <div className="project-grid">
      {projects.map((project, index) => (
        <article className="project-card" key={project.title}>
          <div className="project-number">0{index + 1}</div>
          <div className="project-icon">{index === 0 ? <ShieldCheck/> : <GraduationCap/>}</div>
          <div className="category">{project.category.join("  •  ")}</div>
          <h3>{project.title}</h3>
          <h4>{project.subtitle}</h4>
          <p>{project.description}</p>
          <ul>{project.features.slice(0, 5).map(f => <li key={f}><CheckCircle2 size={15}/>{f}</li>)}</ul>
          <div className="tag-wrap">{project.tech.map(t => <span className="tag" key={t}>{t}</span>)}</div>
          <div className="card-actions">
            <a href={project.github} onClick={(e) => project.github === "#" && e.preventDefault()} className="secondary-btn">GitHub <Github size={16}/></a>
           </div>
        </article>
      ))}
    </div>
  </Section>;
}

function Research() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Digital Forensics", "Cybersecurity", "Cloud Computing"];
  const papers = useMemo(() => filter === "All" ? portfolio.research : portfolio.research.filter(p => p.category.includes(filter)), [filter]);
  return <Section id="Research" eyebrow="05 — RESEARCH" title="Research beyond the code.">
    <div className="filter-row">{filters.map(f => <button key={f} className={filter === f ? "filter active" : "filter"} onClick={() => setFilter(f)}>{f}</button>)}</div>
    <div className="research-grid">
      {papers.map((paper, index) => (
        <article className="research-card" key={paper.title}>
          <div className="research-top"><span className="publication-badge"><BookOpen size={15}/> Research Paper</span><span className="paper-index">0{index + 1}</span></div>
          <div className="category">{paper.category.join("  •  ")}</div>
          <h3>{paper.title}</h3>
          <h4>{paper.subtitle}</h4>
          <div className="venue">{paper.venue}</div>
          <p>{paper.description}</p>
          <div className="research-block"><b>Research Areas</b><div className="tag-wrap">{paper.areas.map(a => <span className="tag" key={a}>{a}</span>)}</div></div>
          <div className="research-block"><b>Contribution</b><p>{paper.contribution}</p></div>
          {paper.results && <div className="results"><b>Reported / Observed Results</b>{paper.results.map(r => <div key={r}><Zap size={14}/>{r}</div>)}</div>}
          <a className="secondary-btn full" href={paper.link} onClick={(e) => paper.link === "#" && e.preventDefault()}>View Paper <ExternalLink size={16}/></a>
        </article>
      ))}
    </div>
  </Section>;
}

function SimpleCards() {
  return <>
    <Section id="Certifications" eyebrow="06 — CERTIFICATIONS" title="Credentials & continuous learning.">
      <div className="cert-grid">{portfolio.certifications.map(([name, org]) => <div className="cert-card" key={name}><div className="cert-icon"><Award/></div><div><span>{org}</span><h3>{name}</h3></div><ArrowUpRight size={18}/></div>)}</div>
    </Section>
    <Section id="Achievements" eyebrow="07 — ACHIEVEMENTS" title="Milestones worth remembering.">
      <div className="achievement-grid">{portfolio.achievements.map((a) => <div className="achievement-card" key={a.title}><div className="achievement-icon">{a.icon === "trophy" ? <Trophy/> : a.icon === "shield" ? <ShieldCheck/> : a.icon === "file" ? <BookOpen/> : <Sparkles/>}</div><span>Achievement</span><h3>{a.title}</h3><p>{a.detail}</p></div>)}</div>
    </Section>
  </>;
}

function Education() {
  return <Section id="Education" eyebrow="08 — EDUCATION" title="Where the foundation is being built.">
    <div className="education-card">
      <div className="education-icon"><GraduationCap size={32}/></div>
      <div><span className="muted">Bachelor of Engineering</span><h3>{portfolio.education.degree}</h3><p>{portfolio.education.institution}</p></div>
      <div className="education-meta"><span>{portfolio.education.duration}</span><b>CGPA {portfolio.education.cgpa}</b></div>
    </div>
  </Section>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); e.currentTarget.reset(); };
  return <Section id="Contact" eyebrow="09 — CONTACT" title="Let's build something together.">
    <div className="contact-grid">
      <div className="contact-copy">
        <p>I'm always interested in learning, building meaningful projects, exploring innovative ideas, and connecting with people working in AI, software development, data, cybersecurity, and emerging technologies.</p>
        <div className="contact-list">
          <a href={`mailto:${portfolio.personal.email}`}><Mail/><span>{portfolio.personal.email}</span></a>
          <a href={portfolio.personal.linkedin} target="_blank" rel="noreferrer"><Linkedin/><span>LinkedIn Profile</span></a>
          <a href={portfolio.personal.github} target="_blank" rel="noreferrer"><Github/><span>GitHub Profile</span></a>
        </div>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <div className="form-row"><input required placeholder="Your name"/><input required type="email" placeholder="Email address"/></div>
        <input required placeholder="Subject"/>
        <textarea required rows="6" placeholder="Your message"/>
        <button className="primary-btn" type="submit">{sent ? "Message Ready ✓" : "Send Message"} <MessageCircle size={17}/></button>
        {sent && <small className="form-success">Thanks! Your message is validated. Connect via email or LinkedIn to send it.</small>}
      </form>
    </div>
  </Section>;
}

function Footer() {
  return <footer><div className="container footer-inner"><div><div className="brand"><span className="brand-mark">SK</span><span>Sushmitha<span className="accent">.</span></span></div><p>AI/ML Enthusiast • Web Developer • Generative AI</p></div><div className="footer-links"><a href={portfolio.personal.linkedin} target="_blank" rel="noreferrer"><Linkedin/></a><a href={portfolio.personal.github} target="_blank" rel="noreferrer"><Github/></a><a href={`mailto:${portfolio.personal.email}`}><Mail/></a></div><span className="copyright">© 2026 Sushmitha K. All rights reserved.</span></div></footer>;
}

export default function App() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const fn = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return <>
    <Navbar/>
    <main>
      <Hero/>
      <About/>
      <Skills/>
      <Experience/>
      <Projects/>
      <Research/>
      <SimpleCards/>
      <Education/>
      <Contact/>
    </main>
    <Footer/>
    {showTop && <button className="top-btn" onClick={() => window.scrollTo({top:0, behavior:"smooth"})}><ChevronDown style={{transform:"rotate(180deg)"}}/></button>}
  </>;
}