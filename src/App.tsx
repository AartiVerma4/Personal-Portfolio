import { useState, useEffect, useRef } from 'react'
import aartiImage from './aarti.jpg'

// ─── Data ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = ['About', 'Skills', 'Projects', 'Contact']

const SKILLS = {
  Frontend: [
    { name: 'React.js', level: 90 },
    { name: 'TypeScript', level: 72 },
    { name: 'HTML & CSS', level: 92 },
    { name: 'Tailwind CSS', level: 85 },
  ],
  Backend: [
    { name: 'Node.js', level: 87 },
    { name: 'Express.js', level: 85 },
    { name: 'REST APIs', level: 90 },
    { name: 'JWT & Auth', level: 78 },
  ],
  Database: [
    { name: 'MongoDB', level: 84 },
    { name: 'MySQL', level: 68 },
  ],
  Tools: [
    { name: 'Git & GitHub', level: 88 },
    { name: 'Postman', level: 85 },
    { name: 'VS Code', level: 95 },
  ],
}

const PROJECTS = [
  {
    title: 'CollabSpace',
    description:
      'A real-time collaborative SaaS platform featuring team workspace hubs, interactive task boards, documents, and real-time synchronization.',
    tags: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
    color: 'cyan',
    github: 'https://github.com/AartiVerma4',
    live: '#',
    year: '2026',
  },
  {
    title: 'ServiceHub',
    description:
      'A local service discovery and booking platform connecting customers with service professionals. Features service listings, scheduling, and ratings.',
    tags: ['React', 'Express', 'Node.js', 'MongoDB'],
    color: 'violet',
    github: 'https://github.com/AartiVerma4',
    live: '#',
    year: '2025',
  },
  {
    title: 'Personal Portfolio',
    description:
      'A premium developer portfolio designed to showcase my skills, projects, and credentials. Fully responsive with glassmorphic elements and clean typography.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    color: 'rose',
    github: 'https://github.com/AartiVerma4',
    live: '#',
    year: '2026',
  },
]

const STATS = [
  { value: '3', label: 'Featured Projects' },
  { value: '1', label: 'Summer Internship' },
  { value: '8+', label: 'Technologies' },
  { value: '5th', label: 'Year IT Student' },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

function useScrollSpy() {
  const [active, setActive] = useState('hero')
  useEffect(() => {
    const handler = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'contact']
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])
  return active
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function GlowOrb({ className, color }: { className: string; color: string }) {
  return (
    <div
      className={`absolute rounded-full pointer-events-none ${className}`}
      style={{ filter: 'blur(80px)', background: color }}
    />
  )
}

function SkillBar({ name, level }: { name: string; level: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="group">
      <div className="flex justify-between mb-2">
        <span style={{ fontFamily: 'Inter, sans-serif' }} className="text-sm font-medium text-[#f0f0ff]/80 group-hover:text-[#f0f0ff] transition-colors">
          {name}
        </span>
        <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-xs text-[#8888aa]">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: animated ? `${level}%` : '0%',
            background: 'linear-gradient(90deg, #00d4ff, #a855f7)',
          }}
        />
      </div>
    </div>
  )
}

