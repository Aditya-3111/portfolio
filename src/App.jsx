import { useState, useEffect, useRef } from 'react'
import { Github, Linkedin, Instagram, Mail, Phone, MapPin, ExternalLink, Code2, Brain, Database, Globe, ChevronDown, Menu, X, Star, Zap } from 'lucide-react'
import adityaPhoto from './assets/aditya.png'

// ─── DATA ────────────────────────────────────────────────────────────────────

const NAV_LINKS = ['About', 'Skills', 'Projects', 'Experience', 'Contact']

const SKILLS = {
  'Languages': [
    { name: 'Python', level: 90 },
    { name: 'JavaScript', level: 82 },
    { name: 'C++', level: 70 },
    { name: 'Java', level: 65 },
    { name: 'Rust', level: 55 },
  ],
  'Frameworks': [
    { name: 'React JS', level: 80 },
    { name: 'Flask', level: 88 },
    { name: 'TensorFlow / PyTorch', level: 78 },
    { name: 'Tailwind / Bootstrap', level: 85 },
    { name: 'HTML / CSS', level: 90 },
  ],
  'Tools': [
    { name: 'Git & GitHub', level: 85 },
    { name: 'MySQL', level: 80 },
    { name: 'VS Code / Anaconda', level: 88 },
    { name: 'Label Studio', level: 72 },
    { name: 'Excel / SQL Workbench', level: 75 },
  ],
}

const EXPERIENCE = [
  {
    role: 'IT Executive',
    company: 'Magnum Ventures Limited, Ghaziabad',
    duration: 'Sept 2026 – Present',
    dotColor: 'bg-accent',
    badgeClass: 'bg-green-400/10 text-green-400 border-green-400/20',
    points: [
      'Manage day-to-day IT infrastructure, systems support and network operations',
      'Handle software deployment, troubleshooting and end-user technical support',
      'Coordinate with vendors and departments on IT procurement and maintenance',
      'Support digital process improvements and automation across departments',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Infosoft Technology, Ghaziabad',
    duration: 'Oct 2025 – July 2026',
    dotColor: 'bg-violet-400',
    badgeClass: 'bg-violet-400/10 text-violet-400 border-violet-400/20',
    points: [
      'Built efficient and scalable web backends using Python Flask & MySQL',
      'Designed RESTful APIs integrated with React JS frontends',
      'Trained and deployed AI/ML models to automate business processes',
      'Maintained secure, high-performance application functionality',
    ],
  },
]

const PROJECTS = [
  {
    title: 'Invoice AI Reader',
    description: 'AI-based invoice extraction system with full training pipeline. Fine-tuned LayoutLMv3 model deployed via Flask API returning structured JSON invoice data.',
    tech: ['Python', 'LayoutLMv3', 'Tesseract OCR', 'Flask', 'Transformers', 'Label Studio'],
    icon: '🤖',
    github: 'https://github.com/Aditya-3111/invoice_ai_reader',
    color: 'from-purple-600/20 to-indigo-600/20',
    border: 'border-purple-500/30',
  },
  {
    title: 'E-Invoice Register System',
    description: 'Secure web-based invoice management system with authentication, invoice CRUD operations, and a clean responsive UI.',
    tech: ['Python Flask', 'MySQL', 'HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    icon: '🧾',
    github: 'https://github.com/Aditya-3111/E-Invoice-Register-System-',
    color: 'from-blue-600/20 to-cyan-600/20',
    border: 'border-blue-500/30',
  },
  {
    title: 'Trip Management System',
    description: 'Geofencing-based attendance system with interactive Google Maps visualization and secure backend for trip & user management.',
    tech: ['React JS', 'Tailwind CSS', 'Flask', 'MySQL', 'Google Maps API'],
    icon: '🗺️',
    github: 'https://github.com/Aditya-3111',
    color: 'from-emerald-600/20 to-teal-600/20',
    border: 'border-emerald-500/30',
  },
  {
    title: 'Employee Tracker',
    description: 'Full-stack employee tracking system built with HTML and backend logic for managing employee data and records.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Backend'],
    icon: '👥',
    github: 'https://github.com/Aditya-3111/employee-tracker',
    color: 'from-orange-600/20 to-amber-600/20',
    border: 'border-orange-500/30',
  },
  {
    title: 'Team Task Manager',
    description: 'Collaborative task management tool for teams built with JavaScript — assign, track, and manage tasks efficiently.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    icon: '✅',
    github: 'https://github.com/Aditya-3111/team-task-manager',
    color: 'from-pink-600/20 to-rose-600/20',
    border: 'border-pink-500/30',
  },
  {
    title: 'Voice Chat Bot (Tokiyo)',
    description: 'Voice-enabled AI chatbot powered by DialoGPT and pyttsx3 for natural voice conversations.',
    tech: ['Python', 'DialoGPT', 'pyttsx3', 'NLP'],
    icon: '🎙️',
    github: 'https://github.com/Aditya-3111/voice_chat_bot_tokiyo',
    color: 'from-violet-600/20 to-purple-600/20',
    border: 'border-violet-500/30',
  },
  {
    title: 'Kalpnic Trading Website',
    description: 'Professional trading website for Kalpnic, built with JavaScript featuring modern UI and trading information.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    icon: '📈',
    github: 'https://github.com/Aditya-3111/Kalpnic_Trading_Webside',
    color: 'from-cyan-600/20 to-sky-600/20',
    border: 'border-cyan-500/30',
  },
  {
    title: 'XamSetu',
    description: 'Exam-related platform designed to bridge students with exam resources and schedules.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    icon: '📚',
    github: 'https://github.com/Aditya-3111/XamSetu',
    color: 'from-lime-600/20 to-green-600/20',
    border: 'border-lime-500/30',
  },
  {
    title: 'PDF Reader',
    description: 'Web-based PDF reader application for viewing and managing PDF documents in the browser.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    icon: '📄',
    github: 'https://github.com/Aditya-3111/PDF_Reader',
    color: 'from-red-600/20 to-orange-600/20',
    border: 'border-red-500/30',
  },
  {
    title: 'Task Manager',
    description: 'Clean and intuitive personal task manager app for organizing daily tasks with priority management.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    icon: '📋',
    github: 'https://github.com/Aditya-3111/Task_manager',
    color: 'from-indigo-600/20 to-blue-600/20',
    border: 'border-indigo-500/30',
  },
]

// ─── HOOKS ───────────────────────────────────────────────────────────────────

function useIntersection(ref, threshold = 0.15) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [ref, threshold])
  return visible
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function FadeSection({ children, className = '' }) {
  const ref = useRef(null)
  const visible = useIntersection(ref)
  return (
    <div ref={ref} className={`section-fade ${visible ? 'visible' : ''} ${className}`}>
      {children}
    </div>
  )
}

