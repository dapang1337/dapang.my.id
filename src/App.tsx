import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const stackImages = [
  'https://storage.dapang.my.id/IMG_4624.JPG.jpeg',
  'https://storage.dapang.my.id/IMG_4625.JPG.jpeg',
  'https://storage.dapang.my.id/IMG_4626.JPG.jpeg',
  'https://storage.dapang.my.id/IMG_4628.JPG.jpeg',
  'https://storage.dapang.my.id/IMG_4631.JPG.jpeg',
]

// TODO: ganti semua link di bawah dengan profil aslimu.
const links = {
  linkedin: 'https://www.linkedin.com/in/daffa-nauval',
  github: 'https://github.com/USERNAME',
  hackthebox: 'https://app.hackthebox.com/profile/ID',
  tryhackme: 'https://tryhackme.com/p/USERNAME',
}

const interests = [
  'Web development',
  'Systems & networking',
  'Application security',
  'Penetration testing & red teaming',
  'Automation & tooling',

]

const skills = {
  'Build': ['JavaScript', 'PHP', 'React.js', 'Laravel', 'HTML & CSS', 'Bootstrap', 'REST API', 'MySQL'],
  'Systems & Tools': ['Linux', 'Kali Linux', 'Git & GitHub', 'Postman', 'Visual Studio Code'],
  'Security': ['OWASP ZAP', 'Burp Suite', 'Nmap', 'Wireshark','Dirb','Dirsearch','Sqlmap'],
}

const projects = [
  ['Stok Gudang Djohartex', 'Stock management, incoming goods, production, and machine efficiency in one web application.'],
  ['Arsip PPSM Magelang', 'A digital archive for community photos, videos, articles, and publications.'],
  ['Sakopi Reservation System', 'A reservation application with Midtrans digital payment integration.'],
  ['Website Security Analysis', 'PTES-based research into website security, including SQL injection identification and handling.'],
]

// [judul, deskripsi] — ganti bagian [ ... ] dengan tulisan nyatamu, atau hapus item yang belum ada.
const writeups = [
  ['[Title: a project or build log]', 'What you built, what went wrong, and what you would do differently.'],
  ['[Title: a CTF or lab write-up]', 'How the challenge worked, how you solved it, and the one lesson that stuck.'],
  ['[Title: your PTES research, sanitized]', 'The flow from recon to reporting, with sensitive details removed.'],
]

const experience = [
  ['Fullstack Developer Intern', 'PT Mekar Armada Jaya · Magelang · Maganghub', 'Building web applications end to end on request from internal users, from gathering requirements to deployment. Mainly responsible for the employee assessment system and the company web profile, and contributing to a fiber workboard integrated with SAP and an internship portal for students. '],
  ['Web Developer Intern', 'Djohartex', 'Built interfaces for a web-based stock and production management application with Laravel and Bootstrap.'],
  ['Assistant Lecturer', 'Information Security Practicum · UAD', 'Supported practical sessions covering CTF, SSH brute-force, Nmap, and Wireshark with Kali Linux. '],
  ['Coordinator of Musicians', 'UKM Seni Musik · UAD', 'Coordinated members, activities, and technical needs across the university music community.'],
]

const certifications = [
  ['[Add a certification or course]', 'Issuer and year. Remove this section if you have none yet.'],
]

function PhotoStack() {
  const [cards, setCards] = useState(stackImages)
  const [dragX, setDragX] = useState(0)
  const dragStart = useRef<number | null>(null)

  const cycleCards = () => setCards((current) => [...current.slice(1), current[0]])

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    dragStart.current = event.clientX
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStart.current !== null) setDragX(event.clientX - dragStart.current)
  }

  const handlePointerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStart.current === null) return
    const distance = event.clientX - dragStart.current
    dragStart.current = null
    setDragX(0)
    if (Math.abs(distance) > 50) cycleCards()
  }

  return (
    <div className="photo-stack" aria-label="Photo stack">
      {cards.map((src, index) => (
        <button
          className={`photo-card photo-card-${index}`}
          key={src}
          type="button"
          onClick={index === 0 && dragX === 0 ? cycleCards : undefined}
          onPointerDown={index === 0 ? handlePointerDown : undefined}
          onPointerMove={index === 0 ? handlePointerMove : undefined}
          onPointerUp={index === 0 ? handlePointerUp : undefined}
          onPointerCancel={index === 0 ? handlePointerUp : undefined}
          aria-label={index === 0 ? 'Drag or click to show next photo' : `Photo ${index + 1}`}
          style={index === 0 ? {
            transform: `translate(calc(-50% + ${dragX}px), -50%) rotate(${dragX * 0.04}deg)`,
          } : undefined}
        >
          <img src={src} alt="" draggable="false" />
        </button>
      ))}
    </div>
  )
}

function NotFound() {
  return (
    <div className="site-shell not-found-page">
      <header className="nav-wrap">
        <a className="wordmark" href="/" aria-label="Daffa Pratama home">DP<span>.</span></a>
        <a className="nav-link" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
      </header>
      <main className="not-found-content" aria-labelledby="not-found-title">
        <p className="hero-kicker">Signal lost · 404</p>
        <h1 id="not-found-title">This page<br /><em>doesn’t exist.</em></h1>
        <p className="hero-intro">The route you’re looking for may have moved, or it was never here in the first place.</p>
        <a className="button button-dark" href="/">Back to home <ArrowUpRight size={16} /></a>
        <div className="not-found-mark" aria-hidden="true">404<span>.</span></div>
      </main>
    </div>
  )
}

