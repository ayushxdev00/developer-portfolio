import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, Sparkles, Terminal, X } from 'lucide-react'
import { useState } from 'react'

const projects = [
  { n: '01', title: 'Pocketwise', type: 'FULL-STACK · FINTECH', desc: 'A personal finance dashboard to track spending, set budgets, and turn everyday transactions into clearer decisions.', tags: ['React', 'TypeScript', 'Supabase'], color: 'mint', link: 'https://github.com/ayushxdev00/smart-expense-tracker' },
  { n: '02', title: 'Developer Portfolio', type: 'FRONTEND · PERSONAL BRAND', desc: 'A digital home for selected work, experiments, and the ideas behind how I build.', tags: ['React', 'Vite', 'CSS'], color: 'violet', link: 'https://github.com/ayushxdev00/developer-portfolio' },
  { n: '03', title: 'More in the making', type: 'EXPERIMENTS · OPEN SOURCE', desc: 'A growing collection of practical builds across AI, software engineering, and the web.', tags: ['AI / ML', 'Problem solving', 'Build in public'], color: 'orange', link: 'https://github.com/ayushxdev00' },
]
const skills = ['JavaScript', 'TypeScript', 'React', 'HTML & CSS', 'Node.js', 'Python', 'Git & GitHub', 'SQL', 'Problem Solving', 'AI / ML fundamentals']
function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const close = () => setMenuOpen(false)
  return <div className="site-shell">
    <div className="grain" />
    <header className="topbar wrap">
      <a className="brand" href="#home" onClick={close}><span className="brand-mark">a.</span><span>AYUSH<span className="muted"> / DEV</span></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        {['About', 'Work', 'Skills', 'Contact'].map(x => <a key={x} href={'#'+x.toLowerCase()} onClick={close}>{x}</a>)}
        <a className="nav-cta" href="mailto:hello@ayush.dev">Let's talk <ArrowUpRight size={15}/></a>
      </nav>
    </header>
    <main>
      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR LEARNING & COLLABORATION</div>
          <h1>Building things<br/>for the <span className="serif-accent">curious.</span></h1>
          <p className="hero-intro">Hey, I'm Ayush — a developer in progress, turning ideas into useful, thoughtful digital experiences.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17}/></a><a className="text-link" href="#about">A little about me <ArrowDownRight size={16}/></a></div>
          <div className="hero-meta"><span><span className="meta-line"/> BASED IN INDIA</span><span>CODE · CURIOSITY · CONSISTENCY</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract developer illustration">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
          <div className="art-core"><Terminal size={54} strokeWidth={1.2}/><span>hello_world<span className="blink">_</span></span></div>
          <div className="float-card card-top"><span className="tiny-label">CURRENT FOCUS</span><strong>Full-stack + AI</strong></div>
          <div className="float-card card-bottom"><span className="spark"><Sparkles size={16}/></span><span>Always building<br/><b>what's next.</b></span></div>
          <span className="art-cross cross-a">✳</span><span className="art-cross cross-b">✳</span>
        </div>
        <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
      </section>
      <section className="section wrap about-section" id="about">
        <div className="section-kicker">01 / THE PERSON</div>
        <div className="about-grid"><h2>Curious mind.<br/><span className="serif-accent">Builder's mindset.</span></h2><div className="about-copy"><p>I'm a Computer Science student who enjoys understanding how things work — and then making something with that knowledge.</p><p>I'm exploring the intersection of full-stack development, AI/ML, and core software engineering. I believe the best way to learn is to build, break, improve, and repeat.</p><div className="about-note"><span>✳</span> One meaningful project at a time.</div></div></div>
      </section>
      <section className="section work-section" id="work"><div className="wrap">
        <div className="section-heading"><div><div className="section-kicker">02 / SELECTED BUILDS</div><h2>Things I've <span className="serif-accent">made.</span></h2></div><span className="heading-aside">A work in progress —<br/>by design.</span></div>
        <div className="project-list">{projects.map(p => <a className="project-row" href={p.link} target="_blank" rel="noreferrer" key={p.n}><div className="project-number">{p.n}</div><div className={'project-art '+p.color}><span>{p.n === '01' ? '◒' : p.n === '02' ? '⌘' : '✳'}</span></div><div className="project-info"><div className="project-type">{p.type}</div><h3>{p.title}</h3><p>{p.desc}</p><div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div></div><div className="project-arrow"><ArrowUpRight/></div></a>)}</div>
      </div></section>
      <section className="section wrap skills-section" id="skills"><div className="section-kicker">03 / THE TOOLKIT</div><div className="skills-grid"><h2>Tools I use<br/>to <span className="serif-accent">make things.</span></h2><div className="skill-content"><p className="skill-lead">A growing toolkit. I care more about understanding the fundamentals than collecting logos.</p><div className="skill-cloud">{skills.map(s => <span key={s}>{s}<i>↗</i></span>)}</div></div></div></section>
      <section className="contact-section" id="contact"><div className="wrap contact-inner"><div className="section-kicker">04 / YOUR TURN</div><p className="contact-overline">HAVE AN IDEA, OPPORTUNITY, OR JUST WANT TO SAY HI?</p><h2>Let's make<br/><span className="serif-accent">something matter.</span></h2><a className="contact-button" href="mailto:hello@ayush.dev">Get in touch <ArrowUpRight/></a><div className="socials"><a href="https://github.com/ayushxdev00" target="_blank" rel="noreferrer"><Github/> GitHub</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn</a><a href="mailto:hello@ayush.dev"><Mail/> Email</a></div></div></section>
    </main>
    <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-mark">a.</span><span>AYUSH<span className="muted"> / DEV</span></span></a><span>DESIGNED & BUILT WITH CURIOSITY © 2026</span><a href="#home">BACK TO TOP ↑</a></footer>
  </div>
}
export default App