function SkillBar({ name, level }) {
  const ref = useRef(null)
  const visible = useIntersection(ref)
  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-gray-300">{name}</span>
        <span className="text-sm text-accent font-semibold">{level}%</span>
      </div>
      <div className="h-1.5 bg-border rounded-full overflow-hidden">
        <div
          className="skill-bar"
          style={{ width: visible ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <div className={`card-hover glow-border relative bg-card rounded-2xl p-6 border ${project.border} group overflow-hidden`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-40 group-hover:opacity-70 transition-opacity duration-300 rounded-2xl`} />
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-3">
          <span className="text-3xl">{project.icon}</span>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-accent transition-colors p-1 rounded-lg hover:bg-accent/10"
            aria-label={`View ${project.title} on GitHub`}
          >
            <ExternalLink size={18} />
          </a>
        </div>
        <h3 className="font-display font-semibold text-lg text-light mb-2">{project.title}</h3>
        <p className="text-sm text-gray-400 leading-relaxed mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20 font-medium">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('about')
  const [skillTab, setSkillTab] = useState('Languages')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = ['about', 'skills', 'projects', 'experience', 'contact']
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-ink text-light font-body">

      {/* ── NAV ── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-ink/90 backdrop-blur-md border-b border-border' : ''}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <span className="font-display font-bold text-xl gradient-text">AS</span>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeSection === link.toLowerCase()
                      ? 'text-accent bg-accent/10'
                      : 'text-muted hover:text-light hover:bg-white/5'
                  }`}
                >
                  {link}
                </button>
              ))}
              <a
                href="https://github.com/Aditya-3111"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 px-4 py-2 rounded-lg bg-accent hover:bg-accent/80 text-white text-sm font-semibold transition-all duration-200"
              >
                GitHub
              </a>
            </div>

            {/* Mobile menu btn */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 text-muted hover:text-light"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-surface border-b border-border px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="block w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-muted hover:text-light hover:bg-white/5 transition-colors"
              >
                {link}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="about" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-violet-500/5 rounded-full blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: '2s' }} />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left — text */}
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Available for opportunities
              </div>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-4">
                Hi, I'm<br />
                <span className="gradient-text">Aditya</span><br />
                <span className="text-gray-400 text-4xl sm:text-5xl lg:text-6xl">Shukla</span>
              </h1>
              <p className="text-lg text-gray-400 leading-relaxed mb-8 max-w-lg">
                IT Executive and Software Engineer with hands-on experience in
                backend development, AI/ML systems, and full-stack web apps.
                Currently at{' '}
                <span className="text-accent font-medium">Magnum Ventures Limited</span>,
                passionate about building reliable, efficient technology solutions.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                {[
                  { icon: <Code2 size={14} />, text: 'Full-Stack Dev' },
                  { icon: <Brain size={14} />, text: 'AI / ML' },
                  { icon: <Database size={14} />, text: 'Backend' },
                  { icon: <Globe size={14} />, text: 'Open Source' },
                ].map((tag) => (
                  <span key={tag.text} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card border border-border text-sm text-gray-300">
                    <span className="text-accent">{tag.icon}</span>
                    {tag.text}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => scrollTo('Projects')}
                  className="px-6 py-3 rounded-xl bg-accent hover:bg-accent/80 text-white font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-accent/25"
                >
                  View My Work
                </button>
                <button
                  onClick={() => scrollTo('Contact')}
                  className="px-6 py-3 rounded-xl bg-card border border-border hover:border-accent/50 text-light font-semibold text-sm transition-all duration-200"
                >
                  Get In Touch
                </button>
              </div>

              {/* Social icons */}
              <div className="flex gap-4 mt-8">
                {[
                  { href: 'https://github.com/Aditya-3111', icon: <Github size={20} />, label: 'GitHub' },
                  { href: 'https://www.linkedin.com/in/aditya-shukla-459877252', icon: <Linkedin size={20} />, label: 'LinkedIn' },
                  { href: 'https://www.instagram.com/mr_aditya_shukla_?igsh=MTZ0eXV1bjUxM2Nndw==', icon: <Instagram size={20} />, label: 'Instagram' },
                  { href: 'mailto:adityashukla9179@gmail.com', icon: <Mail size={20} />, label: 'Email' },
                ].map(({ href, icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-card border border-border text-muted hover:text-accent hover:border-accent/50 transition-all duration-200"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Right — photo */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/30 to-violet-500/20 rounded-3xl blur-2xl scale-105 animate-pulse-slow" />
                <div className="relative w-64 h-80 sm:w-72 sm:h-96 lg:w-80 lg:h-[440px] rounded-3xl overflow-hidden border-2 border-accent/20 bg-surface">
                  <img
                    src={adityaPhoto}
                    alt="Aditya Shukla"
                    className="w-full h-full object-cover object-top"
                  />
                  {/* Floating badge */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-ink/80 backdrop-blur-sm border border-border rounded-full px-4 py-2 flex items-center gap-2 whitespace-nowrap">
                    <Zap size={14} className="text-accent" />
                    <span className="text-xs font-semibold text-light">Software Engineer</span>
                  </div>
                </div>
                {/* Stats card */}
                <div className="absolute -top-4 -right-4 bg-card border border-border rounded-2xl p-3 shadow-xl">
                  <div className="flex items-center gap-2">
                    <Star size={16} className="text-yellow-400" />
                    <div>
                      <p className="text-xs text-muted">Projects</p>
                      <p className="text-sm font-bold text-light">10+</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-2xl p-3 shadow-xl">
                  <div className="flex items-center gap-2">
                    <Code2 size={16} className="text-accent" />
                    <div>
                      <p className="text-xs text-muted">CGPA</p>
                      <p className="text-sm font-bold text-light">7.5</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted animate-bounce">
            <span className="text-xs">Scroll</span>
            <ChevronDown size={16} />
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" className="py-24 bg-surface/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeSection>
            <div className="text-center mb-14">
              <span className="text-accent text-sm font-semibold tracking-widest uppercase">What I Know</span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold mt-2 mb-4">
                Technical <span className="gradient-text">Skills</span>
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto">
                From AI/ML models to scalable backends and responsive frontends — here's my toolkit.
              </p>
            </div>
          </FadeSection>

          <FadeSection>
            {/* Tab switcher */}
            <div className="flex justify-center gap-2 mb-10 flex-wrap">
              {Object.keys(SKILLS).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSkillTab(tab)}
                  className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    skillTab === tab
                      ? 'bg-accent text-white shadow-lg shadow-accent/25'
                      : 'bg-card border border-border text-muted hover:text-light hover:border-accent/40'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="max-w-2xl mx-auto bg-card rounded-2xl border border-border p-8">
              {SKILLS[skillTab].map((skill) => (
                <SkillBar key={skill.name} {...skill} />
              ))}
            </div>
          </FadeSection>

          {/* Extra chip cloud */}
          <FadeSection className="mt-14">
            <p className="text-center text-muted text-sm mb-5">Also familiar with</p>
            <div className="flex flex-wrap justify-center gap-2">
              {['Numpy', 'Pandas', 'Matplotlib', 'Poppler', 'Cargo', 'Rustup', 'DialoGPT', 'Tesseract OCR', 'Label Studio', 'Google Maps API', 'REST APIs'].map((chip) => (
                <span key={chip} className="px-3 py-1.5 rounded-full bg-card border border-border text-xs text-gray-400 hover:border-accent/40 hover:text-accent transition-colors">
                  {chip}
                </span>
              ))}
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeSection>
            <div className="text-center mb-14">
              <span className="text-accent text-sm font-semibold tracking-widest uppercase">What I've Built</span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold mt-2 mb-4">
                Featured <span className="gradient-text">Projects</span>
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto">
                10 public repositories — from AI invoicing to geofencing attendance systems.
              </p>
            </div>
          </FadeSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROJECTS.map((project, i) => (
              <FadeSection key={project.title} style={{ transitionDelay: `${i * 60}ms` }}>
                <ProjectCard project={project} />
              </FadeSection>
            ))}
          </div>

          <FadeSection className="mt-10 text-center">
            <a
              href="https://github.com/Aditya-3111"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-card border border-border hover:border-accent/50 text-light font-semibold text-sm transition-all duration-200"
            >
              <Github size={16} />
              See All on GitHub
            </a>
          </FadeSection>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" className="py-24 bg-surface/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeSection>
            <div className="text-center mb-14">
              <span className="text-accent text-sm font-semibold tracking-widest uppercase">My Journey</span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold mt-2 mb-4">
                Experience & <span className="gradient-text">Education</span>
              </h2>
            </div>
          </FadeSection>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Experience */}
            <FadeSection>
              <h3 className="font-display text-xl font-bold text-light mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                  <Zap size={16} />
                </span>
                Work Experience
              </h3>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
                {EXPERIENCE.map((job) => (
                  <div key={job.company} className="pl-12 relative mb-8 last:mb-0">
                    <div className={`absolute left-2.5 top-1.5 w-3 h-3 rounded-full ${job.dotColor} border-2 border-ink`} />
                    <div className="bg-card rounded-2xl border border-border p-6 card-hover">
                      <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                        <div>
                          <h4 className="font-display font-bold text-light">{job.role}</h4>
                          <p className="text-accent text-sm font-medium">{job.company}</p>
                        </div>
                        <span className={`text-xs px-3 py-1 rounded-full font-semibold border ${job.badgeClass}`}>
                          {job.duration}
                        </span>
                      </div>
                      <ul className="space-y-2 text-sm text-gray-400">
                        {job.points.map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className="text-accent mt-0.5">▸</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </FadeSection>

            {/* Education */}
            <FadeSection>
              <h3 className="font-display text-xl font-bold text-light mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                  <Star size={16} />
                </span>
                Education
              </h3>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
                <div className="pl-12 relative">
                  <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-violet-400 border-2 border-ink" />
                  <div className="bg-card rounded-2xl border border-border p-6 card-hover">
                    <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                      <div>
                        <h4 className="font-display font-bold text-light">B.Tech Computer Science</h4>
                        <p className="text-violet-400 text-sm font-medium">with Artificial Intelligence</p>
                        <p className="text-gray-400 text-sm mt-0.5">Dr. A.P.J. Abdul Kalam Technical University, Lucknow</p>
                      </div>
                      <span className="text-xs px-3 py-1 rounded-full bg-violet-400/10 text-violet-400 border border-violet-400/20 font-semibold whitespace-nowrap">
                        2022 – 2026
                      </span>
                    </div>
                    <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border">
                      <div className="text-center">
                        <p className="text-2xl font-bold font-display gradient-text">7.5</p>
                        <p className="text-xs text-muted">CGPA</p>
                      </div>
                      <div className="flex-1">
                        <div className="h-1.5 bg-border rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-accent to-violet-400 rounded-full" style={{ width: '75%' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeSection>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeSection>
            <div className="text-center mb-14">
              <span className="text-accent text-sm font-semibold tracking-widest uppercase">Let's Connect</span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold mt-2 mb-4">
                Get In <span className="gradient-text">Touch</span>
              </h2>
              <p className="text-gray-400 max-w-lg mx-auto">
                I'm actively looking for new opportunities. Whether you have a project, a job offer,
                or just want to say hi — my inbox is always open!
              </p>
            </div>
          </FadeSection>

          <FadeSection>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
              {[
                {
                  icon: <Mail size={22} className="text-accent" />,
                  label: 'Email',
                  value: 'adityashukla9179@gmail.com',
                  href: 'mailto:adityashukla9179@gmail.com',
                },
                {
                  icon: <Phone size={22} className="text-accent" />,
                  label: 'Phone',
                  value: '+91 6260022536',
                  href: 'tel:+916260022536',
                },
                {
                  icon: <MapPin size={22} className="text-accent" />,
                  label: 'Location',
                  value: 'Ghaziabad, Uttar Pradesh',
                  href: null,
                },
                {
                  icon: <Linkedin size={22} className="text-accent" />,
                  label: 'LinkedIn',
                  value: 'aditya-shukla',
                  href: 'https://www.linkedin.com/in/aditya-shukla-459877252',
                },
              ].map(({ icon, label, value, href }) => (
                <div key={label} className="bg-card border border-border rounded-2xl p-5 card-hover">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-3">
                    {icon}
                  </div>
                  <p className="text-xs text-muted mb-1">{label}</p>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-sm text-light font-medium hover:text-accent transition-colors break-all">
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm text-light font-medium">{value}</p>
                  )}
                </div>
              ))}
            </div>
          </FadeSection>

          {/* CTA */}
          <FadeSection className="text-center">
            <div className="inline-flex flex-wrap justify-center gap-4">
              <a
                href="mailto:adityashukla9179@gmail.com"
                className="px-8 py-4 rounded-xl bg-accent hover:bg-accent/80 text-white font-bold text-base transition-all duration-200 hover:shadow-lg hover:shadow-accent/25 inline-flex items-center gap-2"
              >
                <Mail size={18} />
                Say Hello 👋
              </a>
              <a
                href="https://www.instagram.com/mr_aditya_shukla_?igsh=MTZ0eXV1bjUxM2Nndw=="
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-pink-500 to-orange-400 hover:opacity-90 text-white font-bold text-base transition-all duration-200 inline-flex items-center gap-2"
              >
                <Instagram size={18} />
                Instagram
              </a>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-surface border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-muted text-sm">
              © 2026 <span className="gradient-text font-semibold">Aditya Shukla</span>. Crafted with React & Tailwind.
            </p>
            <div className="flex gap-4">
              {[
                { href: 'https://github.com/Aditya-3111', icon: <Github size={18} /> },
                { href: 'https://www.linkedin.com/in/aditya-shukla-459877252', icon: <Linkedin size={18} /> },
                { href: 'https://www.instagram.com/mr_aditya_shukla_?igsh=MTZ0eXV1bjUxM2Nndw==', icon: <Instagram size={18} /> },
              ].map(({ href, icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-accent transition-colors"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}