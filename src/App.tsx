import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUp, Code2, Mail, Menu, Moon, Pause, Play, Sun, X } from 'lucide-react'
import { experience, projects, skills } from './data'
import './styles.css'

const year = new Date().getFullYear()
const nav = [['Home', 'home'], ['About', 'about'], ['Projects', 'projects'], ['Skills', 'skills'], ['Experience', 'experience'], ['Education', 'education'], ['Contact', 'contact']]

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={reduced ? false : { y: 12 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .35, delay }}>{children}</motion.div>
}

function Heading({ number, title, description }: { number: string; title: string; description?: string }) {
  return <Reveal className="section-heading"><span className="eyebrow">{number}</span><h2>{title}</h2>{description && <p>{description}</p>}</Reveal>
}

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  return <Reveal className="project-card-wrap" delay={index * .04}>
    <article className="project-card">
      <div className={`project-image project-image-${index + 1}`}>
        <img src={project.image} alt={project.imageAlt} width="1200" height="750" loading="lazy" decoding="async" />
        <span className="project-number">0{index + 1} / 03</span>
      </div>
      <div className="project-content">
        <span className="project-kicker">{project.role} · {project.period}</span>
        <h3>{project.title}</h3>
        <p>{project.detail}</p>
        <div className="tags">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
        {'details' in project && project.details && <details className="project-details">
          <summary>Project details</summary>
          <div className="project-details-body">
            <h4>Problem and solution</h4><p>{project.details.problem} {project.details.solution}</p>
            <h4>Architecture</h4><p>{project.details.architecture}</p>
            <h4>My contribution</h4><p>{project.details.contribution}</p>
            <h4>Testing and deployment</h4><p>{project.details.verification}</p>
            <div className="project-gallery">{project.details.gallery.map((image, i) => <img key={image} src={image} alt={`${project.title} ${i === 0 ? 'measure marking' : 'practice review'} interface`} width="1200" height="750" loading="lazy" decoding="async" />)}</div>
          </div>
        </details>}
        <div className="project-links"><a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUp className="diagonal" size={17} /></a>{project.github && <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}><Code2 size={19} /></a>}</div>
      </div>
    </article>
  </Reveal>
}