function Reveal({ children, side = 'left', className = '' }: { children: React.ReactNode; side?: 'left' | 'right'; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add('is-visible')
        observer.unobserve(element)
      }
    }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <div ref={ref} className={`reveal reveal-${side} ${className}`}>{children}</div>
}

function App() {
  if (window.location.pathname !== '/') return <NotFound />

  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <a className="wordmark" href="#top" aria-label="Daffa Pratama home">DP<span></span></a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
          <span className="sr-only">{menuOpen ? 'Close navigation' : 'Open navigation'}</span>
        </button>
        <nav id="site-nav" className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#writeups" onClick={closeMenu}>Write-ups</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="nav-link" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
      </header>

      <main id="top">
        <section className="hero section-pad" aria-labelledby="hero-title">
          <Reveal side="left" className="hero-copy">
            <p className="hero-kicker">Informatics Graduate · Yogyakarta</p>
            <h1 id="hero-title">Just an IT guy<br /><em>and <br></br>a Generalist.</em></h1>
            <p className="hero-intro">Hi! I’m Daffa Nauval Hadi Pratama, a regular guy who’s interest about pretty much everything in IT. 
              I enjoy building apps, exploring systems, and learning how things work and break.
              I’m particularly interested in red teaming, exploring vulnerabilities, and understanding how systems can be tested and secured.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">See my work <ArrowUpRight size={16} /></a>
              <a className="text-link" href={links.linkedin} target="_blank" rel="noreferrer">Let’s connect <ArrowUpRight size={15} /></a>
            </div>
          </Reveal>
          <Reveal side="right" className="hero-art">
            <PhotoStack />
          </Reveal>
        </section>

        <section className="statement section-pad" id="about" aria-labelledby="about-title">
          <div className="section-label">About</div>
          <Reveal side="left" className="statement-content">
            <h2 id="about-title">A little about me.<br /></h2>
            <div className="statement-body">
              <p>I studied Informatics at Universitas Ahmad Dahlan. Since then I’ve built web apps, wired up REST APIs and payments, and spent time in Linux and networking</p>
              <p>Security ties it together: I run PTES-based penetration tests, play CTFs, and assist in the university’s information security practicum. Outside of tech, I play music.</p>
            </div>
          </Reveal>
        </section>

        <section className="split-section section-pad" id="skills" aria-labelledby="skills-title">
          <div className="section-label"><span id="skills-title">Skills</span></div>
          <Reveal side="right" className="skills-layout">
            <div className="interest-block">
              <p className="small-heading">Areas of interest</p>
              <ul className="interest-list">
                {interests.map((interest) => <li key={interest}>{interest}</li>)}
              </ul>
            </div>
            <div className="skill-columns">
              {Object.entries(skills).map(([group, items]) => (
                <div className="skill-group" key={group}>
                  <h3>{group}</h3>
                  <ul>{items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="work-section section-pad" id="work" aria-labelledby="work-title">
          <div className="section-label"><span id="work-title">Selected work</span></div>
          <Reveal side="left" className="project-list">
            {projects.map(([title, description], index) => (
              <article className="project-row" key={title}>
                <span className="project-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </Reveal>
        </section>

        {/* <section className="work-section section-pad" id="writeups" aria-labelledby="writeups-title">
          <div className="section-label">
            <span id="writeups-title">Write-ups</span>
            <a href={links.hackthebox} target="_blank" rel="noreferrer">HackTheBox</a>
            <a href={links.tryhackme} target="_blank" rel="noreferrer">TryHackMe</a>
            <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
          <div className="project-list">
            {writeups.map(([title, description], index) => (
              <article className="project-row" key={title}>
                <span className="project-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section> */}

        <section className="experience-section section-pad" aria-labelledby="experience-title">
          <div className="section-label"><span id="experience-title">Experience</span></div>
          <Reveal side="right" className="experience-list">
            {experience.map(([role, place, description]) => (
              <article className="experience-row" key={`${role}-${place}`}>
                <div><h3>{role}</h3><p>{place}</p></div>
                <p>{description}</p>
              </article>
            ))}
          </Reveal>
        </section>

        {/* <section className="experience-section section-pad" aria-labelledby="cert-title">
          <div className="section-label"><span id="cert-title">Certifications</span></div>
          <div className="experience-list">
            {certifications.map(([name, note]) => (
              <article className="experience-row" key={name}>
                <div><h3>{name}</h3></div>
                <p>{note}</p>
              </article>
            ))}
          </div>
        </section> */}

        <section className="contact-section section-pad" id="contact" aria-labelledby="contact-title">
          <Reveal side="left">
            <p className="hero-kicker">Open to good problems</p>
            <h2 id="contact-title">Let’s make something<br /><em>worth keeping.</em></h2>
            <a className="contact-link" href={links.linkedin} target="_blank" rel="noreferrer">Start a conversation <ArrowUpRight size={20} /></a>
          </Reveal>
        </section>
      </main>

      <footer className="footer section-pad">
        <span>© {new Date().getFullYear()} Daffa Nauval Hadi Pratama</span>
        <a href="https://www.instagram.com/daffa.hxr" target="_blank" rel="noreferrer">Instagram · @daffa.hxr</a>
        </footer>
    </div>
  )
}

export default App