function ProjectCard({ project }: { project: (typeof PROJECTS)[0] }) {
  const colorMap = {
    cyan: { glow: 'rgba(0,212,255,0.12)', badge: 'rgba(0,212,255,0.15)', text: '#00d4ff', border: 'rgba(0,212,255,0.25)' },
    violet: { glow: 'rgba(168,85,247,0.12)', badge: 'rgba(168,85,247,0.15)', text: '#a855f7', border: 'rgba(168,85,247,0.25)' },
    rose: { glow: 'rgba(244,63,94,0.12)', badge: 'rgba(244,63,94,0.15)', text: '#f43f5e', border: 'rgba(244,63,94,0.25)' },
  }
  const c = colorMap[project.color as keyof typeof colorMap]

  return (
    <div
      className="relative rounded-2xl p-6 group hover:-translate-y-1 transition-all duration-300"
      style={{
        background: 'linear-gradient(135deg, #0f0f1a 0%, #13131f 100%)',
        border: `1px solid ${c.border}`,
        boxShadow: `0 0 40px ${c.glow}`,
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", color: c.text }} className="text-xs font-medium tracking-widest uppercase opacity-70">
            {project.year}
          </span>
          <h3 style={{ fontFamily: "'Outfit', sans-serif", color: c.text }} className="text-xl font-700 mt-1">
            {project.title}
          </h3>
        </div>
        <div className="flex gap-2">
          <a
            href={project.github}
            className="p-2 rounded-lg transition-all hover:scale-110"
            style={{ background: 'rgba(255,255,255,0.05)', color: '#8888aa' }}
            aria-label="GitHub"
          >
            <GitHubIcon />
          </a>
          <a
            href={project.live}
            className="p-2 rounded-lg transition-all hover:scale-110"
            style={{ background: c.badge, color: c.text }}
            aria-label="Live demo"
          >
            <ExternalIcon />
          </a>
        </div>
      </div>

      <p className="text-sm leading-relaxed mb-5" style={{ color: '#8888aa' }}>
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {project.tags.map(tag => (
          <span
            key={tag}
            style={{ fontFamily: "'JetBrains Mono', monospace", background: c.badge, color: c.text }}
            className="text-xs px-2.5 py-1 rounded-full font-medium"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function App() {
  const active = useScrollSpy()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [activeSkillTab, setActiveSkillTab] = useState('Frontend')

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`)
    const body = encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`)
    window.location.href = `mailto:aartiverma1404@gmail.com?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <div style={{ background: '#08080f', minHeight: '100vh', color: '#f0f0ff', fontFamily: 'Inter, sans-serif' }}>

      {/* ── Navbar ─────────────────────────────────────── */}
      <header
        className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(8,8,15,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#hero" style={{ fontFamily: "'Outfit', sans-serif" }} className="text-xl font-700 tracking-tight">
            <span style={{ color: '#00d4ff' }}>&lt;</span>
            Dev
            <span style={{ color: '#a855f7' }}>Portfolio</span>
            <span style={{ color: '#00d4ff' }}>/&gt;</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(link => {
              const id = link.toLowerCase()
              return (
                <a
                  key={link}
                  href={`#${id}`}
                  className="px-4 py-2 text-sm rounded-lg transition-all duration-200"
                  style={{
                    color: active === id ? '#00d4ff' : '#8888aa',
                    background: active === id ? 'rgba(0,212,255,0.08)' : 'transparent',
                    fontWeight: active === id ? 500 : 400,
                  }}
                >
                  {link}
                </a>
              )
            })}
            <a
              href="#contact"
              className="ml-3 px-5 py-2 rounded-lg text-sm font-600 transition-all hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
                color: '#08080f',
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              Hire Me
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg"
            style={{ color: '#8888aa' }}
            onClick={() => setMenuOpen(m => !m)}
            aria-label="Toggle menu"
          >
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen
                ? <><line x1="4" y1="4" x2="20" y2="20" /><line x1="20" y1="4" x2="4" y2="20" /></>
                : <><line x1="3" y1="7" x2="21" y2="7" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="17" x2="21" y2="17" /></>
              }
            </svg>
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div
            className="md:hidden px-6 pb-6 flex flex-col gap-2"
            style={{ background: 'rgba(8,8,15,0.97)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
          >
            {NAV_LINKS.map(link => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-lg text-sm transition-all"
                style={{
                  color: active === link.toLowerCase() ? '#00d4ff' : '#8888aa',
                  background: active === link.toLowerCase() ? 'rgba(0,212,255,0.08)' : 'transparent',
                }}
              >
                {link}
              </a>
            ))}
            <div className="h-px bg-white/5 my-2" />
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 rounded-xl text-center text-sm font-600 transition-all"
              style={{
                background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
                color: '#08080f',
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              Hire Me
            </a>
            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              download="Aarti_Verma_Resume.pdf"
              className="px-4 py-3 rounded-xl text-center text-sm font-600 transition-all"
              style={{
                background: 'rgba(168,85,247,0.1)',
                border: '1px solid rgba(168,85,247,0.3)',
                color: '#a855f7',
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              Download CV
            </a>
          </div>
        )}
      </header>

      {/* ── Hero ───────────────────────────────────────── */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ paddingTop: '4rem' }}
      >
        {/* Background glows */}
        <GlowOrb className="w-[600px] h-[600px] -top-40 -left-40 opacity-20" color="#00d4ff" />
        <GlowOrb className="w-[500px] h-[500px] -bottom-20 -right-20 opacity-20" color="#a855f7" />

        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          {/* Availability badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm"
            style={{ background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.2)', color: '#00d4ff', fontFamily: "'JetBrains Mono', monospace" }}
          >
            <span className="w-2 h-2 rounded-full bg-[#00d4ff] animate-pulse" />
            Available for internships & freelance
          </div>

          {/* Main heading */}
          <h1
            className="text-5xl sm:text-7xl font-800 leading-[1.05] mb-6"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Hi, I&apos;m{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #00d4ff 0%, #a855f7 60%, #f43f5e 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Aarti Verma
            </span>
          </h1>

          <p
            className="text-2xl sm:text-3xl font-400 mb-4"
            style={{ fontFamily: "'Outfit', sans-serif", color: '#8888aa' }}
          >
            IT Student &amp;{' '}
            <span style={{ color: '#f0f0ff', fontWeight: 600 }}>MERN Stack Developer</span>
          </p>

          <p className="max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mb-10" style={{ color: '#8888aa' }}>
            I build scalable full-stack web applications with React, Node.js, Express &amp; MongoDB.
            Passionate about clean code, intuitive UX, and solving real-world problems.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 justify-center mb-16">
            <a
              href="#projects"
              className="px-8 py-3.5 rounded-xl font-600 text-sm transition-all hover:scale-105 hover:shadow-lg"
              style={{
                background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
                color: '#08080f',
                fontFamily: "'Outfit', sans-serif",
                boxShadow: '0 0 30px rgba(0,212,255,0.25)',
              }}
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-xl font-600 text-sm transition-all hover:scale-105"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.12)',
                color: '#f0f0ff',
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              Get in Touch
            </a>
            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              download="Aarti_Verma_Resume.pdf"
              className="px-8 py-3.5 rounded-xl font-600 text-sm transition-all hover:scale-105"
              style={{
                background: 'rgba(168,85,247,0.1)',
                border: '1px solid rgba(168,85,247,0.3)',
                color: '#a855f7',
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              Download CV
            </a>
          </div>

          {/* Tech stack badges */}
          <div className="flex flex-wrap gap-3 justify-center">
            {['MongoDB', 'Express.js', 'React.js', 'Node.js', 'TypeScript', 'Tailwind CSS'].map((tech, i) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg text-xs font-medium"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: i % 3 === 0 ? '#00d4ff' : i % 3 === 1 ? '#a855f7' : '#8888aa',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#8888aa', letterSpacing: '0.15em' }}>SCROLL</span>
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-[#8888aa]" />
        </div>
      </section>

      {/* ── About ──────────────────────────────────────── */}
      <section id="about" className="py-32 relative overflow-hidden">
        <GlowOrb className="w-[400px] h-[400px] top-0 right-0 opacity-10" color="#a855f7" />

        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel label="About Me" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-12">
            {/* Image placeholder */}
            <div className="relative flex justify-center lg:justify-start">
              <div className="relative">
                <div
                  className="w-72 h-72 sm:w-80 sm:h-80 rounded-2xl overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(168,85,247,0.15))',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <img
                    src={aartiImage}
                    alt="Aarti Verma"
                    className="w-full h-full object-cover opacity-90"
                  />
                  {/* Overlay gradient */}
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(168,85,247,0.15))' }}
                  />
                </div>

                {/* Floating badge */}
                <div
                  className="absolute -bottom-5 -right-5 px-4 py-3 rounded-xl"
                  style={{
                    background: '#0f0f1a',
                    border: '1px solid rgba(0,212,255,0.3)',
                    boxShadow: '0 0 30px rgba(0,212,255,0.1)',
                  }}
                >
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#00d4ff' }}>const dev = &#123;</p>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#8888aa' }}>  stack: &apos;MERN&apos;,</p>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#8888aa' }}>  status: &apos;learning&apos;</p>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#00d4ff' }}>&#125;</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <h2 style={{ fontFamily: "'Outfit', sans-serif" }} className="text-3xl sm:text-4xl font-700 mb-6 leading-tight">
                Building the web,{' '}
                <span style={{ color: '#00d4ff' }}>one commit</span>{' '}
                at a time
              </h2>

              <div className="space-y-4 text-base leading-relaxed" style={{ color: '#8888aa' }}>
                <p>
                  I&apos;m a 5th-year IT student at International Institute of Professional Studies - DAVV Indore with a deep passion for full-stack web development.
                  During my IIPS summer internship in 2025, I focused on building highly responsive and pixel-perfect frontend web pages.
                </p>
                <p>
                  My journey started with simple HTML pages and evolved into building robust, MERN-stack web applications.
                  I love turning ideas into functional products and believe great software is both technically solid and genuinely enjoyable to use.
                </p>
                <p>
                  Outside of coding, I contribute to open-source projects, write technical blog posts,
                  and stay up to date with the latest in web technology.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
                {STATS.map(stat => (
                  <div
                    key={stat.label}
                    className="p-4 rounded-xl text-center"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.07)',
                    }}
                  >
                    <p style={{ fontFamily: "'Outfit', sans-serif", color: '#00d4ff' }} className="text-2xl font-800">
                      {stat.value}
                    </p>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: '#8888aa' }} className="mt-1 leading-tight">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Skills ─────────────────────────────────────── */}
      <section id="skills" className="py-32 relative overflow-hidden">
        <GlowOrb className="w-[350px] h-[350px] bottom-0 left-0 opacity-10" color="#00d4ff" />

        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel label="Skills" />
          <h2 style={{ fontFamily: "'Outfit', sans-serif" }} className="text-3xl sm:text-4xl font-700 mt-4 mb-10">
            My Technical Toolkit
          </h2>

          {/* Tab switcher */}
          <div className="flex flex-wrap gap-2 mb-10">
            {Object.keys(SKILLS).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveSkillTab(tab)}
                className="px-5 py-2.5 rounded-xl text-sm font-500 transition-all"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  background: activeSkillTab === tab ? 'linear-gradient(135deg, #00d4ff, #a855f7)' : 'rgba(255,255,255,0.04)',
                  color: activeSkillTab === tab ? '#08080f' : '#8888aa',
                  border: activeSkillTab === tab ? 'none' : '1px solid rgba(255,255,255,0.07)',
                  fontWeight: activeSkillTab === tab ? 600 : 400,
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          <div
            className="rounded-2xl p-8"
            style={{
              background: 'linear-gradient(135deg, #0f0f1a 0%, #13131f 100%)',
              border: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SKILLS[activeSkillTab as keyof typeof SKILLS].map(skill => (
                <SkillBar key={skill.name} {...skill} />
              ))}
            </div>
          </div>

          {/* Additional tech pills */}
          <div className="mt-12">
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: '#8888aa', letterSpacing: '0.1em' }} className="mb-4 uppercase">
              Also familiar with
            </p>
            <div className="flex flex-wrap gap-2">
              {['Docker', 'Figma', 'GitHub Actions', 'Git', 'GitHub', 'VS Code', 'Jira', 'Canva'].map(tech => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg text-xs"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    color: '#8888aa',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Projects ───────────────────────────────────── */}
      <section id="projects" className="py-32 relative overflow-hidden">
        <GlowOrb className="w-[400px] h-[400px] top-1/2 right-0 -translate-y-1/2 opacity-10" color="#a855f7" />

        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel label="Projects" />
          <div className="flex flex-wrap items-end justify-between gap-4 mt-4 mb-12">
            <h2 style={{ fontFamily: "'Outfit', sans-serif" }} className="text-3xl sm:text-4xl font-700">
              Things I&apos;ve Built
            </h2>
            <a
              href="#"
              className="text-sm transition-colors hover:text-[#00d4ff]"
              style={{ color: '#8888aa', fontFamily: "'JetBrains Mono', monospace" }}
            >
              View all on GitHub →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map(project => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ────────────────────────────────────── */}
      <section id="contact" className="py-32 relative overflow-hidden">
        <GlowOrb className="w-[500px] h-[500px] top-0 left-1/2 -translate-x-1/2 opacity-15" color="#00d4ff" />

        <div className="max-w-4xl mx-auto px-6">
          <SectionLabel label="Contact" />
          <div className="text-center mt-4 mb-14">
            <h2 style={{ fontFamily: "'Outfit', sans-serif" }} className="text-3xl sm:text-4xl font-700 mb-4">
              Let&apos;s Work Together
            </h2>
            <p style={{ color: '#8888aa' }} className="max-w-lg mx-auto">
              Open to internship opportunities, freelance projects, and collaborations.
              Drop me a message and I&apos;ll get back within 24 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Contact info */}
            <div className="lg:col-span-2 space-y-4">
              {[
                { icon: '✉', label: 'Email', value: 'aartiverma1404@gmail.com', href: 'mailto:aartiverma1404@gmail.com' },
                { icon: '💼', label: 'LinkedIn', value: 'Aarti Verma', href: 'https://www.linkedin.com/in/aarti-verma-627983267?utm_source=share_via&utm_content=profile&utm_medium=member_ios' },
                { icon: '⌨', label: 'GitHub', value: '@AartiVerma4', href: 'https://github.com/AartiVerma4' },
                { icon: '📍', label: 'Location', value: 'Indore, India', href: undefined },
              ].map(item => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 p-4 rounded-xl"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                >
                  <span className="text-xl w-10 h-10 flex items-center justify-center rounded-lg" style={{ background: 'rgba(0,212,255,0.08)' }}>
                    {item.icon}
                  </span>
                  <div>
                    <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#8888aa', letterSpacing: '0.08em' }} className="uppercase">
                      {item.label}
                    </p>
                    {item.href
                      ? <a href={item.href} className="text-sm hover:text-[#00d4ff] transition-colors" style={{ color: '#f0f0ff' }}>{item.value}</a>
                      : <p className="text-sm" style={{ color: '#f0f0ff' }}>{item.value}</p>
                    }
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {sent ? (
                <div
                  className="h-full flex flex-col items-center justify-center text-center p-10 rounded-2xl"
                  style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.2)' }}
                >
                  <div className="text-4xl mb-4">🚀</div>
                  <h3 style={{ fontFamily: "'Outfit', sans-serif" }} className="text-xl font-700 text-[#00d4ff] mb-2">Message Sent!</h3>
                  <p style={{ color: '#8888aa' }} className="text-sm">Thanks for reaching out. I&apos;ll reply within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField label="Name" type="text" value={formState.name} onChange={v => setFormState(s => ({ ...s, name: v }))} placeholder="Your Name" />
                    <FormField label="Email" type="email" value={formState.email} onChange={v => setFormState(s => ({ ...s, email: v }))} placeholder="you@email.com" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#8888aa', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                      Message
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formState.message}
                      onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                      placeholder="Tell me about your project or opportunity..."
                      className="rounded-xl px-4 py-3 text-sm resize-none outline-none transition-all"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.09)',
                        color: '#f0f0ff',
                        fontFamily: 'Inter, sans-serif',
                      }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl font-600 text-sm transition-all hover:scale-[1.01] hover:shadow-lg"
                    style={{
                      background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
                      color: '#08080f',
                      fontFamily: "'Outfit', sans-serif",
                      boxShadow: '0 0 30px rgba(0,212,255,0.2)',
                    }}
                  >
                    Send Message →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────── */}
      <footer
        className="py-8 text-center"
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
      >
        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: '#8888aa' }}>
          Designed &amp; built by{' '}
          <span style={{ color: '#00d4ff' }}>Aarti Verma</span>
          {' '}· {new Date().getFullYear()}
        </p>
        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: 'rgba(136,136,170,0.4)' }} className="mt-1">
          React · TypeScript · Tailwind CSS
        </p>
      </footer>
    </div>
  )
}

// ─── Shared form field ────────────────────────────────────────────────────────

function FormField({
  label, type, value, onChange, placeholder,
}: {
  label: string
  type: string
  value: string
  onChange: (v: string) => void
  placeholder: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#8888aa', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        {label}
      </label>
      <input
        type={type}
        required
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="rounded-xl px-4 py-3 text-sm outline-none transition-all"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.09)',
          color: '#f0f0ff',
          fontFamily: 'Inter, sans-serif',
        }}
      />
    </div>
  )
}

// ─── Section label ────────────────────────────────────────────────────────────

function SectionLabel({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '12px',
          color: '#00d4ff',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
        }}
      >
        // {label}
      </span>
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(0,212,255,0.4), transparent)' }} />
    </div>
  )
}