function App() {
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()

  const toggleTheme = () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    localStorage.setItem('portfolio-theme', next)
  }
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 12)
    scroll(); window.addEventListener('scroll', scroll, { passive: true })
    const observer = new IntersectionObserver(entries => entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio).forEach(e => setActive(e.target.id)), { rootMargin: '-25% 0px -60% 0px' })
    nav.forEach(([, id]) => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => { window.removeEventListener('scroll', scroll); observer.disconnect() }
  }, [])
  useEffect(() => { const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false) }; window.addEventListener('keydown', esc); return () => window.removeEventListener('keydown', esc) }, [])
  const enter = (delay: number) => ({ initial: reduced ? false : { y: 14 }, animate: { y: 0 }, transition: { duration: .4, delay } })

  return <>
    <motion.header className={`navbar ${scrolled ? 'scrolled' : ''}`} initial={reduced ? false : { y: -12 }} animate={{ y: 0 }} transition={{ duration: .4 }}>
      <div className="container nav-inner">
        <a href="#home" className="brand" onClick={() => setMenu(false)} aria-label="Ankit Joshi, home"><strong>AJ<span>.</span></strong><span>Ankit Joshi</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">{nav.map(([label, id]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined}>{label}</a>)}</nav>
        <div className="nav-actions"><button className="icon-button theme-toggle" onClick={toggleTheme} aria-label="Toggle color theme"><Moon className="moon-icon" size={19} /><Sun className="sun-icon" size={19} /></button><button className="icon-button mobile-toggle" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? 'Close navigation menu' : 'Open navigation menu'}>{menu ? <X size={22} /> : <Menu size={22} />}</button></div>
      </div>
      <AnimatePresence>{menu && <motion.nav id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation" initial={reduced ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>{nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}<ArrowRight size={16} /></a>)}</motion.nav>}</AnimatePresence>
    </motion.header>
    <main>
      <section id="home" className="hero"><div className="container hero-grid">
        <div className="hero-copy"><motion.p className="hero-greeting" {...enter(.06)}><span />Hello, I'm</motion.p><motion.h1 {...enter(.12)}>Ankit <span>Joshi</span><i>.</i></motion.h1><motion.p className="hero-headline" {...enter(.18)}>Software development <span>&</span><br />AI engineering</motion.p><motion.p className="hero-description" {...enter(.24)}>I build software and explore how AI can solve real-world problems.</motion.p><motion.div className="hero-actions" {...enter(.3)}><a className="button button-primary" href="#projects">View Projects <ArrowRight size={18} /></a><a className="button button-outline" href="#contact">Contact Me <ArrowDown size={18} /></a></motion.div><motion.div className="hero-footnote" {...enter(.36)}><span />Computer science student at UL Lafayette</motion.div></div>
        <motion.div className="hero-visual" initial={reduced ? false : { x: 16 }} animate={{ x: 0 }} transition={{ duration: .5, delay: .2 }}><div className={`visual-orbit orbit-one ${paused ? 'paused' : ''}`} /><div className={`visual-orbit orbit-two ${paused ? 'paused' : ''}`} /><div className="visual-card portrait-card"><img src="/images/ankit-joshi-960.webp" srcSet="/images/ankit-joshi-480.webp 480w, /images/ankit-joshi-960.webp 960w, /images/ankit-joshi-1122.webp 1122w" sizes="(max-width: 800px) 390px, 470px" width="1122" height="1402" alt="Portrait of Ankit Joshi" fetchPriority="high" /><span className="portrait-caption">ANKIT JOSHI · SOFTWARE & AI</span></div><div className={`visual-float float-one ${paused ? 'paused' : ''}`}>const curiosity = true;</div><div className={`visual-float float-two ${paused ? 'paused' : ''}`}><span />open to opportunities</div></motion.div>
      </div><button className="animation-control" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play decorative animation' : 'Pause decorative animation'}>{paused ? <Play size={14} /> : <Pause size={14} />} {paused ? 'Play motion' : 'Pause motion'}</button><a href="#about" className="scroll-cue">Scroll to explore <ArrowDown size={15} /></a></section>
      <section id="about" className="section about-section"><div className="container about-grid"><Heading number="01 / About" title="Curious by nature. Focused on building." /><Reveal className="about-copy"><p>I'm a computer science student at the University of Louisiana at Lafayette, concentrating in cloud computing. My work spans full-stack development, AI-powered applications, and practical tools that solve real problems.</p><p>I enjoy turning complex ideas into useful software, learning from teammates, and contributing to thoughtful engineering work.</p><a href="#experience" className="text-link">More about my experience <ArrowRight size={18} /></a></Reveal></div></section>
      <section id="projects" className="section projects-section"><div className="container"><Heading number="02 / Selected work" title="Projects worth exploring" description="Ideas shaped into working applications, from study tools to interactive experiences." /><div className="projects-grid">{projects.map((project, i) => <ProjectCard key={project.title} project={project} index={i} />)}</div></div></section>
      <section id="skills" className="section skills-section"><div className="container"><Heading number="03 / Toolkit" title="Skills & technologies" description="Tools I've used across coursework, research, and projects." /><div className="skills-grid">{skills.map(([title, ...items], i) => <Reveal className="skill-group" key={title} delay={i * .02}><span className="skill-index">0{i + 1}</span><h3>{title}</h3><div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div></Reveal>)}</div></div></section>
      <section id="experience" className="section experience-section"><div className="container"><Heading number="04 / Journey" title="Experience" description="Building, researching, mentoring, and contributing." /><div className="timeline">{experience.map((item, i) => <Reveal className="timeline-item" key={item.title} delay={i * .03}><div className="timeline-date">{item.date}</div><div className="timeline-content"><span className="timeline-marker" /><span className="timeline-type">{item.type}</span><h3>{item.title}</h3><div className="timeline-org">{item.org}</div><p>{item.detail}</p></div></Reveal>)}</div></div></section>
      <section id="education" className="section education-section"><div className="container education-grid"><Heading number="05 / Education" title="A strong foundation for what comes next." /><Reveal className="education-card"><div className="education-logo"><img src="/ull-lafayette-logo.svg" width="180" height="159" alt="University of Louisiana at Lafayette official logo" loading="lazy" /></div><div><span>University of Louisiana at Lafayette</span><h3>B.S. in Computer Science</h3><p>Cloud Computing Concentration</p><small>President's List · Spring 2024–Fall 2026</small></div></Reveal></div></section>
      <section id="contact" className="section contact-section"><div className="container contact-inner"><Reveal><span className="eyebrow">06 / Contact</span><h2>Let's build something<br /><em>meaningful.</em></h2><p>I'm interested in software development and AI engineering opportunities. Let's connect.</p><div className="contact-actions"><a className="button button-light" href="https://github.com/theankitjoshi12345" target="_blank" rel="noreferrer">GitHub <Code2 size={18} /></a><a className="button button-ghost" href="mailto:theankitjoshi12345@gmail.com">Get in touch <Mail size={18} /></a></div></Reveal></div></section>
    </main>
    <footer className="footer"><div className="container footer-inner"><a href="#home" className="footer-brand">Ankit Joshi<span>.</span></a><p>© {year} Ankit Joshi. Built with care.</p><a href="#home">Back to top <ArrowUp size={17} /></a></div></footer>
  </>
}

export default App
